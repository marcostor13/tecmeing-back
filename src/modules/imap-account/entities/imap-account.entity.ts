import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ImapAccountDocument = ImapAccount & Document;

@Schema({ timestamps: true })
export class ImapAccount {
    @Prop({ required: true, unique: true })
    email: string;

    @Prop({ required: true })
    password: string;

    @Prop({ default: 'imap.gmail.com' })
    host: string;

    @Prop({ default: 993 })
    port: number;

    @Prop({ default: true })
    tls: boolean;

    @Prop({ required: true })
    clientId: Types.ObjectId;

    @Prop({ default: false })
    isActive: boolean;
}

export const ImapAccountSchema = SchemaFactory.createForClass(ImapAccount);
