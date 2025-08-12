import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Types } from "mongoose";
export interface ClientDocument {
    comercialName: string
    email: string
    phone: string
    address: string
    active: boolean
    businessName: string;
    businessId: string; //ruc
    logo: string;
}



export interface GetClientDocument extends ClientDocument {
    _id: Types.ObjectId
}


@Schema({ timestamps: true })
export class Client {

    @Prop({ required: true })
    comercialName: string

    @Prop({ required: false })
    logo: string

    @Prop({ required: false })
    businessName: string

    @Prop({ required: false })
    businessId: string

    @Prop({ required: true })
    email: string

    @Prop({ required: false })
    phone: string

    @Prop({ required: false })
    address: string

    @Prop({ default: true })
    active: boolean

}

export const ClientSchema = SchemaFactory.createForClass(Client)