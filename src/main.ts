import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import cookieParser from 'cookie-parser';

import { AppModule } from '@/core/app.module';
import { ApiConfigService, getCorsConfig, getValidationPipeConfig } from '@/core/config';

import { GlobalExceptionFilter } from '@/shared/filters';

import { version } from '../package.json';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = app.get(ApiConfigService);
  const logger = new Logger();

  app.use(cookieParser(config.auth.cookiesSecret));

  app.useGlobalPipes(new ValidationPipe(getValidationPipeConfig()));
  app.useGlobalFilters(new GlobalExceptionFilter());

  app.enableCors(getCorsConfig(config));
  app.enableShutdownHooks();

  const swaggerConfig = new DocumentBuilder()
    .setTitle(config.project.name)
    .setDescription(config.project.description)
    .setVersion(version)
    .build();
  const swaggerDocument = SwaggerModule.createDocument(app, swaggerConfig);

  SwaggerModule.setup('/docs', app, swaggerDocument, {
    yamlDocumentUrl: '/openapi.yaml',
  });

  await app.listen(config.server.port);

  logger.log(`🚀 Application started: ${config.server.host}`);
  logger.log(`📚 Swagger docs: ${config.server.host}/docs`);
}
bootstrap();
