import { IsMongoId, IsOptional, IsString } from "class-validator"
import { IsArray } from "class-validator"

export class CreateRequestDto {
    @IsOptional()
    @IsMongoId()
    emailId?: string
    @IsMongoId()
    clientId: string
    @IsOptional()
    @IsMongoId()
    companyId: string
    @IsOptional()
    @IsMongoId()
    emailAccountId?: string
    @IsOptional()
    @IsString()
    id: string
    @IsOptional()
    @IsString()
    date: string
    @IsOptional()
    @IsString()
    status: string
    @IsOptional()
    @IsArray()
    attachments: string[]
    @IsOptional()
    @IsString()
    description: string
}
