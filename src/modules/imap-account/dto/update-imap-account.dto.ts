import { PartialType } from '@nestjs/swagger';
import { CreateImapAccountDto } from './create-imap-account.dto';

export class UpdateImapAccountDto extends PartialType(CreateImapAccountDto) {}
