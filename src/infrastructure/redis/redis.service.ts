import { Injectable, Logger, type OnModuleDestroy, type OnModuleInit } from '@nestjs/common';
import Redis from 'ioredis';

import { ApiConfigService } from '@/core/config';

@Injectable()
export class RedisService extends Redis implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(RedisService.name);

  public constructor(private readonly configService: ApiConfigService) {
    super({
      username: configService.redis.user,
      password: configService.redis.password,
      host: configService.redis.host,
      port: configService.redis.port,
      db: configService.redis.db,
      maxRetriesPerRequest: 5,
      enableOfflineQueue: true,
    });
  }

  public async onModuleInit() {
    const start = Date.now();

    this.logger.log('Initializing Redis connection..');

    this.on('connect', () => {
      this.logger.log('Redis connecting...');
    });

    this.on('ready', () => {
      const ms = Date.now() - start;
      this.logger.log(`Redis connected (time=${ms}ms)`);
    });

    this.on('error', (error) => {
      this.logger.error('Redis error', {
        error: error.message ?? error,
      });
    });

    this.on('close', () => {
      this.logger.warn('Redis connection closed');
    });

    this.on('reconnecting', () => {
      this.logger.log('Redis reconnecting...');
    });
  }

  public async onModuleDestroy() {
    this.logger.log('Closing Redis connection...');

    try {
      await this.quit();

      this.logger.log('Redis connection closed');
    } catch (error) {
      this.logger.error('Error closing Redis connection: ', error);
    }
  }
}
