import { registerAs } from '@nestjs/config';

import { validateEnv } from '@/shared/utils';

import { Environment, ServerConfig } from '@/core/config/interfaces';
import { ServerValidator } from '@/core/config/validators';

export const serverEnv = registerAs<ServerConfig>('server', () => {
  validateEnv(process.env, ServerValidator);

  return {
    nodeEnv: process.env.NODE_ENV as Environment,
    port: parseInt(process.env.HTTP_PORT!),
    host: process.env.HTTP_HOST!,
    cors: process.env.HTTP_CORS!,
  };
});
