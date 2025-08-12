import { IsBoolean, IsNotEmpty, IsOptional, IsString } from "class-validator"

export class CreateCompanyDto {
    @IsString()
    @IsNotEmpty()
    clientId: string
    @IsString()
    @IsOptional()
    comercialName: string
    @IsString()
    @IsOptional()
    email: string
    @IsString()
    @IsOptional()
    phone: string
    @IsString()
    @IsOptional()
    contactName: string
    @IsString()
    @IsOptional()
    address: string
    @IsBoolean()
    @IsOptional()
    active: boolean
    @IsString()
    @IsOptional()
    businessName: string;
    @IsString()
    @IsOptional()
    businessId: string; //ruc
    @IsString()
    @IsOptional()
    logo: string;
}
