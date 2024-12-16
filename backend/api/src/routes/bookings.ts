import express from 'express';
import {
  getBookings,
  getBookingById,
  createBooking,
  updateBooking,
  deleteBooking,
  searchBookings,
  getMyBookings,
} from '../controllers/bookingController';
import { body, param, query } from 'express-validator';
import { validate, validateIdParam } from '../middleware/validateEndpoint'; // Assurez-vous que le chemin est correct

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Booking:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           description: L'ID de la réservation.
 *         start_date:
 *           type: string
 *           format: date
 *           description: La date de début de la réservation.
 *         end_date:
 *           type: string
 *           format: date
 *           description: La date de fin de la réservation.
 *         user_id:
 *           type: integer
 *           description: L'ID de l'utilisateur qui a fait la réservation.
 *         listing_id:
 *           type: integer
 *           description: L'ID de l'annonce réservée.
 *         status:
 *           type: string
 *           enum: [confirmed, pending, cancelled]
 *           description: Le statut de la réservation.
 *         booking_date:
 *           type: string
 *           format: date-time
 *           description: La date à laquelle la réservation a été faite.
 *         created_at:
 *           type: string
 *           format: date-time
 *           description: La date de création de la réservation.
 *         created_by:
 *           type: integer
 *           description: L'ID de l'utilisateur qui a créé la réservation.
 *         updated_at:
 *           type: string
 *           format: date-time
 *           description: La date de la dernière mise à jour de la réservation.
 *         updated_by:
 *           type: integer
 *           description: L'ID de l'utilisateur qui a fait la dernière mise à jour de la réservation.
 */

/**
 * @swagger
 * /bookings:
 *   get:
 *     summary: Récupérer une liste de réservations
 *     tags: [Bookings]
 *     responses:
 *       200:
 *         description: Une liste de réservations.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Booking'
 *       500:
 *         description: Erreur serveur.
 */
router.get('/', getBookings);

/**
 * @swagger
 * /bookings/mesReservations:
 *   get:
 *     summary: Récupérer une liste de réservations pour l'utilisateur authentifié
 *     tags: [Bookings]
 *     responses:
 *       200:
 *         description: Une liste de réservations pour l'utilisateur authentifié.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Booking'
 *       400:
 *         description: ID utilisateur manquant.
 *       500:
 *         description: Erreur serveur.
 */
router.get('/mesReservations', validate([]), getMyBookings);

/**
 * @swagger
 * /bookings/search:
 *   get:
 *     summary: Rechercher des réservations avec des filtres
 *     tags: [Bookings]
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         description: La requête de recherche.
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Le numéro de page.
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Le nombre de résultats par page.
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *         description: Le champ par lequel trier.
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *         description: L'ordre de tri.
 *       - in: query
 *         name: filters
 *         schema:
 *           type: string
 *         description: Les filtres à appliquer.
 *     responses:
 *       200:
 *         description: Une liste de réservations correspondant aux critères de recherche.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Booking'
 *       500:
 *         description: Erreur serveur.
 */
router.get(
  '/search',
  validate([
    query('query')
    .optional()
    .isString()
    .withMessage(
      'Le paramètre de recherche doit être une chaîne de caractères'
    )
    .trim()
    .escape(),
    query('page')
    .optional()
    .isInt({ gt: 0 })
    .withMessage('Le numéro de page doit être un entier positif')
    .toInt(),
    query('limit')
    .optional()
    .isInt({ gt: 0 })
    .withMessage('La limite doit être un entier positif')
    .toInt(),
    query('sortBy')
    .optional()
    .isIn(['start_date', 'end_date', 'statut'])
    .withMessage('SortBy invalide (doit être start_date, end_date ou statut)'),
    query('order')
    .optional()
    .isIn(['asc', 'desc'])
    .withMessage('L\'ordre doit être "asc" ou "desc"'),
    query('filters')
    .optional()
    .isString()
    .withMessage('Les filtres doivent être une chaîne de caractères'),
  ]),
  searchBookings
  );

/**
 * @swagger
 * /bookings/{id}:
 *   get:
 *     summary: Récupérer une réservation par ID
 *     tags: [Bookings]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: L'ID de la réservation.
 *     responses:
 *       200:
 *         description: Les détails de la réservation.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Booking'
 *       400:
 *         description: ID de réservation invalide.
 *       404:
 *         description: Réservation non trouvée.
 *       500:
 *         description: Erreur serveur.
 */
router.get('/:id', validateIdParam, getBookingById);

/**
 * @swagger
 * /bookings:
 *   post:
 *     summary: Créer une nouvelle réservation
 *     tags: [Bookings]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               annonce_id:
 *                 type: integer
 *                 description: L'ID de l'annonce réservée.
 *               user_id:
 *                 type: integer
 *                 description: L'ID de l'utilisateur faisant la réservation.
 *               start_date:
 *                 type: string
 *                 format: date
 *                 description: La date de début de la réservation.
 *               end_date:
 *                 type: string
 *                 format: date
 *                 description: La date de fin de la réservation.
 *               statut:
 *                 type: string
 *                 enum: [confirmed, pending, cancelled]
 *                 description: Le statut de la réservation.
 *     responses:
 *       201:
 *         description: La réservation a été créée avec succès.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Booking'
 *       400:
 *         description: Champs requis manquants.
 *       500:
 *         description: Erreur serveur.
 */
router.post(
  '/',
  validate([
    body('annonce_id')
    .isInt({ gt: 0 })
    .withMessage('annonce_id doit être un entier positif')
    .toInt(),
    body('user_id')
    .isInt({ gt: 0 })
    .withMessage('user_id doit être un entier positif')
    .toInt(),
    body('start_date')
    .isISO8601()
    .withMessage('start_date doit être une date valide')
    .toDate(),
    body('end_date')
    .isISO8601()
    .withMessage('end_date doit être une date valide')
    .toDate(),
    body('statut')
    .isIn(['confirmed', 'cancelled', 'pending'])
    .withMessage('Statut invalide'),
  ]),
  createBooking
  );

/**
 * @swagger
 * /bookings/{id}:
 *   put:
 *     summary: Mettre à jour une réservation par ID
 *     tags: [Bookings]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: L'ID de la réservation.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               listing_id:
 *                 type: integer
 *                 description: L'ID de l'annonce réservée.
 *               user_id:
 *                 type: integer
 *                 description: L'ID de l'utilisateur faisant la réservation.
 *               start_date:
 *                 type: string
 *                 format: date
 *                 description: La date de début de la réservation.
 *               end_date:
 *                 type: string
 *                 format: date
 *                 description: La date de fin de la réservation.
 *               statut:
 *                 type: string
 *                 enum: [confirmed, pending, cancelled]
 *                 description: Le statut de la réservation.
 *     responses:
 *       200:
 *         description: La réservation a été mise à jour avec succès.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Booking'
 *       400:
 *         description: ID de réservation invalide ou données de mise à jour manquantes.
 *       500:
 *         description: Erreur serveur.
 */
router.put(
  '/:id',
  validateIdParam,
  validate([
    body('annonce_id')
    .optional()
    .isInt({ gt: 0 })
    .withMessage('annonce_id doit être un entier positif')
    .toInt(),
    body('user_id')
    .optional()
    .isInt({ gt: 0 })
    .withMessage('user_id doit être un entier positif')
    .toInt(),
    body('start_date')
    .optional()
    .isISO8601()
    .withMessage('start_date doit être une date valide')
    .toDate(),
    body('end_date')
    .optional()
    .isISO8601()
    .withMessage('end_date doit être une date valide')
    .toDate(),
    body('statut')
    .optional()
    .isIn(['confirmed', 'cancelled', 'pending'])
    .withMessage('Statut invalide'),
  ]),
  updateBooking
  );

/**
 * @swagger
 * /bookings/{id}:
 *   delete:
 *     summary: Supprimer une réservation par ID
 *     tags: [Bookings]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: L'ID de la réservation.
 *     responses:
 *       204:
 *         description: La réservation a été supprimée avec succès.
 *       400:
 *         description: ID de réservation invalide.
 *       500:
 *         description: Erreur serveur.
 */
router.delete('/:id', validateIdParam, deleteBooking);

module.exports = router;
