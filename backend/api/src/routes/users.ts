// routes/utilisateurs.js
import express from 'express';
import multer from 'multer';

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
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Le nombre d'utilisateurs par page.
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *         description: Le champ de tri.
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *         description: L'ordre de tri (asc ou desc).
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         description: La requête de recherche.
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
 *                     page:
 *                       type: integer
 *                       description: Le numéro de la page actuelle.
 *                     limit:
 *                       type: integer
 *                       description: Le nombre d'utilisateurs par page.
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
 * @swagger
 * /users/{id}:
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
 *               email:
 *                 type: string
 *                 description: L'email de l'utilisateur.
 *               mot_de_passe:
 *                 type: string
 *                 description: Le mot de passe de l'utilisateur.
 *               image_profil:
 *                 type: string
 *                 description: L'image de profil de l'utilisateur.
 *     responses:
 *       200:
 *         description: Utilisateur mis à jour avec succès.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Utilisateur mis à jour avec succès
 *                 data:
 *                   $ref: '#/components/schemas/Utilisateurs'
 *       400:
 *         description: Mauvaise requête.
 *       500:
 *         description: Erreur interne du serveur.
 * 
 * @swagger
 * /users/{id}:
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
 * /users/photo-profil:
 *   put:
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
 * @swagger
 * /users/photo-profil:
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
const upload = multer({ dest: 'uploads/' });

// Importer le contrôleur des utilisateurs
import {
  getFilteredUsers,
  getUserByToken,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  updateProfilePicture,
  deleteProfilePicture,
} from '../controllers/usersController';

// Définir les routes pour les utilisateurs
router.get('/', getUsers); // Route pour obtenir tous les utilisateurs
router.get('/search', getFilteredUsers)
router.get('/currentUser', getUserByToken); // Route pour obtenir les informations de l'utilisateur avec le token
router.get('/:id', getUserById); // Route pour obtenir un utilisateur par ID
router.put('/:id', updateUser); // Route pour mettre à jour un utilisateur
router.delete('/:id', deleteUser); // Route pour supprimer un utilisateur
router.post('/:id/images', upload.single('image'), updateProfilePicture); // Route pour mettre à jour la photo de profil d'un utilisateur
router.delete('/:id/images', deleteProfilePicture); // Route pour supprimer la photo de profil d'un utilisateur
module.exports = router;
