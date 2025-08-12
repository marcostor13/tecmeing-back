import { BadRequestException, Injectable } from '@nestjs/common';
import { IUser, UserService } from '../user/user.service';
import * as bcrypt from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';
import { RegisterDto } from './dto/register.dto';
import { Types } from 'mongoose';
@Injectable()
export class AuthService {
    constructor(
        private userService: UserService,
        private jwtService: JwtService,
    ) { }

    async register(registerDto: RegisterDto): Promise<any> {
        const { email, password, name, roleId, clientId } = registerDto;
        const userExists = await this.userService.findOne(email);
        if (userExists) {
            throw new BadRequestException('El usuario ya existe');
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        await this.userService.create({ email, password: hashedPassword, name, roleId: new Types.ObjectId(roleId), clientId: new Types.ObjectId(clientId) });
        return {
            message: 'Usuario creado correctamente',
        };
    }

    async validateUser(email: string, password: string): Promise<any> {
        const user = await this.userService.findOne(email);
        if (user && user.password && await bcrypt.compare(password, user.password)) {
            const { password, ...result } = user;
            return result;
        }
        return null;
    }

    async login(userData: IUser) {
        if (!userData.email || !userData.password) {
            throw new BadRequestException('Credenciales inválidas');
        }
        const user = await this.validateUser(userData.email, userData.password);
        console.log(user);
        if (!user) {
            throw new BadRequestException('Credenciales inválidas');
        }
        const payload = {
            email: user.email,
            userId: user._id.toString(),
            roles: [user.role.name]
        }
        return {
            access_token: this.jwtService.sign(payload),
            ...user,
        };
    }
}