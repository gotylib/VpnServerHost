import { Controller, Get, Inject } from '@nestjs/common';
import {
  PING_SERVICE,
  type IPingService,
} from '../services/interfaces/ping.interface';

@Controller('ping')
export class PingController {
  constructor(
    @Inject(PING_SERVICE) private readonly pingService: IPingService,
  ) {}

  @Get('get-ping')
  getPing(): string {
    return this.pingService.ping();
  }
}
