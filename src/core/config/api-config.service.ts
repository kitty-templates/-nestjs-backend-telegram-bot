import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import {
  AllConfigs,
  AuthConfig,
  DatabaseConfig,
  ProjectConfig,
  RateLimitConfig,
  RedisConfig,
  ServerConfig,
} from './interfaces';

@Injectable()
export class ApiConfigService {
  public readonly server: ServerConfig;
  public readonly database: DatabaseConfig;
  public readonly redis: RedisConfig;
  public readonly project: ProjectConfig;
  public readonly rateLimit: RateLimitConfig;
  public readonly auth: AuthConfig;

  constructor(private readonly configService: ConfigService<AllConfigs>) {
    this.server = this.configService.get('server', { infer: true })!;
    this.database = this.configService.get('database', { infer: true })!;
    this.redis = this.configService.get('redis', { infer: true })!;
    this.project = this.configService.get('project', { infer: true })!;
    this.rateLimit = this.configService.get('rateLimit', { infer: true })!;
    this.auth = this.configService.get('auth', { infer: true })!;
  }
}
