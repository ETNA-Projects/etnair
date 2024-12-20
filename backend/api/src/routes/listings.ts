import express from 'express';
import {
  getListings,
  getListingById,
  getMyListings,
  createListing,
  updateListing,
  deleteListing,
  searchListings,
  getReviewsByListingId,
  acceptBooking,
  rejectBooking,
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
 *           type: object
 *           properties:
 *            url:
 *             type: string
 *            id:
 *             type: integer
 *            description:
 *             type: string
 *            order:
 *             type: integer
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
 *         Bookings:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Booking'
 *         Reviews:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Review'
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

/**
 * @swagger
 * /listings/my-listings:
 *   get:
 *     summary: Obtenir les annonces de l'utilisateur connecté
 *     tags: [Listing]
 *     responses:
 *       200:
 *         description: Liste des annonces de l'utilisateur connecté
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Listing'
 *       401:
 *         description: Utilisateur non authentifié
 */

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

/**
 * @swagger
 * /listings/{id}/accept-booking:
 *   post:
 *     summary: Accepter une réservation
 *     tags: [Listing]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID de l'annonce
 */

/**
 * @swagger
 * /listings/{id}/reject-booking:
 *   post:
 *     summary: Rejeter une réservation
 *     tags: [Listing]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID de l'annonce
 */

router.get('/', getListings);

router.get('/my-listings', getMyListings);
router.get(
  '/search',
  validate([
    query('location')
      .optional({ nullable: true })
      .isString()
      .withMessage('Le paramètre location doit être une chaîne de caractères'),
    query('startDate')
      .optional({ nullable: true, checkFalsy: true })
      .isISO8601()
      .withMessage('Le paramètre startDate doit être une date valide'),
    query('endDate')
      .optional({ nullable: true, checkFalsy: true })
      .isISO8601()
      .withMessage('Le paramètre endDate doit être une date valide'),
    query('page')
      .optional({ nullable: true, checkFalsy: true })
      .isInt({ gt: 0 })
      .withMessage('Le paramètre page doit être un entier positif')
      .toInt(),
    query('limit')
      .optional({ nullable: true, checkFalsy: true })
      .isInt({ gt: 0 })
      .withMessage('Le paramètre limit doit être un entier positif')
      .toInt(),
    query('orderBy')
      .optional({ nullable: true, checkFalsy: true })
      .isString()
      .isIn(['price', 'createdAt', 'title', 'city', 'country'])
      .withMessage(
        'Le paramètre orderBy doit être une chaîne de caractères valide (price, createdAt, title, city, country)'
      ),
    query('order')
      .optional({ nullable: true, checkFalsy: true })
      .isString()
      .isIn(['asc', 'desc'])
      .withMessage('Le paramètre order doit être "asc" ou "desc"'),
  ]),
  searchListings
);
router.get('/:id', validateIdParam, getListingById);

router.post(
  '/',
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
    body('propertytype')
      .isIn(['apartment', 'house', 'studio'])
      .withMessage('Type de propriété invalide (apartment, house, studio)'),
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
      .withMessage('Statut invalide (draft, published, archived)'),
  ]),
  createListing
);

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
      .withMessage('Type de propriété invalide (apartment, house, studio)'),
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
      .withMessage('Statut invalide (draft, published, archived)')
      .trim()
      .escape(),
  ]),
  updateListing
);

router.delete('/:id', validateIdParam, deleteListing);

// Route pour obtenir les commentaires d'un listing par ID
router.get(
  '/:id/commentaires',
  validateIdParam,
  validate([
    query('orderBy')
      .isIn(['created_at', 'updated_at', 'price'])
      .withMessage("L'ordre doit être 'created_at', 'updated_at' ou 'price'")
      .optional()
      .trim()
      .escape(),
    query('order')
      .isIn(['asc', 'desc'])
      .withMessage("L'ordre doit être 'asc' ou 'desc'")
      .optional()
      .trim()
      .escape(),
  ]),
  getReviewsByListingId
);


router.post('/:id/accept-booking', validateIdParam, acceptBooking);
router.post('/:id/reject-booking', validateIdParam, rejectBooking);

export default router;
