import jwt, { SignOptions } from 'jsonwebtoken';

const JWT_SECRET: string = process.env.JWT_SECRET as string;
const JWT_EXPIRATION: string = process.env.JWT_EXPIRES_IN as string;

export const signToken = (payload: object): string => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRATION } as SignOptions);
}

export const verifyToken = (token: string): object | string => {
  return jwt.verify(token, JWT_SECRET);
}