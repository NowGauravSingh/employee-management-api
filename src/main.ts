import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

import { ResponseInterceptor }
from './response/response.interceptor';

import { HttpExceptionFilter }
from './http-exception/http-exception.filter';

import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {

  const app =
    await NestFactory.create(AppModule);

  app.useGlobalInterceptors(
    new ResponseInterceptor(),
  );
  app.useGlobalPipes(
  new ValidationPipe(),
);

  app.useGlobalFilters(
    new HttpExceptionFilter(),
  );

  await app.listen(300);
}

bootstrap();