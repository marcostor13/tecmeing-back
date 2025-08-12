import { Injectable } from '@nestjs/common';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Client } from './entities/client.entity';
import { Model, Types } from 'mongoose';

@Injectable()
export class ClientService {
  constructor(
    @InjectModel(Client.name) private clientModel: Model<Client>,
  ) { }

  create(createClientDto: CreateClientDto) {
    return this.clientModel.create(createClientDto)
  }

  findAll() {
    return this.clientModel.find().exec()
  }

  findOne(id: string) {
    return this.clientModel.findById(id).exec()
  }

  update(id: string, updateClientDto: UpdateClientDto) {
    return this.clientModel.findByIdAndUpdate(id, updateClientDto, { new: true }).exec()
  }

  remove(id: string) {
    return this.clientModel.findByIdAndDelete(id).exec()
  }
}
