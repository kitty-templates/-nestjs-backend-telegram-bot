import type { CorsOptions } from '@nestjs/common/interfaces/external/cors-options.interface';

import { ApiConfigService } from '@/core/config';

export function getCorsConfig(config: ApiConfigService): CorsOptions {
  return {
    origin: (config.server.cors ?? '').split(','),
    credentials: true,
  };
}
