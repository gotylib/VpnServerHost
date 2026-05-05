import { Test, TestingModule } from '@nestjs/testing';
import { PingController } from '../../src/controllers/ping.controller';
import { PingService } from '../../src/services/impimentation/ping.service';
import { PING_SERVICE } from '../../src/services/interfaces/ping.interface';

describe('PingController', () => {
  let appController: PingController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [PingController],
      providers: [
        {
          provide: PING_SERVICE,
          useClass: PingService,
        },
      ],
    }).compile();

    appController = app.get<PingController>(PingController);
  });

  describe('ping', () => {
    it('should return "Pong"', () => {
      expect(appController.getPing()).toBe('Pong');
    });
  });
});
