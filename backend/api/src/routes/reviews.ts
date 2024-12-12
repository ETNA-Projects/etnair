/**
 * @swagger
 * tags:
 *   name: Reviews
 *   description: API pour la gestion des commentaires
 */

/**
 * @swagger
 * /reviews:
 *   get:
 *     summary: Récupère tous les commentaires
 *     tags: [Reviews]
 *     responses:
 *       200:
 *         description: La liste de tous les commentaires
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Review'
 *       500:
 *         description: Erreur lors de la récupération des commentaires
 */

/**
 * @swagger
 * /reviews/search:
 *   get:
 *     summary: Récupère les commentaires filtrés
 *     tags: [Reviews]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Numéro de la page
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Nombre de commentaires par page
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *         description: Champ de tri
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *         description: Ordre de tri (asc ou desc)
 *       - in: query
 *         name: rating
 *         schema:
 *           type: integer
 *         description: Filtrer par note
 *       - in: query
 *         name: listing_id
 *         schema:
 *           type: integer
 *         description: Filtrer par ID d'annonce
 *     responses:
 *       200:
 *         description: La liste des commentaires filtrés
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Review'
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     total:
 *                       type: integer
 *                     page:
 *                       type: integer
 *                     limit:
 *                       type: integer
 *       500:
 *         description: Erreur lors de la récupération des commentaires filtrés
 */

/**
 * @swagger
 * /reviews/{id}:
 *   get:
 *     summary: Récupère un commentaire par ID
 *     tags: [Reviews]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID du commentaire
 *     responses:
 *       200:
 *         description: Le commentaire correspondant à l'ID
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Review'
 *       404:
 *         description: Commentaire non trouvé
 *       500:
 *         description: Erreur lors de la récupération du commentaire
 */

/**
 * @swagger
 * /reviews:
 *   post:
 *     summary: Crée un nouveau commentaire
 *     tags: [Reviews]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - content
 *               - rating
 *               - listing_id
 *             properties:
 *               content:
 *                 type: string
 *               rating:
 *                 type: integer
 *               listing_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Commentaire créé avec succès
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Review'
 *       400:
 *         description: Champs obligatoires manquants
 *       500:
 *         description: Erreur lors de la création du commentaire
 */

/**
 * @swagger
 * /reviews/{id}:
 *   put:
 *     summary: Met à jour un commentaire par ID
 *     tags: [Reviews]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID du commentaire
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               content:
 *                 type: string
 *               rating:
 *                 type: integer
 *               listing_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Commentaire mis à jour avec succès
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Review'
 *       404:
 *         description: Commentaire non trouvé
 *       500:
 *         description: Erreur lors de la mise à jour du commentaire
 */

/**
 * @swagger
 * /reviews/{id}:
 *   delete:
 *     summary: Supprime un commentaire par ID
 *     tags: [Reviews]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID du commentaire
 *     responses:
 *       200:
 *         description: Commentaire supprimé avec succès
 *       404:
 *         description: Commentaire non trouvé
 *       500:
 *         description: Erreur lors de la suppression du commentaire
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Review:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         content:
 *           type: string
 *         rating:
 *           type: integer
 *         listing_id:
 *           type: integer
 *         created_at:
 *           type: string
 *           format: date-time
 *         user:
 *           type: object
 *           properties:
 *             id:
 *               type: integer
 *             name:
 *               type: string
 *             profile_picture:
 *               type: string
 *             created_at:
 *               type: string
 *               format: date-time
 */
// src/routes/commentaireRoutes.ts
import express from 'express';
import { query } from 'express-validator';
import { body, param } from 'express-validator';
import { validate, validateIdParam } from '../middleware/validateEndpoint';
import {
  getFilteredReviews,
  getAllReviews,
  getReviewById,
  createReview,
  updateReview,
  deleteReview,
} from '../controllers/reviewController';

const router = express.Router();
const getFilteredReviewsValidation = [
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
    .isIn(['created_at', 'rating', 'listing_id'])
    .withMessage(
      'Le paramètre "sort" doit être l\'un des suivants : "created_at", "rating", "listing_id"'
    ),
  query('order')
    .optional()
    .isIn(['asc', 'desc'])
    .withMessage('Le paramètre "order" doit être soit "asc" soit "desc"'),
  query('rating')
    .optional()
    .isInt({ min: 1, max: 5 })
    .withMessage('Le paramètre "rating" doit être un entier entre 1 et 5')
    .toInt(),
  query('listing_id')
    .optional()
    .isInt({ gt: 0 })
    .withMessage('Le paramètre "listing_id" doit être un entier positif')
    .toInt(),
];

// Routes publiques
router.get('/', getAllReviews);
router.get(
  '/search',
  validate(getFilteredReviewsValidation),
  getFilteredReviews
);
router.get('/:id', validateIdParam, getReviewById);
router.post(
  '/',
  validate([
    body('content')
      .notEmpty()
      .withMessage('Le contenu est requis')
      .isString()
      .withMessage('Le contenu doit être une chaîne de caractères')
      .trim()
      .escape(),
    body('rating')
      .notEmpty()
      .withMessage('La note est requise')
      .isInt({ min: 1, max: 5 })
      .withMessage('La note doit être un entier entre 1 et 5')
      .toInt(),
    body('listing_id')
      .notEmpty()
      .withMessage("L'ID de l'annonce est requis")
      .isInt({ gt: 0 })
      .withMessage("L'ID de l'annonce doit être un entier positif")
      .toInt(),
  ]),
  createReview
);
router.put(
  '/:id',
  validateIdParam,
  validate([
    body('content')
      .optional()
      .notEmpty()
      .withMessage('Le contenu ne peut pas être vide')
      .isString()
      .withMessage('Le contenu doit être une chaîne de caractères')
      .trim()
      .escape(),
    body('rating')
      .optional()
      .isInt({ min: 1, max: 5 })
      .withMessage('La note doit être un entier entre 1 et 5')
      .toInt(),
    body('listing_id')
      .optional()
      .isInt({ gt: 0 })
      .withMessage("L'ID de l'annonce doit être un entier positif")
      .toInt(),
  ]),
  updateReview
);
router.delete('/:id', validateIdParam, deleteReview);
export default router;
