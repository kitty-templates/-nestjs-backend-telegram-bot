import { Injectable, Logger, type OnModuleDestroy, type OnModuleInit } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/generated/client';

import { ApiConfigService } from '@/core/config';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);

  public constructor(private readonly configService: ApiConfigService) {
    const adapter = new PrismaPg({
      user: configService.database.user,
      password: configService.database.password,
      host: configService.database.host,
      port: configService.database.port,
      database: configService.database.name,
    });

    super({ adapter });
  }

  public async onModuleInit() {
    const start = Date.now();

    this.logger.log('Connecting to database...');

    try {
      await this.$connect();

      const ms = Date.now() - start;

      this.logger.log(`Database connection established (time=${ms}ms)`);
    } catch (error) {
      this.logger.error('Failed to connect to database: ', error);

      throw error;
    }
  }

  public async onModuleDestroy() {
    this.logger.log('Disconnecting from database...');

    try {
      await this.$disconnect();

      this.logger.log('Database connection closed');
    } catch (error) {
      this.logger.error('Failed to disconnect from database: ', error);
    }
  }
}
