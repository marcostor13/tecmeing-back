import { Controller, Post, UseGuards, Request, HttpCode, HttpStatus, Get, Req, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthGuard } from '@nestjs/passport';
import { RegisterDto } from './dto/register.dto';
import { RolesGuard } from './guards/roles.guard';
import { Roles } from './decorators/roles.decorador';
import { ROLES } from './enums/roles.enum';
@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }


    // @UseGuards(AuthGuard('jwt'), RolesGuard)
    // @Roles(ROLES.SUPER_ADMIN)
    @Post('register')
    async register(@Body() registerDto: RegisterDto) {
        return await this.authService.register(registerDto);
    }

    @UseGuards(AuthGuard('local'))
    @Post('login')
    @HttpCode(HttpStatus.OK)
    async login(@Body() req) {
        return this.authService.login(req);
    }

    @UseGuards(AuthGuard('jwt'))
    @Get('profile')
    getProfile(@Request() req) {
        return req.user;
    }

}