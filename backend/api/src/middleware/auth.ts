import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { tokenBlacklist } from './tokenBlacklist';

const ACCESS_TOKEN_SECRET = process.env.JWT_SECRET || 'default_secret_key';

interface AuthenticatedUser {
  id: number;
  email: string;
  iat: number;
  exp: number;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

interface CustomRequest extends Request {
  user?: any;
}

export const authenticate = (
  req: CustomRequest,
  res: Response,
  next: NextFunction
) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Token manquant' });
  }

  try {
    jwt.verify(token, ACCESS_TOKEN_SECRET, (err, user) => {
      if (err) {
        return res.status(401).json({ error: 'Token invalide' });
      }

      req.user = user;
      next();
    });
  } catch (error) {
    return res.status(401).json({ error: 'Token invalide ou expiré' });
  }
};
