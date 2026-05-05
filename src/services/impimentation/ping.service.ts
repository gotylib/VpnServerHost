import { Injectable } from '@nestjs/common';
import { IPingService } from '../interfaces/ping.interface';

@Injectable()
export class PingService implements IPingService {
  ping(): string {
    return 'Pong';
  }
}
