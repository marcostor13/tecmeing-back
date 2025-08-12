import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class RegisterDto {
    @ApiProperty({ description: 'The email of the user', example: 'test@test.com' })
    @IsEmail()
    @IsNotEmpty()
    email: string;

    @ApiProperty({ description: 'The password of the user', example: '123456' })
    @IsString()
    @MinLength(6)
    @IsNotEmpty()
    password: string;

    @ApiProperty({ description: 'The name of the user', example: 'John Doe' })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({ description: 'The role id of the user', example: '6862b2c2a64f8b0d488d9197' })
    @IsString()
    @IsNotEmpty()
    roleId: string;

    @ApiProperty({ description: 'The client id of the user', example: '6862b2c2a64f8b0d488d9197' })
    @IsString()
    @IsNotEmpty()
    clientId: string;
}