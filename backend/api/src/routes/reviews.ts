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
import {
  getFilteredReviews,
  getAllReviews,
  getReviewById,
  createReview,
  updateReview,
  deleteReview,
} from '../controllers/reviewController';

const router = express.Router();

// Routes publiques
router.get('/', getAllReviews);
router.get('/search', getFilteredReviews);
router.get('/:id', getReviewById);

// Routes protégées (nécessitent une authentification)
router.post('/', createReview);
router.put('/:id', updateReview);
router.delete('/:id', deleteReview);

module.exports = router;
