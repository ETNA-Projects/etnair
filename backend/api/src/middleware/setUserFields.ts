// middleware/setUserFields.ts
import { Request, Response, NextFunction } from 'express';

export const setUserFields = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    // Exemple : Ajouter l'ID de l'utilisateur à la requête
    // Vous devez adapter cela en fonction de votre logique d'authentification
    const userId = req.user?.id; // Supposons que req.user est défini par un autre middleware
    if (userId) {
      req.body.createdBy = userId;
      req.body.updatedBy = userId;
    }
    next();
  } catch (error) {
    res
      .status(500)
      .json({ error: 'Erreur lors de la définition des champs utilisateur.' });
  }
};
