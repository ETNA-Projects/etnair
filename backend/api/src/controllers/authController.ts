import { Request, Response } from 'express';
import { AuthService } from '../services/AuthService';

const authService = new AuthService();

// Inscription
export const register = async (req: Request, res: Response) => {
  const { name, email, password } = req.body || {};

  try {
    const result = await authService.register(name, email, password);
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
  const { email, password } = req.body || {};

  try {
    const result = await authService.login(email, password);
    res.status(200).json(result);
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(400).json({ error: 'An unknown error occurred' });
    }
  }
};

// Rafraîchir le token
export const refreshToken = async (req: Request, res: Response) => {
  const { refreshToken } = req.body || {};

  if (!refreshToken) {
    res.status(400).json({ error: 'Refresh token manquant' });
    return;
  }

  try {
    const result = await authService.refreshToken(refreshToken);
    res.status(200).json(result);
  } catch (error) {
    if (error instanceof Error) {
      res.status(401).json({ error: error.message });
    } else {
      res.status(401).json({ error: 'Une erreur inconnue est survenue' });
    }
  }
};

// Déconnexion
export const logout = async (req: Request, res: Response) => {
  const { refreshToken } = req.body || {};

  if (!refreshToken) {
    res.status(400).json({ error: 'Refresh token manquant' });
    return;
  }

  try {
    await authService.logout(refreshToken);
    res.status(200).json({ message: 'Déconnexion réussie' });
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la déconnexion' });
  }
};

export const getMe = async (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Access token missing or invalid' });
    return;
  }

  const token = authHeader.split(' ')[1];
  try {
    const result = await authService.verifyToken(token);
    if (result.valid) {
      res.status(200).json({ valid: true });
    } else {
      res.status(401).json({ valid: false, error: result.error });
    }
  } catch (error) {
    res.status(401).json({ valid: false, error: 'Invalid token' });
  }
};

// Changer le mot de passe
export const changePassword = async (req: Request, res: Response) => {
  try {
    const { userId, newPassword } = req.body || {};
    await authService.changePassword(userId, newPassword);
    res.status(200).json({ message: 'Mot de passe changé avec succès' });
  } catch (error) {
    if (error instanceof Error) {
      res.status(500).json({ error: error.message });
    } else {
      res.status(500).json({ error: 'Une erreur est survenue lors du changement de mot de passe' });
    }
  }
};

export const forgotPassword = async (req: Request, res: Response) => {
  try {
    const { email } = req.body || {};
    await authService.forgotPassword(email);
    res.status(200).json({ message: 'Email de réinitialisation du mot de passe envoyé avec succès' });
  } catch (error) {
    if (error instanceof Error) {
      res.status(500).json({ error: error.message });
    } else {
      res.status(500).json({ error: 'Une erreur est survenue lors de la réinitialisation du mot de passe' });
    }
  }
};

export const resetPassword = async (req: Request, res: Response) => {
  const { token, newPassword } = req.body || {};
  const result = await authService.resetPassword(token, newPassword);
  res.status(200).json(result);
};
