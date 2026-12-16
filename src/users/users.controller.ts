import { Controller, Get, Inject, Param, ParseIntPipe } from '@nestjs/common';
import { UsersService } from './users.service.js';
import type { User } from './user.model.js';

@Controller('users')
export class UsersController {
  constructor(@Inject(UsersService) private readonly users: UsersService) {}

  @Get()
  findAll(): User[] {
    return this.users.findAll();
  }

  @Get(':userId')
  findOne(@Param('userId', ParseIntPipe) userId: number): User {
    return this.users.findOne(userId);
  }
}
