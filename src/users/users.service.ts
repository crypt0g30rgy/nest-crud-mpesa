// src/users/users.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity';
import { UpdateProfileDto } from '../profile/dto/update-profile.dto';

@Injectable()
export class UsersService {
  private users: User[] = [
    { id: 1, email: 'user1@example.com', name: 'User One', password: 'hashedpassword1', createdAt: new Date() },
    { id: 2, email: 'user2@example.com', name: 'User Two', password: 'hashedpassword2', createdAt: new Date() },
  ];

  private idCounter = 3; // next ID

  async create(email: string, password: string): Promise<User> {
    const name = 'test';
    const hash = await bcrypt.hash(password, 10);
    const user = new User(this.idCounter++, email, hash, name);
    this.users.push(user);
    return user;
  }

  async findByEmail(email: string): Promise<User | undefined> {
    return this.users.find(u => u.email === email);
  }

  async findById(userId: number): Promise<User> {
    const user = this.users.find(u => u.id === userId);
    if (!user) throw new NotFoundException(`User with id ${userId} not found`);
    return user;
  }

  async update(userId: number, body: UpdateProfileDto): Promise<User> {
    const userIndex = this.users.findIndex(u => u.id === userId);
    if (userIndex === -1) throw new NotFoundException(`User with id ${userId} not found`);

    const updatedUser = { ...this.users[userIndex], ...body };
    this.users[userIndex] = updatedUser;
    return updatedUser;
  }

  async updatePassword(email: string, newPassword: string): Promise<User | undefined> {
    const user = await this.findByEmail(email);
    if (user) {
      user.password = await bcrypt.hash(newPassword, 10);
    }
    return user;
  }

  async delete(userId: number): Promise<void> {
    const userIndex = this.users.findIndex(u => u.id === userId);
    if (userIndex === -1) throw new NotFoundException(`User with id ${userId} not found`);
    this.users.splice(userIndex, 1);
  }

  findAll() {
    return this.users;
  }
}
