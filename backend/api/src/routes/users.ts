// routes/users.js
import express from 'express';
import multer from 'multer';
import { body, param } from 'express-validator';
import { validate, validateIdParam } from '../middleware/validateEndoint';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

// Importer le contrôleur des utilisateurs
import {
  getUserByToken,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  updateProfilePicture,
  deleteProfilePicture,
} from '../controllers/usersController';

const updateUserValidation = [
  body('nom')
    .optional()
    .isString()
    .withMessage('Le nom doit être une chaîne de caractères')
    .trim()
    .notEmpty()
    .withMessage('Le nom ne peut pas être vide'),
  body('email')
    .optional()
    .isEmail()
    .withMessage('Email invalide')
    .normalizeEmail(),
  body('mot_de_passe')
    .optional()
    .isLength({ min: 6 })
    .withMessage('Le mot de passe doit contenir au moins 6 caractères'),
  body('image_profil')
    .optional()
    .isString()
    .withMessage('image_profil doit être une chaîne de caractères')
    .trim(),
];

const deleteUserValidation = [
  param('id').isInt({ gt: 0 }).withMessage("L'id doit être un entier positif"),
];

// Validation pour la mise à jour de l'image de profil
const updateProfilePictureValidation = [
  param('id').isInt({ gt: 0 }).withMessage("L'id doit être un entier positif"),
];

// Validation pour la suppression de l'image de profil
const deleteProfilePictureValidation = [
  param('id').isInt({ gt: 0 }).withMessage("L'id doit être un entier positif"),
];
// Définir les routes pour les utilisateurs
router.get('/', getUsers);
router.get('/currentUser', getUserByToken);
router.get('/:id', validateIdParam, getUserById);
router.put('/:id', validate(updateUserValidation), updateUser);
router.delete('/:id', validate(deleteUserValidation), deleteUser);
router.post(
  '/:id/images',
  upload.single('image'),
  validate(updateProfilePictureValidation),
  updateProfilePicture
);
router.delete(
  '/:id/images',
  validate(deleteProfilePictureValidation),
  deleteProfilePicture
);
export default router;
