import { Module } from '@nestjs/common';
import { EmailConfigService } from './email-config.service';
import { EmailConfigController } from './email-config.controller';
import { EmailConfig, EmailConfigSchema } from './entities/email-config.entity';
import { MongooseModule } from '@nestjs/mongoose';
import { ImapAccountModule } from '../imap-account/imap-account.module';

@Module({
  imports: [MongooseModule.forFeature([{ name: EmailConfig.name, schema: EmailConfigSchema }]), ImapAccountModule],
  controllers: [EmailConfigController],
  providers: [EmailConfigService],
  exports: [EmailConfigService],
})
export class EmailConfigModule { }
