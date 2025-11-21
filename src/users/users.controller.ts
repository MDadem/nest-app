import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
  Delete,
  Query,
  Headers,
  NotFoundException,
  Put,
  BadRequestException,
} from '@nestjs/common';
import { UsersService, User } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // GET /users
  @Get()
  findAll(@Query('status') status?: string) {
    return this.usersService.findAll(status);
  }

  @Get('status/:status')
  findByStatus(@Param('status') status: string) {
    if (!['active', 'inactive'].includes(status)) {
      throw new BadRequestException(
        "Le status doit être 'active' ou 'inactive'",
      );
    }
    return this.usersService.findAll(status);
  }

  // GET /users/:id
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    const user = this.usersService.findOne(id);
    if (!user) throw new NotFoundException(`User with id ${id} not found`);
    return user;
  }

  // POST /users
  @Post()
  create(
    @Body() createUserDto: CreateUserDto,
    @Headers('authorization') auth: string,
  ) {
    console.log('Authorization header:', auth); // just to show it works
    return this.usersService.create(createUserDto);
  }

  // Put /users/:id
  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: Partial<CreateUserDto>,
  ) {
    return this.usersService.update(id, updateUserDto);
  }

  // DELETE /users/:id
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    this.usersService.remove(id);
    return { message: `User ${id} deleted successfully` };
  }
}
