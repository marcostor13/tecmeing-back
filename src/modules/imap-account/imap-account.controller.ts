import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ImapAccountService } from './imap-account.service';
import { CreateImapAccountDto } from './dto/create-imap-account.dto';
import { UpdateImapAccountDto } from './dto/update-imap-account.dto';

@Controller('imap-account')
export class ImapAccountController {
  constructor(private readonly imapAccountsService: ImapAccountService) { }

  @Post()
  create(@Body() createImapAccountDto: CreateImapAccountDto) {
    return this.imapAccountsService.create(createImapAccountDto);
  }

  @Get(':id/:clientId')
  findOne(@Param('id') id: string, @Param('clientId') clientId: string) {
    return this.imapAccountsService.findOne(id, clientId);
  }

  @Get(':clientId')
  findAll(@Param('clientId') clientId: string) {
    return this.imapAccountsService.findAll(clientId);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateImapAccountDto: UpdateImapAccountDto) {
    return this.imapAccountsService.update(id, updateImapAccountDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.imapAccountsService.remove(id);
  }
}