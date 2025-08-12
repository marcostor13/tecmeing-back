import { PartialType } from '@nestjs/swagger';
import { CreateSaveEmailDto } from './create-save-email.dto';

export class UpdateSaveEmailDto extends PartialType(CreateSaveEmailDto) {}
