import { Injectable } from '@nestjs/common';
import { CreateRequestDto } from './dto/create-request.dto';
import { UpdateRequestDto } from './dto/update-request.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Request } from './entities/request.entity';
import { Model } from 'mongoose';
import { Types } from 'mongoose';

@Injectable()
export class RequestService {
  constructor(
    @InjectModel(Request.name) private requestModel: Model<Request>,
  ) { }

  create(createRequestDto: CreateRequestDto) {
    const data: any = {
      ...createRequestDto,
      clientId: new Types.ObjectId(createRequestDto.clientId),
    }
    if (createRequestDto.emailId) {
      data.emailId = new Types.ObjectId(createRequestDto.emailId);
    }
    if (createRequestDto.emailAccountId) {
      data.emailAccountId = new Types.ObjectId(createRequestDto.emailAccountId);
    }
    return this.requestModel.create(data);
  }

  findAll(clientId: string, limit: number, page: number) {
    return this.requestModel.find({ clientId: new Types.ObjectId(clientId) }).populate('emailId').populate('emailAccountId').skip((page - 1) * limit).limit(limit).exec();
  }

  findOne(id: string, clientId: string) {
    return this.requestModel.findOne({ _id: new Types.ObjectId(id), clientId: new Types.ObjectId(clientId) }).populate('emailId').populate('emailAccountId').exec();
  }

  update(id: string, updateRequestDto: UpdateRequestDto) {
    return this.requestModel.findByIdAndUpdate(id, updateRequestDto, { new: true }).populate('emailId').populate('emailAccountId').exec();
  }

  remove(id: string) {
    return this.requestModel.findByIdAndDelete(id).exec();
  }
}
