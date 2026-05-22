import type { AuthConfig } from './auth.interface';
import type { DatabaseConfig } from './database.interface';
import type { ProjectConfig } from './project.interface';
import type { RateLimitConfig } from './rate-limit.interface';
import type { RedisConfig } from './redis.interface';
import type { ServerConfig } from './server.interface';

export interface AllConfigs {
  server: ServerConfig;
  project: ProjectConfig;
  rateLimit: RateLimitConfig;
  database: DatabaseConfig;
  redis: RedisConfig;
  auth: AuthConfig;
}
