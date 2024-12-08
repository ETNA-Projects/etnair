// src/middleware/setUserFields.ts

import { Request, Response, NextFunction } from 'express';

export const setUserFields = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const userId = req.user?.id;

  if (!userId) {
    return res.status(400).json({ error: 'User ID not found' });
  }

  if (req.method === 'POST') {
    req.body.created_by = userId;
  }

  if (req.method === 'PUT' || req.method === 'PATCH') {
    req.body.updated_by = userId;
  }

  next();
};
