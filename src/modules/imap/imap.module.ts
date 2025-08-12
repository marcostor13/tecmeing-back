import { forwardRef, Module } from '@nestjs/common';
import { ImapService } from './imap.service';
import { ImapController } from './imap.controller';
import { EncryptionService } from 'src/modules/auth/common/encryption.service';
import { EmailConfigModule } from '../email-config/email-config.module';
import { ImapAccountModule } from '../imap-account/imap-account.module';
import { RequestModule } from '../request/request.module';

@Module({
  imports: [
    forwardRef(() => ImapAccountModule),
    forwardRef(() => EmailConfigModule),
    forwardRef(() => RequestModule)
  ],
  controllers: [ImapController],
  providers: [ImapService, EncryptionService],
  exports: [ImapService],
})
export class ImapModule { }
