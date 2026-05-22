import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';

import { PrismaModule } from '@/infrastructure/prisma';
import { RedisModule } from '@/infrastructure/redis';

import { RateLimitGuard } from '@/shared/guards';
import { ResponseInterceptor } from '@/shared/interceptors';
import { RequestIdMiddleware } from '@/shared/middlewares';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import {
  ApiConfigModule,
  authEnv,
  databaseEnv,
  projectEnv,
  rateLimitEnv,
  redisEnv,
  serverEnv,
} from './config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      expandVariables: true,
      envFilePath: [`.env.${process.env.NODE_ENV}.local`, `.env.${process.env.NODE_ENV}`, '.env'],
      load: [serverEnv, projectEnv, rateLimitEnv, databaseEnv, redisEnv, authEnv],
    }),
    ApiConfigModule,
    PrismaModule,
    RedisModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: RateLimitGuard,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: ResponseInterceptor,
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestIdMiddleware).forRoutes('*');
  }
}
