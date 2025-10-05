import { registerAs } from '@nestjs/config';
import * as fs from 'fs';
import * as path from 'path';

export default registerAs('jwt', () => {
  const privateKeyPath = (process.env.MPESA_ENV === 'production'
    ? process.env.AUTH_PRIVATE_KEY_PROD
    : process.env.AUTH_PRIVATE_KEY_DEV) as string;

  const publicKeyPath = (process.env.MPESA_ENV === 'production'
    ? process.env.AUTH_PUBLIC_KEY_PROD
    : process.env.AUTH_PUBLIC_KEY_DEV) as string;

  return {
    expiresIn: process.env.JWT_EXPIRES_IN,
    passResetSecret: process.env.PASS_RESET_JWT_SECRET!,
    passResetExpiresIn: process.env.PASS_RESET_JWT_EXPIRES_IN,

    privateKey: fs.readFileSync(path.resolve(privateKeyPath), 'utf8'),
    publicKey: fs.readFileSync(path.resolve(publicKeyPath), 'utf8'),
  };
});
