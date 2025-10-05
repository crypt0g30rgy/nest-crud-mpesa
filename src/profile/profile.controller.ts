import { Controller, Get, Patch, Delete, Request, UseGuards } from '@nestjs/common';
import { ProfileService } from './profile.service';
import { AuthGuard } from '@nestjs/passport';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';

@UseGuards(JwtAuthGuard)
@Controller('profile')
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Get('me')
  fetch(@Request() req) {
    console.log('testy')
    console.log(req.user.userId)
    return this.profileService.getMe(req.user.userId);
  }

  @Get('settings')
  load(@Request() req) {
    return this.profileService.getSettings(req.user.userId);
  }

  @Patch('me')
  update(@Request() req) {
    return this.profileService.updateMe(req.user.userId, req.body);
  }

  @Delete('me')
  remove(@Request() req) {
    return this.profileService.deleteMe(req.user.userId);
  }
}