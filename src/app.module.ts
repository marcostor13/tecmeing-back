import { Module } from '@nestjs/common'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { AuthModule } from './modules/auth/auth.module'
import { ConfigModule } from '@nestjs/config'
import { MongooseModule } from '@nestjs/mongoose'
import { RoleModule } from './modules/role/role.module'
import { UserModule } from './modules/user/user.module'
import { HttpModule } from '@nestjs/axios'
import { UploadModule } from './modules/upload/upload.module'
import { RequestModule } from './modules/request/request.module';
import { SaveEmailModule } from './modules/save-email/save-email.module';
import { ClientModule } from './modules/client/client.module';
import { ImapModule } from './modules/imap/imap.module';
import { ImapAccountModule } from './modules/imap-account/imap-account.module';
import { EncryptionService } from './modules/auth/common/encryption.service';
import { EmailConfigModule } from './modules/email-config/email-config.module';
import { CompanyModule } from './modules/company/company.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MongooseModule.forRoot(
      process.env.MONGO_URI || 'mongodb://localhost:27017/tecmeing'
    ),
    AuthModule,
    RoleModule,
    UserModule,
    HttpModule,
    UploadModule,
    RequestModule,
    SaveEmailModule,
    ClientModule,
    ImapModule,
    ImapAccountModule,
    EmailConfigModule,
    CompanyModule,
  ],
  controllers: [AppController],
  providers: [AppService, EncryptionService],
})
export class AppModule { }
