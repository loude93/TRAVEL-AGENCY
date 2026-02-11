import jwt from 'jsonwebtoken';
import { NextRequest } from 'next/server';

const SECRET = process.env.JWT_SECRET || 'dev-secret';

export type AuthPayload = {
  userId: number;
  role: 'ADMIN' | 'STAFF';
};

export function signToken(payload: AuthPayload) {
  return jwt.sign(payload, SECRET, { expiresIn: '7d' });
}

export function verifyToken(token?: string): AuthPayload | null {
  if (!token) return null;
  try {
    return jwt.verify(token, SECRET) as AuthPayload;
  } catch {
    return null;
  }
}

export function readAuth(req: NextRequest) {
  const bearer = req.headers.get('authorization')?.replace('Bearer ', '');
  return verifyToken(bearer);
}
