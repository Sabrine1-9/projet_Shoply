import { Controller, Get, Post, Body } from '@nestjs/common';
import { UsersService } from './users.service';
import { user } from './user.entity';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  getAllUsers(): Promise<user[]> {
    return this.usersService.findAll();
  }

  @Post()
  createUser(@Body() userData: Partial<user>): Promise<user> {
    return this.usersService.create(userData);
  }
}
