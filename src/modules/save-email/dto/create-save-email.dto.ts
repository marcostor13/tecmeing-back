import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsNotEmpty, IsString } from "class-validator";

export class CreateSaveEmailDto {
    @ApiProperty({ description: 'The client id of the save email', example: '123' })
    @IsString()
    @IsNotEmpty()
    clientId: string;

    @ApiProperty({ description: 'The from of the save email', example: 'test@example.com' })
    @IsString()
    @IsNotEmpty()
    from: string;

    @ApiProperty({ description: 'The to of the save email', example: 'test@example.com' })
    @IsString()
    @IsNotEmpty()
    to: string;

    @ApiProperty({ description: 'The subject of the save email', example: 'Test Subject' })
    @IsString()
    @IsNotEmpty()
    subject: string;

    @ApiProperty({ description: 'The text of the save email', example: 'Test Text' })
    @IsString()
    @IsNotEmpty()
    text: string;

    @ApiProperty({ description: 'The html of the save email', example: 'Test Html' })
    @IsString()
    @IsNotEmpty()
    html: string;

    @ApiProperty({ description: 'The attachments of the save email', example: ['test.pdf', 'test.jpg'] })
    @IsArray()
    @IsNotEmpty()
    attachments: string[];

    @ApiProperty({ description: 'The cc of the save email', example: ['test@example.com'] })
    @IsArray()
    @IsNotEmpty()
    cc: string[];

    @ApiProperty({ description: 'The type of the save email', example: 'incoming' })
    @IsString()
    @IsNotEmpty()
    type: string;

    @ApiProperty({ description: 'The status of the save email', example: 'pending' })
    @IsString()
    @IsNotEmpty()
    status: string;

}
