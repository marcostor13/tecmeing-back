import { Injectable } from '@nestjs/common';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Company } from './entities/company.entity';
import { Model, Types } from 'mongoose';

@Injectable()
export class CompanyService {
  constructor(@InjectModel(Company.name) private companyModel: Model<Company>) { }

  async create(createCompanyDto: CreateCompanyDto) {
    const clientId = new Types.ObjectId(createCompanyDto.clientId);
    const company = new this.companyModel({ ...createCompanyDto, clientId });
    return company.save();
  }

  async findAll(clientId: string, page: number, limit: number, search: string) {
    const clientIdObj = new Types.ObjectId(clientId);
    const query = { clientId: clientIdObj };
    if (search) {
      query['$or'] = [
        { comercialName: { $regex: search, $options: 'i' } },
        { businessName: { $regex: search, $options: 'i' } },
      ];
    }
    const companies = await this.companyModel.find(query)
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();
    const total = await this.companyModel.countDocuments(query).exec();
    return { data: companies, total, page, limit };
  }

  async findOne(id: string, clientId: string) {
    const clientIdObj = new Types.ObjectId(clientId);
    return this.companyModel.findOne({ _id: id, clientId: clientIdObj }).exec();
  }

  async update(id: string, updateCompanyDto: UpdateCompanyDto) {
    return this.companyModel.findByIdAndUpdate(id, updateCompanyDto, { new: true }).exec();
  }

  async remove(id: string) {
    return this.companyModel.findByIdAndDelete(id).exec();
  }
}
