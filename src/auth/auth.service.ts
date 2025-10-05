import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  private privateKey: string;
  private expiresIn: string;

  private passResetSecret: string;
  private passResetExpiresIn: string;

  constructor(
    private configService: ConfigService,
    private usersService: UsersService,
  ) {
    const jwtConfig = this.configService.get<any>('jwt');

    console.log(jwtConfig)

    this.privateKey = jwtConfig.privateKey;
    this.expiresIn = jwtConfig.expiresIn;
    this.passResetSecret = jwtConfig.passResetSecret;
    this.passResetExpiresIn = jwtConfig.passResetExpiresIn;
  }

  async signup(email: string, password: string) {
    const existing = await this.usersService.findByEmail(email);
    if (existing) throw new BadRequestException('User already exists');

    const user = await this.usersService.create(email, password);
    return { message: 'User created', user: { id: user.id, email: user.email } };
  }

  async login(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) throw new UnauthorizedException('Invalid credentials');

    const payload = { sub: user.id, email: user.email };
    const token = jwt.sign(payload, this.privateKey, {
      algorithm: 'RS256',
      expiresIn: this.expiresIn,
    });

    return { access_token: token };
  }

  async generatePasswordResetToken(email: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) throw new BadRequestException('No user with this email');

    const payload = { sub: user.id, email: user.email };
    const reset_token = jwt.sign(payload, this.passResetSecret, {
      algorithm: 'HS256',
      expiresIn: this.passResetExpiresIn,
    });

    return { reset_token };
  }

  async resetPassword(token: string, newPassword: string) {
    try {
      const payload = jwt.verify(token, this.passResetSecret, { algorithms: ['HS256'] }) as any;
      await this.usersService.updatePassword(payload.email, newPassword);
      return { message: 'Password updated successfully' };
    } catch (e) {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}
