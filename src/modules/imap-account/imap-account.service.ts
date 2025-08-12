import { forwardRef, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { ImapAccount, ImapAccountDocument } from './entities/imap-account.entity';
import { CreateImapAccountDto } from './dto/create-imap-account.dto';
import { UpdateImapAccountDto } from './dto/update-imap-account.dto';
import { ImapService } from '../imap/imap.service'; // Importamos el listener service
import { EncryptionService } from 'src/modules/auth/common/encryption.service';

@Injectable()
export class ImapAccountService {
  constructor(
    @InjectModel(ImapAccount.name)
    private imapAccountModel: Model<ImapAccountDocument>,
    @Inject(forwardRef(() => ImapService))
    private readonly imapService: ImapService, // Inyectamos el listener service
    private readonly encryptionService: EncryptionService,
  ) { }

  async create(createImapAccountDto: CreateImapAccountDto): Promise<ImapAccount> {
    const clientId = new Types.ObjectId(createImapAccountDto.clientId);
    const encryptedPassword = this.encryptionService.encrypt(createImapAccountDto.password);
    const newAccount = new this.imapAccountModel({ ...createImapAccountDto, password: encryptedPassword, clientId });
    const savedAccount = await newAccount.save();

    if (savedAccount.isActive) {
      this.imapService.startListeningForAccount(savedAccount);
    }
    return savedAccount;
  }

  async update(id: string, updateDto: UpdateImapAccountDto): Promise<ImapAccount> {

    if (updateDto?.password) {
      updateDto.password = this.encryptionService.encrypt(updateDto.password);
    }
    const existingAccount = await this.imapAccountModel.findById(id);
    if (!existingAccount) {
      throw new NotFoundException(`Cuenta con ID ${id} no encontrada.`);
    }

    const oldStatus = existingAccount.isActive;

    // Actualizamos el documento
    Object.assign(existingAccount, { ...updateDto });
    const updatedAccount = await existingAccount.save();

    // Lógica para iniciar o detener la escucha
    if (oldStatus !== updatedAccount.isActive) {
      if (updatedAccount.isActive) {
        this.imapService.startListeningForAccount(updatedAccount);
      } else {
        this.imapService.stopListeningForAccount(updatedAccount.id);
      }
    }

    return updatedAccount;
  }

  async remove(id: string): Promise<void> {
    const account = await this.imapAccountModel.findByIdAndDelete(id);
    if (!account) {
      throw new NotFoundException(`Cuenta con ID ${id} no encontrada.`);
    }
    // Asegurarse de detener el listener si estaba activo
    if (account.isActive) {
      this.imapService.stopListeningForAccount(id);
    }
  }

  findAll(clientId: string): Promise<ImapAccount[]> {
    const client = new Types.ObjectId(clientId);
    return this.imapAccountModel.find({ clientId: client }).select('-password').exec();
  }

  findOne(id: string, clientId: string): Promise<ImapAccount> {
    const client = new Types.ObjectId(clientId);
    return this.imapAccountModel.findOne({ _id: id, clientId: client }).select('-password').exec() as Promise<ImapAccount>;
  }

  findActive(): Promise<ImapAccountDocument[]> {
    return this.imapAccountModel.find({ isActive: true }).exec() as Promise<ImapAccountDocument[]>;
  }

  findOneByEmail(email: string): Promise<ImapAccountDocument | null> {
    return this.imapAccountModel.findOne({ email }).select('-password').exec() as Promise<ImapAccountDocument | null>;
  }
}