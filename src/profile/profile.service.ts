// src/profile/profile.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class ProfileService {
  constructor(private readonly usersService: UsersService) {}

  // Get the current user's profile
  async getMe(userId: number) {
    const user = await this.usersService.findById(userId);
    if (!user) throw new NotFoundException('User not found');

    // Return only relevant fields
    const { id, email, name, createdAt } = user;
    return { id, email, name, createdAt };
  }

  // Update the current user's profile
  async updateMe(userId: number, body: UpdateProfileDto) {
    const user = await this.usersService.findById(userId);
    if (!user) throw new NotFoundException('User not found');

    const updatedUser = await this.usersService.update(userId, body);
    const { id, email, name } = updatedUser;
    return { id, email, name, message: 'Profile updated successfully' };
  }

  // Delete the current user's profile
  async deleteMe(userId: number) {
    const user = await this.usersService.findById(userId);
    if (!user) throw new NotFoundException('User not found');

    await this.usersService.delete(userId);
    return { message: 'Profile deleted successfully' };
  }

  // Get the user's profile settings
  async getSettings(userId: number) {
    const user = await this.usersService.findById(userId);
    if (!user) throw new NotFoundException('User not found');

    // Example settings (replace with real settings)
    const settings = {
      notifications: true,
      theme: 'dark',
      language: 'en',
    };

    return { userId: user.id, settings };
  }
}
