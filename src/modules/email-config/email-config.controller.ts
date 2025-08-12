import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { EmailConfigService } from './email-config.service';
import { CreateEmailConfigDto } from './dto/create-email-config.dto';
import { UpdateEmailConfigDto } from './dto/update-email-config.dto';

@Controller('email-config')
export class EmailConfigController {
  constructor(private readonly emailConfigService: EmailConfigService) { }

  @Post()
  create(@Body() createEmailConfigDto: CreateEmailConfigDto) {
    return this.emailConfigService.create(createEmailConfigDto);
  }

  @Get(':clientId')
  findAll(@Param('clientId') clientId: string) {
    return this.emailConfigService.findAll(clientId);
  }

  @Get('by-email-account-id/:emailAccountId/:clientId')
  findByEmailAccountId(@Param('emailAccountId') emailAccountId: string, @Param('clientId') clientId: string) {
    return this.emailConfigService.findByEmailAccountId(emailAccountId, clientId);
  }

  @Get(':id/:clientId')
  findOne(@Param('id') id: string, @Param('clientId') clientId: string) {
    return this.emailConfigService.findOne(id, clientId);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateEmailConfigDto: UpdateEmailConfigDto) {
    return this.emailConfigService.update(id, updateEmailConfigDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.emailConfigService.remove(id);
  }
}
