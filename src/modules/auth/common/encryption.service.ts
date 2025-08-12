import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as crypto from 'crypto';

@Injectable()
export class EncryptionService {
    private readonly algorithm = 'aes-256-gcm';
    private readonly key: Buffer; // La clave debe tener 32 bytes para aes-256

    constructor(private configService: ConfigService) {
        const secret = this.configService.get<string>('ENCRYPTION_SECRET');
        if (!secret || secret.length !== 32) {
            throw new Error('ENCRYPTION_SECRET debe estar definido y tener 32 caracteres.');
        }
        this.key = Buffer.from(secret, 'utf-8');
    }

    encrypt(text: string): string {
        const iv = crypto.randomBytes(16); // Generar un Initialization Vector aleatorio
        const cipher = crypto.createCipheriv(this.algorithm, this.key, iv);
        const encrypted = Buffer.concat([cipher.update(text, 'utf-8'), cipher.final()]);
        const authTag = cipher.getAuthTag();

        // Devolvemos el IV, el tag y el texto encriptado, todo en un solo string
        return `${iv.toString('hex')}:${authTag.toString('hex')}:${encrypted.toString('hex')}`;
    }

    decrypt(hash: string): string {
        try {
            const [ivHex, authTagHex, encryptedHex] = hash.split(':');
            if (!ivHex || !authTagHex || !encryptedHex) {
                throw new Error('Formato de hash inválido para desencriptar.');
            }

            const iv = Buffer.from(ivHex, 'hex');
            const authTag = Buffer.from(authTagHex, 'hex');
            const encrypted = Buffer.from(encryptedHex, 'hex');

            const decipher = crypto.createDecipheriv(this.algorithm, this.key, iv);
            decipher.setAuthTag(authTag);

            const decrypted = Buffer.concat([decipher.update(encrypted), decipher.final()]);
            return decrypted.toString('utf-8');
        } catch (error) {
            // Maneja errores de desencriptación (ej. clave incorrecta, datos corruptos)
            throw new Error('No se pudo desencriptar la contraseña.');
        }
    }
}