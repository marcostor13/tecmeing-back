import { Module } from '@nestjs/common';
import { SaveEmailService } from './save-email.service';
import { SaveEmailController } from './save-email.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { SaveEmail, SaveEmailSchema } from './entities/save-email.entity';

@Module({
  imports: [MongooseModule.forFeature([{ name: SaveEmail.name, schema: SaveEmailSchema }])],
  controllers: [SaveEmailController],
  providers: [SaveEmailService],
})
export class SaveEmailModule { }
