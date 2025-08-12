import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Types } from "mongoose";

export interface RequestDocument {
    emailId?: Types.ObjectId
    clientId: Types.ObjectId
    emailAccountId?: Types.ObjectId
    companyId: Types.ObjectId
    id: string
    date: string
    status: string
    attachments: string[]
    description: string

}

export interface GetRequestDocument extends RequestDocument {
    _id: Types.ObjectId
}


@Schema({ timestamps: true })
export class Request {

    @Prop({ required: false, ref: 'SaveEmail' })
    emailId: Types.ObjectId
    @Prop({ required: true, ref: 'Client' })
    clientId: Types.ObjectId
    @Prop({ required: false, ref: 'EmailAccount' })
    emailAccountId: Types.ObjectId
    @Prop({ required: false, ref: 'Company' })
    companyId: Types.ObjectId
    @Prop({ required: true })
    id: string
    @Prop({ required: true })
    date: string
    @Prop({ required: true, default: 'pending' })
    status: string
    @Prop({ required: false })
    attachments: string[]
    @Prop({ required: true })
    description: string
}

export const RequestSchema = SchemaFactory.createForClass(Request)