import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Types } from "mongoose";
export interface EmailConfigDocument {
    purchaseOrders: string;
    requests: string;
    workOrders: string;
    emailAccountId: Types.ObjectId
    clientId: Types.ObjectId
}

export interface GetEmailConfigDocument extends EmailConfigDocument {
    _id: Types.ObjectId
}


@Schema({ timestamps: true })
export class EmailConfig {

    @Prop({ required: false })
    purchaseOrders: string

    @Prop({ required: false })
    requests: string

    @Prop({ required: false })
    workOrders: string

    @Prop({ required: true, ref: 'ImapAccount' })
    emailAccountId: Types.ObjectId

    @Prop({ required: true, ref: 'Client' })
    clientId: Types.ObjectId

}

export const EmailConfigSchema = SchemaFactory.createForClass(EmailConfig)