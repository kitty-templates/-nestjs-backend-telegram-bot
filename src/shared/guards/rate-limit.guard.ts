import type { Request, Response } from 'express';

import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

import { ApiConfigService } from '@/core/config';

import { RedisService } from '@/infrastructure/redis';

import { RateLimitedException } from '@/shared/exceptions';

@Injectable()
export class RateLimitGuard implements CanActivate {
  constructor(
    private readonly redisService: RedisService,
    private readonly config: ApiConfigService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const response = context.switchToHttp().getResponse<Response>();

    if (this.isWhitelistedPath(request.path)) {
      return true;
    }

    const scope = request.route?.path || request.path;
    const clientIp = this.getClientIp(request);

    const key = `rate_limit:${scope}:${clientIp}`;
    const banKey = `rate_limit:ban:${scope}:${clientIp}`;

    await this.checkBan(banKey, scope, response);
    await this.handleRateLimit(key, banKey, scope, response);

    return true;
  }

  private isWhitelistedPath(path: string): boolean {
    return path === '/' || path === '/openapi.yaml' || path.startsWith('/docs');
  }

  private getClientIp(request: Request): string {
    const forwardedFor = request.headers['x-forwarded-for'] as string | undefined;
    if (forwardedFor) {
      const forwardedIp = forwardedFor.split(',')[0].trim();
      if (forwardedIp) return forwardedIp;
    }

    const realIp = request.headers['x-real-ip'] as string | undefined;
    if (realIp) return realIp.trim();

    return request.ip || request.connection?.remoteAddress || 'unknown';
  }

  private async checkBan(banKey: string, scope: string, response: Response): Promise<void> {
    const config = this.config.rateLimit;
    const activeBanTtl = await this.getBanTtl(banKey);

    if (activeBanTtl !== null) {
      response.header('Retry-After', String(activeBanTtl));
      throw new RateLimitedException('Too Many Requests', {
        scope,
        limit: config.max,
        remaining: 0,
        window_seconds: config.window,
        retry_after: activeBanTtl,
        ban_seconds: config.ban,
      });
    }
  }

  private async handleRateLimit(
    key: string,
    banKey: string,
    scope: string,
    response: Response,
  ): Promise<void> {
    const config = this.config.rateLimit;
    const [count, retryAfter] = await this.incrementAndGetTtl(key, config.window);
    const remaining = Math.max(config.max - count, 0);

    response.header('X-RateLimit-Limit', String(config.max));
    response.header('X-RateLimit-Remaining', String(remaining));
    response.header('X-RateLimit-Reset', String(retryAfter));
    response.header('X-RateLimit-Scope', scope);

    if (count > config.max) {
      let finalRetryAfter = retryAfter;

      if (config.ban > 0) {
        await this.applyBan(banKey, config.ban);
        finalRetryAfter = config.ban;
      }

      response.header('Retry-After', String(finalRetryAfter));
      throw new RateLimitedException('Too Many Requests', {
        scope,
        limit: config.max,
        remaining,
        window_seconds: config.window,
        retry_after: finalRetryAfter,
        ban_seconds: config.ban,
      });
    }
  }

  private async getBanTtl(banKey: string): Promise<number | null> {
    const ttlResult = await this.redisService.ttl(banKey);
    return ttlResult > 0 ? ttlResult : null;
  }

  private async applyBan(banKey: string, banSeconds: number): Promise<void> {
    await this.redisService.setex(banKey, banSeconds, 'banned');
  }

  private async incrementAndGetTtl(key: string, windowSeconds: number): Promise<[number, number]> {
    const multi = this.redisService.multi();
    multi.incr(key);
    multi.ttl(key);

    const results = await multi.exec();
    if (!results) {
      return [1, windowSeconds];
    }

    const count = (results[0][1] as number) || 1;
    let ttl = (results[1][1] as number) || windowSeconds;

    if (ttl === -1 || ttl === -2) {
      await this.redisService.expire(key, windowSeconds);
      ttl = windowSeconds;
    }

    return [count, ttl];
  }
}
