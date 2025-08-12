import { Test, TestingModule } from '@nestjs/testing';
import { SaveEmailController } from './save-email.controller';
import { SaveEmailService } from './save-email.service';

describe('SaveEmailController', () => {
  let controller: SaveEmailController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SaveEmailController],
      providers: [SaveEmailService],
    }).compile();

    controller = module.get<SaveEmailController>(SaveEmailController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
