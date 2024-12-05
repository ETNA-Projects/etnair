import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import {tokenBlacklist} from './tokenBlacklist';

interface CustomRequest extends Request {
  user?: any;
}

const secretKey = 'secret';

export const authMiddleware = (req: CustomRequest, res: Response, next: NextFunction) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  if (tokenBlacklist.has(token)) {
    return res.status(401).json({ message: 'Token is blacklisted' });
  }

  jwt.verify(token, secretKey, (err, user) => {
    if (err) {
      return res.status(401).json({ message: 'Invalid token' });
    }

    req.user = user;
    next();
  });
};
