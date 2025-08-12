import { forwardRef, Inject, Injectable, Logger, OnModuleInit } from '@nestjs/common';
import * as Imap from 'node-imap';
import { simpleParser } from 'mailparser';
import { ImapAccountDocument } from '../imap-account/entities/imap-account.entity';
import { EncryptionService } from 'src/modules/auth/common/encryption.service';
import { EmailConfigService } from '../email-config/email-config.service';
import { ImapAccountService } from '../imap-account/imap-account.service';
import { EmailConfigDocument } from '../email-config/entities/email-config.entity';
import { RequestService } from '../request/request.service';
import { RequestDocument } from '../request/entities/request.entity';
import { Types } from 'mongoose';
import { CreateRequestDto } from '../request/dto/create-request.dto';

@Injectable()
export class ImapService implements OnModuleInit {
  private readonly logger = new Logger(ImapService.name);
  private activeConnections = new Map<string, Imap>();

  constructor(
    private readonly encryptionService: EncryptionService,
    @Inject(forwardRef(() => ImapAccountService))
    private readonly imapAccountService: ImapAccountService,
    @Inject(forwardRef(() => RequestService))
    private readonly requestService: RequestService,

    @Inject(forwardRef(() => EmailConfigService))
    private readonly emailConfigService: EmailConfigService,
  ) { }

  // Al iniciar la app, carga todas las cuentas activas desde la BD
  async onModuleInit() {
    this.logger.log('Inicializando listeners para cuentas activas...');
    const activeAccounts = await this.imapAccountService.findActive();
    activeAccounts.forEach(account => this.startListeningForAccount(account));
  }

  // Inicia la escucha para una cuenta específica
  public async startListeningForAccount(account: ImapAccountDocument) {
    const accountId = account.id;
    if (this.activeConnections.has(accountId)) {
      this.logger.warn(`El listener para la cuenta ${account.email} ya está activo.`);
      return;
    }

    //decrypt password
    const decryptedPassword = this.encryptionService.decrypt(account.password);

    this.logger.log(`Iniciando listener para ${account}`);
    const imap = new Imap({
      user: account.email,
      password: decryptedPassword, // La contraseña ya está encriptada en DTO, aquí se necesita la real. NOTA IMPORTANTE ABAJO
      host: account.host,
      port: account.port,
      tls: account.tls,
      tlsOptions: { rejectUnauthorized: false },
    });

    // NOTA: Para producción, la contraseña no debe guardarse desencriptada. 
    // Se debería usar un sistema de gestión de secretos (Vault, AWS Secrets Manager)
    // o un sistema de encriptación simétrica para poder recuperarla aquí.

    imap.once('ready', () => {
      this.logger.log(`✅ Conexión exitosa para ${account.email}`);
      this.activeConnections.set(accountId, imap);
      this.openInboxAndListen(imap, account.email);
    });

    imap.once('error', (err) => {
      this.logger.error(`❌ Error de IMAP para ${account.email}: ${err.message}`);
      this.activeConnections.delete(accountId);
    });

    imap.once('end', () => {
      this.logger.log(`Conexión finalizada para ${account.email}`);
      this.activeConnections.delete(accountId);
    });

    imap.connect();
  }

  // Detiene la escucha para una cuenta específica
  public stopListeningForAccount(accountId: string) {
    if (this.activeConnections.has(accountId)) {
      const imap = this.activeConnections.get(accountId);
      this.logger.log(`Deteniendo listener para la cuenta ID: ${accountId}`);
      imap?.end();
      this.activeConnections.delete(accountId);
    } else {
      this.logger.warn(`No se encontró un listener activo para la cuenta ID: ${accountId}`);
    }
  }

  private openInboxAndListen(imap: Imap, email: string) {
    imap.openBox('INBOX', false, (err) => {
      if (err) {
        this.logger.error(`Error abriendo bandeja para ${email}:`, err);
        return;
      }
      imap.on('mail', () => this.fetchUnseenEmails(imap, email));
    });
  }

  private async fetchUnseenEmails(imap: Imap, emailForLogging: string) {
    const imapAccount = await this.imapAccountService.findOneByEmail(emailForLogging);
    if (!imapAccount) {
      this.logger.error(`No se encontró la cuenta de IMAP para ${emailForLogging}.`);
      return;
    }

    const emailConfig = await this.emailConfigService.findByAccountId(imapAccount.id);

    console.log('emailConfig', emailConfig);

    // 1. Busca los UIDs de todos los correos que no han sido leídos
    imap.search(['UNSEEN'], (err, uids) => {
      if (err) {
        this.logger.error(`Error buscando correos para ${emailForLogging}:`, err);
        return;
      }

      // Si no hay correos no leídos, no hace nada.
      if (!uids || uids.length === 0) {
        this.logger.log(`No hay correos nuevos no leídos para ${emailForLogging}.`);
        return;
      }

      this.logger.log(`(${uids.length}) correos nuevos detectados para ${emailForLogging}. Procesando...`);

      // 2. Obtiene el contenido de los correos y los marca como leídos automáticamente
      const f = imap.fetch(uids, {
        bodies: '',
        markSeen: true, // <-- ¡ESTA ES LA LÍNEA CLAVE!
      });

      f.on('message', (msg, seqno) => {
        this.logger.log(`Procesando mensaje #${seqno} para ${emailForLogging}`);

        msg.on('body', (stream) => {
          simpleParser(stream, async (err, parsed) => {
            if (err) {
              this.logger.error(`Error parseando el correo #${seqno}:`, err);
              return;
            }

            // --- Tu lógica condicional se mantiene igual ---


            this.processEmail(emailForLogging, parsed, emailConfig);
          });
        });

        msg.once('end', () => {
          this.logger.log(`Mensaje #${seqno} para ${emailForLogging} finalizado y marcado como leído.`);
        });
      });

      f.once('error', (err) => {
        this.logger.error('Error durante el fetch:', err);
      });

      f.once('end', () => {
        this.logger.log('Todos los mensajes nuevos han sido procesados.');
      });
    });
  }

  private async processEmail(email: string, parsed: any, emailConfig: EmailConfigDocument | null) {

    console.log('parsed', parsed.subject);

    if (emailConfig) {
      const purchaseOrders = emailConfig.purchaseOrders;
      const requests = emailConfig.requests;
      const workOrders = emailConfig.workOrders;

      console.log('purchaseOrders', purchaseOrders);
      console.log('requests', requests);
      console.log('workOrders', workOrders);

      if (purchaseOrders) {
        this.processPurchaseOrder(email, parsed, purchaseOrders);
      }

      if (requests) {
        this.processRequest(email, parsed, requests);
      }

      if (workOrders) {
        this.processWorkOrder(email, parsed, workOrders);
      }
    }


  }

  private async processPurchaseOrder(email: string, parsed: any, keyword: string) {
    if (parsed.subject && parsed.subject.trim().toLowerCase().indexOf(keyword) !== -1) {
      console.log('purchase order found', parsed.subject);

    }
  }

  private async processRequest(email: string, parsed: any, keyword: string) {

    if (parsed.subject && parsed.subject.trim().toLowerCase().indexOf(keyword) !== -1) {

      console.log('request found', parsed.subject);
      const data: CreateRequestDto = {
        clientId: '688ae72e13af1e919fd76132',
        companyId: '68933e8181bb50fd5f052bf9',
        id: '12345',
        date: '2025-01-01',
        status: 'pending',
        attachments: [],
        description: 'test',
      }
      const request = await this.requestService.create(data);
      console.log('request', request);
    }

  }

  private async processWorkOrder(email: string, parsed: any, keyword: string) {
    if (parsed.subject && parsed.subject.trim().toLowerCase().indexOf(keyword) !== -1) {
      console.log('work order found2', parsed.subject);
    }
  }
}