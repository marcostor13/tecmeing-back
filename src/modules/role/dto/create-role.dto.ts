import { ApiProperty } from "@nestjs/swagger";

import { IsEnum, IsNotEmpty, IsString } from "class-validator";
import { ROLES } from "src/modules/auth/enums/roles.enum";

export class CreateRoleDto {

    @ApiProperty({ description: 'The name of the role', example: 'Admin' })
    @IsString()
    @IsEnum(ROLES)
    @IsNotEmpty()
    name: string

}
