import { Test, TestingModule } from '@nestjs/testing';
import { ImapController } from './imap.controller';
import { ImapService } from './imap.service';

describe('ImapController', () => {
  let controller: ImapController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ImapController],
      providers: [ImapService],
    }).compile();

    controller = module.get<ImapController>(ImapController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
