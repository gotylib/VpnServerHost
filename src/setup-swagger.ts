import type { INestApplication } from '@nestjs/common';

/** Swagger только вне production: в Docker ставится `NODE_ENV=production`. Пакет `@nestjs/swagger` — devDependency, импорт ленивый. */
export async function setupSwaggerIfDev(app: INestApplication): Promise<void> {
  if (process.env.NODE_ENV === 'production') {
    return;
  }

  try {
    const { DocumentBuilder, SwaggerModule } = await import('@nestjs/swagger');

    const swaggerConfig = new DocumentBuilder()
      .setTitle('vpn-server')
      .setDescription('VPN Server HTTP API')
      .setVersion('1.0')
      .build();

    const document = SwaggerModule.createDocument(app, swaggerConfig);
    SwaggerModule.setup('swagger', app, document);
  } catch {
    /* нет пакета (например `npm ci --omit=dev`) — UI не поднимаем */
  }
}
