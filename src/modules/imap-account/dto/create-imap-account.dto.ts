import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class CreateImapAccountDto {
    @ApiProperty({ description: 'The email of the imap account', example: 'test@example.com' })
    @IsString()
    @IsNotEmpty()
    email: string;

    @ApiProperty({ description: 'The password of the imap account', example: 'password' })
    @IsString()
    @IsNotEmpty()
    password: string;

    @ApiProperty({ description: 'The host of the imap account', example: 'imap.example.com' })
    @IsString()
    @IsOptional()
    host: string;

    @ApiProperty({ description: 'The port of the imap account', example: 993 })
    @IsNumber()
    @IsOptional()
    port: number;

    @ApiProperty({ description: 'Whether the imap account uses tls', example: true })
    @IsBoolean()
    @IsOptional()
    tls: boolean;

    @ApiProperty({ description: 'The client id of the imap account', example: '123' })
    @IsString()
    @IsNotEmpty()
    clientId: string;

    @ApiProperty({ description: 'Whether the imap account is active', example: true })
    @IsBoolean()
    @IsOptional()
    isActive: boolean;
}
