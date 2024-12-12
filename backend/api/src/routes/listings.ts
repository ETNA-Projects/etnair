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
import { body, param, query } from 'express-validator';
import { validate, validateIdParam } from '../middleware/validateEndpoint';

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
// Route pour rechercher des listings avec validation des paramètres de requête si nécessaire
router.get(
  '/search',
  validate([
    query('q')
      .optional()
      .isString()
      .withMessage(
        'Le paramètre de recherche doit être une chaîne de caractères'
      ),
    query('city')
      .optional()
      .isString()
      .withMessage('Le paramètre city doit être une chaîne de caractères'),
    query('priceMin')
      .optional()
      .isFloat({ gt: 0 })
      .withMessage('priceMin doit être un nombre positif')
      .toFloat(),
    query('priceMax')
      .optional()
      .isFloat({ gt: 0 })
      .withMessage('priceMax doit être un nombre positif')
      .toFloat(),
  ]),
  searchListings
);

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
// Route pour obtenir un listing par ID avec validation
router.get('/:id', validateIdParam, getListingById);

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
  validate([
    body('title').notEmpty().withMessage('Le titre est obligatoire'),
    body('description')
      .notEmpty()
      .withMessage('La description est obligatoire'),
    body('price')
      .isFloat({ gt: 0 })
      .withMessage('Le prix doit être un nombre positif')
      .toFloat(),
    body('address').notEmpty().withMessage("L'adresse est obligatoire"),
    body('city').notEmpty().withMessage('La ville est obligatoire'),
    body('country').notEmpty().withMessage('Le pays est obligatoire'),
    body('property_type')
      .isIn(['apartment', 'house', 'studio'])
      .withMessage('Type de propriété invalide'),
    body('area')
      .isFloat({ gt: 0 })
      .withMessage('La surface doit être un nombre positif')
      .toFloat(),
    body('capacity')
      .isInt({ gt: 0 })
      .withMessage('La capacité doit être un entier positif')
      .toInt(),
    body('status')
      .isIn(['draft', 'published', 'archived'])
      .withMessage('Statut invalide'),
  ]),
  createListing
);

/**
 * @swagger
 * /listings/{id}:
 *   patch:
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

router.patch(
  '/:id',
  validateIdParam, // Valide le paramètre 'id'
  uploadListings.array('images', 10), // Gère le téléchargement des images
  setUserFields, // Définit les champs utilisateur
  validate([
    body('title')
      .optional()
      .notEmpty()
      .withMessage('Le titre ne peut pas être vide'),
    body('description')
      .optional()
      .notEmpty()
      .withMessage('La description ne peut pas être vide'),
    body('price')
      .optional()
      .isFloat({ gt: 0 })
      .withMessage('Le prix doit être un nombre positif')
      .toFloat(),
    body('address')
      .optional()
      .notEmpty()
      .withMessage("L'adresse ne peut pas être vide"),
    body('city')
      .optional()
      .notEmpty()
      .withMessage('La ville ne peut pas être vide'),
    body('country')
      .optional()
      .notEmpty()
      .withMessage('Le pays ne peut pas être vide'),
    body('property_type')
      .optional()
      .isIn(['apartment', 'house', 'studio'])
      .withMessage('Type de propriété invalide'),
    body('area')
      .optional()
      .isFloat({ gt: 0 })
      .withMessage('La surface doit être un nombre positif')
      .toFloat(),
    body('capacity')
      .optional()
      .isInt({ gt: 0 })
      .withMessage('La capacité doit être un entier positif')
      .toInt(),
    body('status')
      .optional()
      .isIn(['draft', 'published', 'archived'])
      .withMessage('Statut invalide')
      .trim()
      .escape(),
  ]),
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
router.delete('/:id', validateIdParam, deleteListing);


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
// Route pour obtenir les commentaires d'un listing par ID
router.get('/:id/commentaires', validateIdParam, getReviewsByListingId);




export default router;
