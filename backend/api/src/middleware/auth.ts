import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

const SECRET_KEY = 'your_secret_key'; // Remplacez par une variable d'environnement

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Token manquant' });
  }

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    (req as any).user = decoded; // Ajouter les informations du token à l'objet `req`
    next(); // Passer à la route suivante
  } catch (error) {
    return res.status(401).json({ error: 'Token invalide ou expiré' });
  }
};
