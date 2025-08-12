import { Controller, Get, Body, Patch, Param, Delete, UseGuards, Query } from '@nestjs/common';
import { UserService } from './user.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/guards/roles.guard';
import { ROLES } from '../auth/enums/roles.enum';
import { Roles } from '../auth/decorators/roles.decorador';

@ApiTags('User')
@Controller('user')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class UserController {
  constructor(private readonly userService: UserService) { }

  @Roles(ROLES.SUPER_ADMIN)
  @Get()
  findAllSuperAdmin() {
    return this.userService.findAllSuperAdmin();
  }

  @Roles(ROLES.SUPER_ADMIN, ROLES.ADMIN)
  @Get(':clientId')
  findAll(@Param('clientId') clientId: string) {
    return this.userService.findAll(clientId);
  }

  @Roles(ROLES.SUPER_ADMIN, ROLES.ADMIN)
  @Get('except-super/:clientId')
  findAllExceptSuperAdmin(@Param('clientId') clientId: string, @Query('search') search: string, @Query('limit') limit: number, @Query('page') page: number) {
    return this.userService.findAllExceptSuperAdmin(clientId, search, limit, page);
  }

  @Roles(ROLES.SUPER_ADMIN, ROLES.ADMIN)
  @Get('by-id/:id')
  findByIdSuperAdmin(@Param('id') id: string) {
    return this.userService.findByIdSuperAdmin(id);
  }

  @Roles(ROLES.SUPER_ADMIN, ROLES.ADMIN)
  @Get('by-id/:id/:clientId ')
  findById(@Param('id') id: string, @Param('clientId') clientId: string) {
    return this.userService.findById(id, clientId);
  }

  @Roles(ROLES.SUPER_ADMIN, ROLES.ADMIN)
  @Get(':limit/:page')
  findByPaginationSuperAdmin(@Param('limit') limit: number, @Param('page') page: number, @Query('search') search: string) {
    return this.userService.findByPaginationSuperAdmin(limit, page, search);
  }

  @Roles(ROLES.SUPER_ADMIN, ROLES.ADMIN)
  @Get(':limit/:page/:clientId')
  findByPagination(@Param('limit') limit: number, @Param('page') page: number, @Query('search') search: string, @Param('clientId') clientId: string) {
    return this.userService.findByPagination(limit, page, search, clientId);
  }


  @Roles(ROLES.SUPER_ADMIN, ROLES.ADMIN)
  @Get('by-id/:id')
  findOneSuperAdmin(@Param('id') id: string) {
    return this.userService.findOneSuperAdmin(id);
  }

  @Roles(ROLES.SUPER_ADMIN, ROLES.ADMIN)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userService.findOne(id);
  }

  @Roles(ROLES.SUPER_ADMIN, ROLES.ADMIN)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.userService.update(id, updateUserDto);
  }

  @Roles(ROLES.SUPER_ADMIN, ROLES.ADMIN)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.userService.remove(id);
  }
}
