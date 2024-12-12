import express from 'express';
import {
  getListings,
  getListingById,
  createListing,
  updateListing,
  deleteListing,
  searchListings,
  getReviewsByListingId,
} from '../controllers/listingController';
import { uploadListings } from '../middleware/upload';
import { setUserFields } from '../middleware/setUserFields';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Listing
 *   description: API pour la gestion des annonces
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Listing:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         user_id:
 *           type: integer
 *         title:
 *           type: string
 *         description:
 *           type: string
 *         price:
 *           type: number
 *           format: decimal
 *         available_from:
 *           type: string
 *           format: date
 *         available_until:
 *           type: string
 *           format: date
 *         status:
 *           type: string
 *           enum: [draft, published, archived]
 *         created_at:
 *           type: string
 *           format: date-time
 *         created_by:
 *           type: integer
 *         updated_at:
 *           type: string
 *           format: date-time
 *         updated_by:
 *           type: integer
 *         address:
 *           type: string
 *         city:
 *           type: string
 *         country:
 *           type: string
 *         property_type:
 *           type: string
 *           enum: [apartment, house, studio]
 *         area:
 *           type: number
 *           format: decimal
 *         capacity:
 *           type: integer
 *         images:
 *           type: array
 *           items:
 *             type: string
 *         availabilities:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               start_date:
 *                 type: string
 *                 format: date
 *               end_date:
 *                 type: string
 *                 format: date
 */

/**
 * @swagger
 * /listings/:
 *   get:
 *     summary: Obtenir toutes les annonces
 *     tags: [Listing]
 *     responses:
 *       200:
 *         description: Liste de toutes les annonces
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Listing'
 */
router.get('/listings/', getListings);

/**
 * @swagger
 * /listings/search:
 *   get:
 *     summary: Rechercher des annonces
 *     tags: [Listing]
 *     parameters:
 *       - in: query
 *         name: location
 *         schema:
 *           type: string
 *         description: Lieu de recherche des annonces
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Date de début de disponibilité
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Date de fin de disponibilité
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Numéro de page
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Nombre d'annonces par page
 *       - in: query
 *         name: orderBy
 *         schema:
 *           type: string
 *         description: Champ de tri
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *         description: Direction du tri
 *     responses:
 *       200:
 *         description: Liste des annonces correspondant aux critères de recherche
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Listing'
 */
router.get('/listings/search', searchListings);

/**
 * @swagger
 * /listings/{id}:
 *   get:
 *     summary: Obtenir une annonce par ID
 *     tags: [Listing]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID de l'annonce
 *     responses:
 *       200:
 *         description: Données de l'annonce
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Listing'
 *       404:
 *         description: Annonce non trouvée
 */
router.get('/listings/:id', getListingById);

/**
 * @swagger
 * /listings/:
 *   post:
 *     summary: Créer une nouvelle annonce
 *     tags: [Listing]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               address:
 *                 type: string
 *               city:
 *                 type: string
 *               country:
 *                 type: string
 *               property_type:
 *                 type: string
 *               area:
 *                 type: number
 *               capacity:
 *                 type: number
 *               status:
 *                 type: string
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *               availabilities:
 *                 type: string
 *                 description: Chaîne JSON des disponibilités
 *     responses:
 *       201:
 *         description: Annonce créée avec succès
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Listing'
 *       400:
 *         description: Mauvaise requête
 */
router.post(
  '/listings/',
  uploadListings.array('images', 10),
  setUserFields,
  createListing
);

/**
 * @swagger
 * /listings/{id}:
 *   put:
 *     summary: Mettre à jour une annonce
 *     tags: [Listing]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID de l'annonce
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               address:
 *                 type: string
 *               city:
 *                 type: string
 *               country:
 *                 type: string
 *               property_type:
 *                 type: string
 *               area:
 *                 type: number
 *               capacity:
 *                 type: number
 *               status:
 *                 type: string
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *               availabilities:
 *                 type: string
 *                 description: Chaîne JSON des disponibilités
 *     responses:
 *       200:
 *         description: Annonce mise à jour avec succès
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Listing'
 *       400:
 *         description: Mauvaise requête
 *       404:
 *         description: Annonce non trouvée
 */
router.put(
  '/listings/:id',
  uploadListings.array('images', 10),
  setUserFields,
  updateListing
);

/**
 * @swagger
 * /listings/{id}:
 *   delete:
 *     summary: Supprimer une annonce
 *     tags: [Listing]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID de l'annonce
 *     responses:
 *       200:
 *         description: Annonce supprimée avec succès
 *       404:
 *         description: Annonce non trouvée
 */
router.delete('/listings/:id', deleteListing);

/**
 * @swagger
 * /listings/{id}/commentaires:
 *   get:
 *     summary: Obtenir les avis pour une annonce
 *     tags: [Listing]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID de l'annonce
 *       - in: query
 *         name: orderBy
 *         schema:
 *           type: string
 *         description: Champ de tri
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *         description: Direction du tri
 *     responses:
 *       200:
 *         description: Liste des avis
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Review'
 *       404:
 *         description: Annonce non trouvée
 */
router.get('/listings/:id/commentaires', getReviewsByListingId);

module.exports = router;
