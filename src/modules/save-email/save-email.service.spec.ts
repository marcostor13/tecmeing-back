import { Test, TestingModule } from '@nestjs/testing';
import { SaveEmailService } from './save-email.service';

describe('SaveEmailService', () => {
  let service: SaveEmailService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SaveEmailService],
    }).compile();

    service = module.get<SaveEmailService>(SaveEmailService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
