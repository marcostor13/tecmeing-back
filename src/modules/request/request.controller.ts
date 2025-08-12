import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { RequestService } from './request.service';
import { CreateRequestDto } from './dto/create-request.dto';
import { UpdateRequestDto } from './dto/update-request.dto';

@Controller('request')
export class RequestController {
  constructor(private readonly requestService: RequestService) { }

  @Post()
  create(@Body() createRequestDto: CreateRequestDto) {
    return this.requestService.create(createRequestDto);
  }

  @Get(':clientId')
  findAll(@Param('clientId') clientId: string, @Query('limit') limit: number, @Query('page') page: number) {
    return this.requestService.findAll(clientId, limit, page);
  }

  @Get(':id/:clientId')
  findOne(@Param('id') id: string, @Param('clientId') clientId: string) {
    return this.requestService.findOne(id, clientId);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRequestDto: UpdateRequestDto) {
    return this.requestService.update(id, updateRequestDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.requestService.remove(id);
  }
}
