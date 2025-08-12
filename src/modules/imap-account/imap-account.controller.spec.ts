import { Test, TestingModule } from '@nestjs/testing';
import { ImapAccountController } from './imap-account.controller';
import { ImapAccountService } from './imap-account.service';

describe('ImapAccountController', () => {
  let controller: ImapAccountController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ImapAccountController],
      providers: [ImapAccountService],
    }).compile();

    controller = module.get<ImapAccountController>(ImapAccountController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
