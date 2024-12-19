// middleware/validateEndpoint.ts
import { param } from 'express-validator';
import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';

export const validate = (validations: any[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    await Promise.all(validations.map((validation) => validation.run(req)));

    const errors = validationResult(req);
    if (errors.isEmpty()) {
      return next();
    }

    res.status(400).json({ errors: errors.array() });
  };
};

// Middleware de validation des paramètres 'id'
export const validateIdParam = validate([
  param('id')
    .isInt({ gt: 0 })
    .withMessage("L'ID doit être un entier positif")
    .toInt(),

]);
