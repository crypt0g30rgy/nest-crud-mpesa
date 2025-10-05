// src/auth/jwt.strategy.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  private publicKey: string;

  constructor(private configService: ConfigService) {
    const jwtConfig = configService.get<any>('jwt');
    const publicKey = jwtConfig.publicKey;

    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: publicKey, // use your public key
      algorithms: ['RS256'],
    });

    this.publicKey = publicKey;
  }

  async validate(payload: { sub: number; email: string }) {
    // This object will be attached to req.user
    console.log(payload.email)
    return { userId: payload.sub, email: payload.email };
  }
}