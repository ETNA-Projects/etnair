import { Request, Response } from 'express';
import { AuthService } from '../services/AuthService';

const authService = new AuthService();

// Inscription
export const register = async (req: Request, res: Response) => {
  const { nom, email, mot_de_passe } = req.body;

  if (!nom || !email || !mot_de_passe) {
    return res.status(400).json({ error: 'Nom, email et mot de passe sont requis' });
  }

  try {
    const result = await authService.register(nom, email, mot_de_passe);
    res.status(201).json(result);
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(400).json({ error: 'An unknown error occurred' });
    }
  }
};

// Connexion
export const login = async (req: Request, res: Response) => {
  const { email, mot_de_passe } = req.body;

  if (!email || !mot_de_passe) {
    return res.status(400).json({ error: 'Email et mot de passe sont requis' });
  }

  try {
    const result = await authService.login(email, mot_de_passe);
    res.status(200).json(result);
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(400).json({ error: 'An unknown error occurred' });
    }
  }
};

// Déconnexion (optionnel)
export const logout = async (req: Request, res: Response) => {
  // Pour une application stateless (sans sessions), le logout côté serveur peut être un no-op.
  res.status(200).json({ message: 'Déconnexion réussie' });
};
