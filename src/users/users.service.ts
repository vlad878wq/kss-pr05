import { Injectable, NotFoundException } from '@nestjs/common';
import type { User } from './user.model.js';
import { USERS_SEED } from './users.seed.js';

@Injectable()
export class UsersService {
  private readonly users = USERS_SEED.map(user => ({ ...user }));

  findAll(): User[] {
    return this.users.map(user => ({ ...user }));
  }

  find(id: number): User | undefined {
    const user = this.users.find(item => item.id === id);
    return user ? { ...user } : undefined;
  }

  findOne(id: number): User {
    const user = this.find(id);
    if (!user) throw new NotFoundException(`Користувача з id=${id} не знайдено`);
    return user;
  }
}
