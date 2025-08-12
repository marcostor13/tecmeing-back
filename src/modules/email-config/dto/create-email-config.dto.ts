import { ApiProperty } from "@nestjs/swagger"
import { IsNotEmpty, IsOptional, IsString } from "class-validator"

export class CreateEmailConfigDto {
    @ApiProperty({ description: 'The purchase orders of the email config', example: 'purchaseOrders' })
    @IsOptional()
    @IsString()
    purchaseOrders: string

    @ApiProperty({ description: 'The work orders of the email config', example: 'workOrders' })
    @IsOptional()
    @IsString()
    workOrders: string

    @ApiProperty({ description: 'The requests of the email config', example: 'requests' })
    @IsOptional()
    @IsString()
    requests: string

    @ApiProperty({ description: 'The email account id of the email config', example: '123' })
    @IsNotEmpty()
    @IsString()
    emailAccountId: string

    @ApiProperty({ description: 'The client id of the email config', example: '123' })
    @IsNotEmpty()
    @IsString()
    clientId: string
}
