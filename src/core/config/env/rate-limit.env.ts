import { registerAs } from '@nestjs/config';

import { validateEnv } from '@/shared/utils';

import { RateLimitConfig } from '@/core/config/interfaces';
import { RateLimitValidator } from '@/core/config/validators';

export const rateLimitEnv = registerAs<RateLimitConfig>('rateLimit', () => {
  validateEnv(process.env, RateLimitValidator);

  return {
    max: parseInt(process.env.API_RATELIMIT_MAX_REQUESTS!),
    window: parseInt(process.env.API_RATELIMIT_WINDOW_SECONDS!),
    ban: parseInt(process.env.API_RATELIMIT_BAN_SECONDS!),
  };
});
