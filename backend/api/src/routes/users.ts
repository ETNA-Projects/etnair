// routes/utilisateurs.js
import express from 'express';
import { body, param, query } from 'express-validator';
import { validate, validateIdParam } from '../middleware/validateEndpoint';
import { uploadUsers } from '../middleware/upload';

// Importer le contrôleur des utilisateurs
import {
  getUserByToken,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  updateProfilePicture,
  deleteProfilePicture,
  changePassword, 
  addRole,
  removeRole
} from '../controllers/usersController';

const router = express.Router();
/**
 * @swagger
 * components:
 *   schemas:
 *     Utilisateurs:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           description: L'ID de l'utilisateur.
 *           example: 1
 *         nom:
 *           type: string
 *           description: Le nom de l'utilisateur.
 *           example: John Doe
 *         email:
 *           type: string
 *           description: L'email de l'utilisateur.
 *           example: johndoe@example.com
 *         date_creation:
 *           type: string
 *           format: date-time
 *           description: La date et l'heure de création de l'utilisateur.
 *           example: 2023-01-01T00:00:00.000Z
 *         photo_profil:
 *           type: string
 *           description: Le chemin vers la photo de profil de l'utilisateur.
 *           example: /images/profile/1_profile.jpg
 *
 * @swagger
 * /users:
 *   get:
 *     summary: Récupérer une liste d'utilisateurs
 *     tags: [Utilisateurs]
 *     responses:
 *       200:
 *         description: Une liste d'utilisateurs.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Utilisateurs'
 *       500:
 *         description: Erreur interne du serveur.
 *
 * @swagger
 * /users/search:
 *   get:
 *     summary: Récupérer une liste d'utilisateurs filtrés
 *     tags: [Utilisateurs]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Le numéro de la page.
 *         example: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Le nombre d'utilisateurs par page.
 *         example: 10
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *         description: Le champ de tri.
 *         example: nom
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *         description: L'ordre de tri (asc ou desc).
 *         example: asc
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         description: La requête de recherche.
 *         example: John
 *     responses:
 *       200:
 *         description: Une liste d'utilisateurs filtrés.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Utilisateurs'
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     total:
 *                       type: integer
 *                       description: Le nombre total d'utilisateurs.
 *                       example: 100
 *                     page:
 *                       type: integer
 *                       description: Le numéro de la page actuelle.
 *                       example: 1
 *                     limit:
 *                       type: integer
 *                       description: Le nombre d'utilisateurs par page.
 *                       example: 10
 *       500:
 *         description: Erreur interne du serveur.
 *
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Récupérer un utilisateur par ID
 *     tags: [Utilisateurs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: L'ID de l'utilisateur.
 *         example: 1
 *     responses:
 *       200:
 *         description: Un objet utilisateur.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Utilisateurs'
 *       404:
 *         description: Utilisateur non trouvé.
 *       500:
 *         description: Erreur interne du serveur.
 *
 *   put:
 *     summary: Mettre à jour un utilisateur par ID
 *     tags: [Utilisateurs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: L'ID de l'utilisateur.
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nom:
 *                 type: string
 *                 description: Le nom de l'utilisateur.
 *                 example: John Doe
 *               email:
 *                 type: string
 *                 description: L'email de l'utilisateur.
 *                 example: johndoe@example.com
 *               mot_de_passe:
 *                 type: string
 *                 description: Le mot de passe de l'utilisateur.
 *                 example: password123
 *               image_profil:
 *                 type: string
 *                 description: L'image de profil de l'utilisateur.
 *                 example: /images/profile/1_profile.jpg
 *     responses:
 *       200:
 *         description: Utilisateur mis à jour avec succès.
 *         content:
 *           application/json:
 *   delete:
 *     summary: Supprimer un utilisateur par ID
 *     tags: [Utilisateurs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: L'ID de l'utilisateur.
 *     responses:
 *       200:
 *         description: Utilisateur supprimé avec succès.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Utilisateur supprimé avec succès
 *       400:
 *         description: Mauvaise requête.
 *       500:
 *         description: Erreur interne du serveur.
 *
 * @swagger
 * /users/profilePicture:
 *   post:
 *     summary: Mettre à jour la photo de profil de l'utilisateur authentifié
 *     tags: [Utilisateurs]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: Le fichier de la photo de profil.
 *     responses:
 *       200:
 *         description: Photo de profil mise à jour avec succès.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Image de profil mise à jour avec succès
 *                 data:
 *                   $ref: '#/components/schemas/Utilisateurs'
 *       400:
 *         description: Mauvaise requête.
 *       500:
 *         description: Erreur interne du serveur.
 *
 *   delete:
 *     summary: Supprimer la photo de profil de l'utilisateur authentifié
 *     tags: [Utilisateurs]
 *     responses:
 *       200:
 *         description: Photo de profil supprimée avec succès.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Image de profil supprimée avec succès
 *                 data:
 *                   $ref: '#/components/schemas/Utilisateurs'
 *       500:
 *         description: Erreur interne du serveur.
 *
 * @swagger
 * /users/currentUser:
 *   get:
 *     summary: Récupérer les informations de l'utilisateur authentifié
 *     tags: [Utilisateurs]
 *     responses:
 *       200:
 *         description: Les informations de l'utilisateur authentifié.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Utilisateurs'
 *       404:
 *         description: Utilisateur non trouvé.
 *       500:
 *         description: Erreur interne du serveur.
 */


/**
 * @swagger
 * /change-password:
 *   post:
 *     summary: Change le mot de passe de l'utilisateur
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - newPassword
 *             properties:
 *               newPassword:
 *                 type: string
 *                 description: Nouveau mot de passe
 *     responses:
 *       200:
 *         description: Mot de passe modifié avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       401:
 *         description: Non autorisé
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 */

/**
 * @swagger
 * /users/add-role:
 *   post:
 *     summary: Ajouter un rôle à un utilisateur
 *     tags: [Utilisateurs]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               roleId:
 *                 type: integer
 *                 description: L'ID du rôle
 *                 example: 1
 */

/**
 * @swagger
 * /users/remove-role:
 *   post:
 *     summary: Supprimer un rôle à un utilisateur
 *     tags: [Utilisateurs]
 *     security:
 *       - bearerAuth: []
 */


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
    .isIn(['created_at', 'name', 'email'])
    .withMessage(
      'Le paramètre "sort" doit être l\'un des suivants : "created_at", "name", "email"'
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
router.put(
  '/profilePicture',
  uploadUsers.single('image'),
  updateProfilePicture
); // Route pour mettre à jour l'image de profil
router.delete('/profilePicture', deleteProfilePicture); // Route pour supprimer l'image de profil
router.put('/', validate(updateUserValidation), updateUser); // Route pour mettre à jour un utilisateur
router.get('/:id', validateIdParam, getUserById); // Route pour obtenir un utilisateur par ID
router.delete('/:id', validate(deleteUserValidation), deleteUser); // Route pour supprimer un utilisateur

router.post(
  '/change-password',
  validate([
    body('newPassword')
      .notEmpty()
      .withMessage('Le nouveau mot de passe est requis')
      .isLength({ min: 6 })
      .withMessage('Le mot de passe doit contenir au moins 6 caractères'),

  ]),
  changePassword
);

router.post('/add-role', addRole);
router.post('/remove-role', removeRole);

export default router;
