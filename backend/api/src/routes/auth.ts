// authRoutes.ts
import express from 'express';
import { validate } from '../middleware/validateEndoint'; // Assurez-vous que le chemin est correct
import { body } from 'express-validator';
import { register, login, logout } from '../controllers/authController';

const router = express.Router();

// Importer le contrôleur des utilisateurs

router.post(
  '/register',
  validate([
    body('name')
      .notEmpty()
      .withMessage('Le nom est requis')
      .isString()
      .withMessage('Le nom doit être une chaîne de caractères')
      .trim()
      .escape(),
    body('email')
      .notEmpty()
      .withMessage("L'email est requis")
      .isEmail()
      .withMessage('Email invalide')
      .normalizeEmail(),
    body('password')
      .notEmpty()
      .withMessage('Le mot de passe est requis')
      .isLength({ min: 6 })
      .withMessage('Le mot de passe doit contenir au moins 6 caractères'),
  ]),
  register
);
// Route pour la connexion avec validations
router.post(
  '/login',
  validate([
    body('email')
      .notEmpty()
      .withMessage("L'email est requis")
      .isEmail()
      .withMessage('Email invalide')
      .normalizeEmail(),
    body('password')
      .notEmpty()
      .withMessage('Le mot de passe est requis')
      .isLength({ min: 6 })
      .withMessage('Le mot de passe doit contenir au moins 6 caractères'),
  ]),
  login
);
router.post('/logout', logout);

export default router;
