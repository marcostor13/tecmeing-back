import { forwardRef, Module } from '@nestjs/common';
import { ImapAccountService } from './imap-account.service';
import { ImapAccountController } from './imap-account.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { ImapAccount, ImapAccountSchema } from './entities/imap-account.entity';
import { ImapModule } from '../imap/imap.module';
import { EncryptionService } from 'src/modules/auth/common/encryption.service';

@Module({
  imports: [MongooseModule.forFeature([{ name: ImapAccount.name, schema: ImapAccountSchema }]), forwardRef(() => ImapModule)],
  controllers: [ImapAccountController],
  providers: [ImapAccountService, EncryptionService],
  exports: [ImapAccountService]
})
export class ImapAccountModule { }
