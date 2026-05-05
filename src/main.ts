import 'reflect-metadata';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { setupSwaggerIfDev } from './setup-swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await setupSwaggerIfDev(app);

  const config = app.get(ConfigService);
  const port = parseInt(config.get('PORT', '3000') ?? '3000', 10) || 3000;
  await app.listen(port);
}
bootstrap();
