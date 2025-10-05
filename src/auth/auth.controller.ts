// src/auth/auth.controller.ts
import { Body, Controller, Post } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import {
  SignupDto,
  LoginDto,
  RequestResetDto,
  ResetPasswordDto,
} from './dto/auth.dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  @Post('signup')
  @ApiOperation({ summary: 'Register a new user' })
  @ApiResponse({ status: 201, description: 'User created successfully' })
  signup(@Body() body: SignupDto) {
    return this.auth.signup(body.email, body.password);
  }

  @Post('login')
  @ApiOperation({ summary: 'Login and get access token' })
  @ApiResponse({
    status: 200,
    description: 'JWT access token',
    schema: {
      example: { access_token: 'eyJhbGciOiJSUzI1NiIsInR5cCI...' },
    },
  })
  login(@Body() body: LoginDto) {
    return this.auth.login(body.email, body.password);
  }

  @Post('request-reset')
  @ApiOperation({ summary: 'Request a password reset token' })
  @ApiResponse({
    status: 200,
    description: 'Password reset token',
    schema: {
      example: { reset_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI...' },
    },
  })
  requestReset(@Body() body: RequestResetDto) {
    return this.auth.generatePasswordResetToken(body.email);
  }

  @Post('reset-password')
  @ApiOperation({ summary: 'Reset password with reset token' })
  @ApiResponse({ status: 200, description: 'Password updated successfully' })
  resetPassword(@Body() body: ResetPasswordDto) {
    return this.auth.resetPassword(body.token, body.newPassword);
  }
}
