import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateEmailConfigDto } from './dto/create-email-config.dto';
import { UpdateEmailConfigDto } from './dto/update-email-config.dto';
import { InjectModel } from '@nestjs/mongoose';
import { EmailConfig } from './entities/email-config.entity';
import { Model, Types } from 'mongoose';
import { ImapAccountService } from '../imap-account/imap-account.service';

@Injectable()
export class EmailConfigService {
  constructor(
    @InjectModel(EmailConfig.name) private emailConfigModel: Model<EmailConfig>,
    private readonly imapAccountService: ImapAccountService
  ) { }
  create(createEmailConfigDto: CreateEmailConfigDto) {
    const emailAccountId = new Types.ObjectId(createEmailConfigDto.emailAccountId);
    const clientId = new Types.ObjectId(createEmailConfigDto.clientId);
    return this.emailConfigModel.create({ ...createEmailConfigDto, emailAccountId, clientId })
  }

  async findByEmailAccountId(emailAccountId: string, clientId: string) {
    const emailAccountIdObject = new Types.ObjectId(emailAccountId);
    const clientIdObject = new Types.ObjectId(clientId);
    const emailAccount = await this.imapAccountService.findOne(emailAccountId, clientId);
    if (!emailAccount) {
      throw new NotFoundException('No se encontró la cuenta de correo');
    }

    const emailConfig = await this.emailConfigModel.findOne({ emailAccountId: emailAccountIdObject, clientId: clientIdObject }).populate('emailAccountId').populate('clientId').exec()
    if (!emailConfig) {
      throw new NotFoundException('No se encontró la configuración de correo');
    }

    return {
      email: emailAccount.email,
      keywords: emailConfig.toObject()
    }

  }

  async findByAccountId(accountId: string) {
    return this.emailConfigModel.findOne({ emailAccountId: new Types.ObjectId(accountId) }).exec()
  }

  findAll(clientId: string) {
    const client = new Types.ObjectId(clientId);
    return this.emailConfigModel.find({ clientId: client }).populate('emailAccountId').populate('clientId').exec()
  }

  findOne(id: string, clientId: string) {
    const client = new Types.ObjectId(clientId);
    return this.emailConfigModel.findOne({ _id: id, clientId: client }).populate('emailAccountId').populate('clientId').exec()
  }

  update(id: string, updateEmailConfigDto: UpdateEmailConfigDto) {
    return this.emailConfigModel.findByIdAndUpdate(id, updateEmailConfigDto, { new: true }).populate('emailAccountId').populate('clientId').exec()
  }

  remove(id: string) {
    return this.emailConfigModel.findByIdAndDelete(id).populate('emailAccountId').populate('clientId').exec()
  }
}
