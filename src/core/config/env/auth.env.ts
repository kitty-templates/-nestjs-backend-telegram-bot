import { registerAs } from '@nestjs/config';

import { validateEnv } from '@/shared/utils';

import { AuthConfig } from '@/core/config/interfaces';
import { AuthValidator } from '@/core/config/validators';

export const authEnv = registerAs<AuthConfig>('auth', () => {
  validateEnv(process.env, AuthValidator);

  return {
    cookiesSecret: process.env.COOKIES_SECRET,
  };
});
