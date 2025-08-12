import { Test, TestingModule } from '@nestjs/testing';
import { ImapAccountService } from './imap-account.service';

describe('ImapAccountService', () => {
  let service: ImapAccountService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ImapAccountService],
    }).compile();

    service = module.get<ImapAccountService>(ImapAccountService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
