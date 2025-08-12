import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SaveEmailService } from './save-email.service';
import { CreateSaveEmailDto } from './dto/create-save-email.dto';
import { UpdateSaveEmailDto } from './dto/update-save-email.dto';
import { Types } from 'mongoose';

@Controller('save-email')
export class SaveEmailController {
  constructor(private readonly saveEmailService: SaveEmailService) { }

  @Post()
  create(@Body() createSaveEmailDto: CreateSaveEmailDto) {
    return this.saveEmailService.create({ ...createSaveEmailDto });
  }

  @Get(':clientId')
  findAll(@Param('clientId') clientId: string) {
    return this.saveEmailService.findAll(clientId);
  }

  @Get(':id/:clientId')
  findOne(@Param('id') id: string, @Param('clientId') clientId: string) {
    return this.saveEmailService.findOne(id, clientId);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSaveEmailDto: UpdateSaveEmailDto) {
    return this.saveEmailService.update(id, updateSaveEmailDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.saveEmailService.remove(id);
  }
}
