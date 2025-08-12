import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { SaveEmail, SaveEmailDocument } from './entities/save-email.entity';
import { Model, Types } from 'mongoose';
import { CreateSaveEmailDto } from './dto/create-save-email.dto';
import { UpdateSaveEmailDto } from './dto/update-save-email.dto';

@Injectable()
export class SaveEmailService {

  constructor(
    @InjectModel(SaveEmail.name) private saveEmailModel: Model<SaveEmailDocument>
  ) { }

  async create(saveEmailDto: CreateSaveEmailDto) {
    const clientId = new Types.ObjectId(saveEmailDto.clientId);
    return this.saveEmailModel.create({ ...saveEmailDto, clientId })
  }

  async findAll(clientId: string) {
    const client = new Types.ObjectId(clientId);
    return this.saveEmailModel.find({ clientId: client }).populate('clientId').exec()
  }

  async findOne(id: string, clientId: string) {
    const client = new Types.ObjectId(clientId);
    return this.saveEmailModel.findOne({ _id: id, clientId: client }).populate('clientId').exec()
  }

  async update(id: string, updateSaveEmailDto: UpdateSaveEmailDto) {
    return this.saveEmailModel.findByIdAndUpdate(id, updateSaveEmailDto).populate('clientId').exec()
  }

  async remove(id: string) {
    return this.saveEmailModel.findByIdAndDelete(id).populate('clientId').exec()
  }
}
