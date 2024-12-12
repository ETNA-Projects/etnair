// routes/users.js
import express from 'express';
import multer from 'multer';
import { body, param, query } from 'express-validator';
import { validate, validateIdParam } from '../middleware/validateEndpoint';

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
  getFilteredUsers,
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

// Validation pour la recherche des utilisateurs filtrés
const getFilteredUsersValidation = [
  query('page')
    .optional()
    .isInt({ gt: 0 })
    .withMessage('Le paramètre "page" doit être un entier positif')
    .toInt(),
  query('limit')
    .optional()
    .isInt({ gt: 0 })
    .withMessage('Le paramètre "limit" doit être un entier positif')
    .toInt(),
  query('sort')
    .optional()
    .isIn(['created_at', 'nom', 'email'])
    .withMessage(
      'Le paramètre "sort" doit être l\'un des suivants : "created_at", "nom", "email"'
    ),
  query('order')
    .optional()
    .isIn(['asc', 'desc'])
    .withMessage('Le paramètre "order" doit être soit "asc" soit "desc"'),
  query('query')
    .optional()
    .isString()
    .withMessage('Le paramètre "query" doit être une chaîne de caractères')
    .trim()
    .escape(),
];

router.get('/', getUsers); //Route pour obtenir tous les utilisateurs
router.get('/currentUser', getUserByToken); //Route pour obtenir l'utilisateur actuel
router.get('/search', validate(getFilteredUsersValidation), getFilteredUsers);
router.get('/:id', validateIdParam, getUserById); // Route pour obtenir un utilisateur par ID avec validation
router.put('/:id', validate(updateUserValidation), updateUser); // Route pour mettre à jour un utilisateur avec validation
router.delete('/:id', validate(deleteUserValidation), deleteUser); // Route pour supprimer un utilisateur avec validation
router.post(
  '/:id/images',
  upload.single('image'),
  validate(updateProfilePictureValidation),
  updateProfilePicture
); // Route pour mettre à jour l'image de profil avec validation
router.delete(
  '/:id/images',
  validate(deleteProfilePictureValidation),
  deleteProfilePicture
); // Route pour supprimer l'image de profil avec validation
export default router;
