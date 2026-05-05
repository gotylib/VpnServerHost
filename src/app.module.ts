import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { defineConfig } from '@mikro-orm/postgresql';
import { PingController } from './controllers/ping.controller';
import { PingService } from './services/impimentation/ping.service';
import { PING_SERVICE } from './services/interfaces/ping.interface';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
    }),
    MikroOrmModule.forRoot(
      defineConfig({
        clientUrl:
          process.env.DATABASE_URL ??
          'postgresql://postgres:postgres@127.0.0.1:5432/vpn_server',
        entities: [],
        discovery: { warnWhenNoEntities: false },
      }),
    ),
  ],
  controllers: [PingController],
  providers: [
    {
      provide: PING_SERVICE,
      useClass: PingService,
    },
  ],
})
export class AppModule {}
