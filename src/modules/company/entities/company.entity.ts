import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Types } from "mongoose";
export interface CompanyDocument {
    comercialName: string
    email: string
    phone: string
    contactName: string
    address: string
    active: boolean
    businessName: string;
    businessId: string; //ruc
    logo: string;
    clientId: Types.ObjectId;
}



export interface GetCompanyDocument extends CompanyDocument {
    _id: Types.ObjectId
}


@Schema({ timestamps: true })
export class Company {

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
    contactName: string

    @Prop({ required: false })
    address: string

    @Prop({ default: true })
    active: boolean

    @Prop({ required: true, ref: 'Client' })
    clientId: Types.ObjectId

}

export const CompanySchema = SchemaFactory.createForClass(Company)