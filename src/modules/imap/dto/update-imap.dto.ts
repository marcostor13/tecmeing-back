import { PartialType } from '@nestjs/swagger';
import { CreateImapDto } from './create-imap.dto';

export class UpdateImapDto extends PartialType(CreateImapDto) {}
