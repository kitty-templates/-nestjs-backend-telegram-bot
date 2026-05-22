import type { Request } from 'express';

import { Injectable } from '@nestjs/common';

import { ApiConfigService } from '@/core/config';

import { version } from '../../package.json';

@Injectable()
export class AppService {
  constructor(private readonly config: ApiConfigService) {}

  public apiInfo(req: Request) {
    const backendUrl = this.config.server.host || `${req.protocol}://${req.get('host')}`;
    const webappUrl = this.config.server.cors || 'N/A';

    return {
      status: 'ok',
      message: 'API information',
      data: {
        title: this.config.project.name,
        description: this.config.project.description,
        version: version,
        environment: this.config.server.nodeEnv || 'N/A',
        developer: this.config.project.developer,
        backend_url: backendUrl,
        webapp_url: webappUrl,
        docs_url: `${backendUrl}/docs`,
      },
    };
  }

  public health() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
    };
  }
}
