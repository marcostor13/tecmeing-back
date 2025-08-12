import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Types } from "mongoose";

export interface SaveEmailDocument {
    from: string
    to: string
    subject: string
    text: string
    html: string
    attachments: string[]
    cc: string[]
    type: string
    status: string
    clientId: Types.ObjectId
    createdAt: Date
    updatedAt: Date
}

export interface GetSaveEmailDocument extends SaveEmailDocument {
    _id: Types.ObjectId
}

@Schema({ timestamps: true })
export class SaveEmail {

    @Prop({ required: true })
    from: string
    @Prop({ required: true })
    to: string
    @Prop({ required: true })
    subject: string
    @Prop({ required: true })
    text: string
    @Prop({ required: true })
    html: string
    @Prop({ required: false })
    attachments: string[]
    @Prop({ required: false })
    cc: string[]
    @Prop({ required: true })
    type: string
    @Prop({ default: 'pending' })
    status: string
    @Prop({ required: true, ref: 'Client' })
    clientId: Types.ObjectId
}

export const SaveEmailSchema = SchemaFactory.createForClass(SaveEmail)
