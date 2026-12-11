import {
  Logger,
  ValidationPipe,
} from '@nestjs/common';

import { NestFactory } from '@nestjs/core';

import { ConfigService } from '@nestjs/config';

import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(
    AppModule,
  );

  const config = app.get(ConfigService);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.enableShutdownHooks();

  const port =
    config.getOrThrow<number>('PORT');

  await app.listen(port, '127.0.0.1');

  Logger.log(
    `API disponível em http://127.0.0.1:${port}`,
    'Bootstrap',
  );
}

bootstrap().catch((error) => {
  Logger.error(
    error instanceof Error
      ? error.message
      : 'Falha ao iniciar a aplicação',
    undefined,
    'Bootstrap',
  );

  process.exit(1);
});