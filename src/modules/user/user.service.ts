import { Injectable, Type } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './schemas/user.schema';
import { Model, Types } from 'mongoose';
import { GetRoleDocument } from '../role/entities/role.entity';
import { UpdateUserDto } from './dto/update-user.dto';
import { IResponse } from 'src/interfaces/response.interface';
import { GetClientDocument } from '../client/entities/client.entity';
import { ROLES } from '../auth/enums/roles.enum';
import { RoleService } from '../role/role.service';

export interface IUser {
    _id?: Types.ObjectId;
    email: string;
    name: string;
    password?: string;
    roleId?: Types.ObjectId;
    clientId?: Types.ObjectId;
    roles?: string[];
    role?: GetRoleDocument
    client?: GetClientDocument
}

@Injectable()
export class UserService {

    constructor(
        @InjectModel(User.name) private userModel: Model<UserDocument>,
        private readonly roleService: RoleService
    ) { }

    async findByIdSuperAdmin(id: string): Promise<IUser | null> {
        const user = await this.userModel.findById(id).populate('roleId').exec();
        if (!user) {
            return null;
        }
        const { roleId, ...userWithoutRoleId } = user.toObject();
        return {
            ...userWithoutRoleId,
            role: roleId as unknown as GetRoleDocument,
        } as IUser;
    }

    async findAllExceptSuperAdmin(clientId: string, search: string, limit: number, page: number): Promise<IResponse<IUser[]>> {
        const superAdminRoleId = await this.roleService.findByName(ROLES.SUPER_ADMIN);
        console.log(superAdminRoleId);
        const query = search ? { $or: [{ name: { $regex: search, $options: 'i' } }, { email: { $regex: search, $options: 'i' } }] } : {};
        const users = await this.userModel.find({ ...query, clientId: new Types.ObjectId(clientId), roleId: { $ne: superAdminRoleId } }).populate('roleId').skip((page - 1) * limit).limit(limit).exec();
        return {
            data: users.map(user => {
                const { password, ...userWithoutPassword } = user.toObject();
                const role: any = user.roleId
                return {
                    ...userWithoutPassword,
                    role: role.name,
                } as IUser;
            }),
            total: users.length,
            page,
            limit
        }
    }

    async findById(id: string, clientId: string): Promise<IUser | null> {
        const user = await this.userModel.findById(id).populate('roleId').populate('clientId').exec();
        if (!user) {
            return null;
        }
        const { roleId, ...userWithoutRoleId } = user.toObject();
        return {
            ...userWithoutRoleId,
            role: roleId as unknown as GetRoleDocument,
            client: clientId as unknown as GetClientDocument,
        } as IUser;
    }

    async findOneSuperAdmin(id: string): Promise<IUser | null> {
        const user = await this.userModel.findById(id).populate('roleId').exec();
        if (!user) {
            return null;
        }
        const { roleId, clientId, ...userWithoutRoleId } = user.toObject();
        return {
            ...userWithoutRoleId,
            role: roleId as unknown as GetRoleDocument,
            client: clientId as unknown as GetClientDocument,
        };
    }

    async findOne(email: string): Promise<IUser | null> {
        const user = await this.userModel.findOne({ email }).populate('roleId').populate('clientId').exec();
        if (!user) {
            return null;
        }
        const { roleId, clientId, ...userWithoutRoleId } = user.toObject();
        return {
            ...userWithoutRoleId,
            role: roleId as unknown as GetRoleDocument,
            client: clientId as unknown as GetClientDocument,
        };
    }

    async create(userData: IUser): Promise<IUser | null> {
        const createdUser = new this.userModel(userData);
        const clientId = new Types.ObjectId(userData.clientId)
        createdUser.clientId = clientId
        const savedUser = await createdUser.save();
        const populatedUser = await this.userModel.findById(savedUser._id).populate('roleId').populate('clientId').exec();
        const { password, ...userWithoutPassword } = populatedUser?.toObject() || {};
        return userWithoutPassword as IUser;
    }

    async findByPagination(limit: number, page: number, search: string = '', clientId: string): Promise<IResponse<IUser[]>> {
        const query = search ? { $or: [{ name: { $regex: search, $options: 'i' } }, { email: { $regex: search, $options: 'i' } }] } : {};
        const users = await this.userModel.find({ ...query, clientId: new Types.ObjectId(clientId) }).populate('roleId').populate('clientId').skip((page - 1) * limit).limit(limit).exec();
        return {
            data: users.map(user => {
                const { password, ...userWithoutPassword } = user.toObject();
                const role: any = user.roleId
                return {
                    ...userWithoutPassword,
                    role: role.name,
                } as IUser;
            }),
            total: users.length,
            page,
            limit
        }
    }

    async findByPaginationSuperAdmin(limit: number, page: number, search: string = ''): Promise<IResponse<IUser[]>> {
        const query = search ? { $or: [{ name: { $regex: search, $options: 'i' } }, { email: { $regex: search, $options: 'i' } }] } : {};
        const users = await this.userModel.find(query).populate('roleId').populate('clientId').skip((page - 1) * limit).limit(limit).exec();
        return {
            data: users.map(user => {
                const { password, ...userWithoutPassword } = user.toObject();
                const role: any = user.roleId
                return {
                    ...userWithoutPassword,
                    role: role.name,
                } as IUser;
            }),
            total: users.length,
            page,
            limit
        }
    }


    async findAllSuperAdmin(): Promise<IUser[]> {
        const users = await this.userModel.find().populate('roleId').exec();
        return users.map(user => {
            const { password, ...userWithoutPassword } = user.toObject();
            return userWithoutPassword as IUser;
        });
    }

    async findAll(clientId: string): Promise<IUser[]> {
        const users = await this.userModel.find({ clientId: new Types.ObjectId(clientId) }).populate('roleId').populate('clientId').exec();
        return users.map(user => {
            const { password, ...userWithoutPassword } = user.toObject();
            return userWithoutPassword as IUser;
        });
    }

    async update(id: string, updateUserDto: UpdateUserDto): Promise<IUser | null> {
        const updatedUser = await this.userModel.findByIdAndUpdate(id, updateUserDto, { new: true }).populate('roleId').populate('clientId').exec();
        const { password, ...userWithoutPassword } = updatedUser?.toObject() || {};
        return userWithoutPassword as IUser;
    }

    async remove(id: string): Promise<IUser | null> {
        const deletedUser = await this.userModel.findByIdAndDelete(id).exec();
        return deletedUser?.toObject() as IUser;
    }

}
