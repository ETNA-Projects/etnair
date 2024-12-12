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
 *           description: The booking ID.
 *         start_date:
 *           type: string
 *           format: date
 *           description: The start date of the booking.
 *         end_date:
 *           type: string
 *           format: date
 *           description: The end date of the booking.
 *         user_id:
 *           type: integer
 *           description: The ID of the user who made the booking.
 *         listing_id:
 *           type: integer
 *           description: The ID of the listing being booked.
 *         status:
 *           type: string
 *           enum: [confirmed, pending, cancelled]
 *           description: The status of the booking.
 *         booking_date:
 *           type: string
 *           format: date-time
 *           description: The date when the booking was made.
 *         created_at:
 *           type: string
 *           format: date-time
 *           description: The date when the booking was created.
 *         created_by:
 *           type: integer
 *           description: The ID of the user who created the booking.
 *         updated_at:
 *           type: string
 *           format: date-time
 *           description: The date when the booking was last updated.
 *         updated_by:
 *           type: integer
 *           description: The ID of the user who last updated the booking.
 */

/**
 * @swagger
 * /bookings:
 *   get:
 *     summary: Retrieve a list of bookings
 *     tags: [Bookings]
 *     responses:
 *       200:
 *         description: A list of bookings.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Booking'
 *       500:
 *         description: Server error.
 */
router.get('/', getBookings);

/**
 * @swagger
 * /bookings/mesReservations:
 *   get:
 *     summary: Retrieve a list of bookings for the authenticated user
 *     tags: [Bookings]
 *     responses:
 *       200:
 *         description: A list of bookings for the authenticated user.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Booking'
 *       400:
 *         description: Missing user ID.
 *       500:
 *         description: Server error.
 */
router.get('/mesReservations', validate([]), getMyBookings);
/**
 * @swagger
 * /bookings/search:
 *   get:
 *     summary: Search for bookings with filters
 *     tags: [Bookings]
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         description: The search query.
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: The page number.
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: The number of results per page.
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *         description: The field to sort by.
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *         description: The sort order.
 *       - in: query
 *         name: filters
 *         schema:
 *           type: string
 *         description: The filters to apply.
 *     responses:
 *       200:
 *         description: A list of bookings matching the search criteria.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Booking'
 *       500:
 *         description: Server error.
 */
// Route pour rechercher des réservations avec validation des paramètres de requête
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
 *     summary: Retrieve a booking by ID
 *     tags: [Bookings]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The booking ID.
 *     responses:
 *       200:
 *         description: The booking details.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Booking'
 *       400:
 *         description: Invalid booking ID.
 *       404:
 *         description: Booking not found.
 *       500:
 *         description: Server error.
 */
router.get('/:id', validateIdParam, getBookingById);

/**
 * @swagger
 * /bookings:
 *   post:
 *     summary: Create a new booking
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
 *                 description: The ID of the listing being booked.
 *               user_id:
 *                 type: integer
 *                 description: The ID of the user making the booking.
 *               start_date:
 *                 type: string
 *                 format: date
 *                 description: The start date of the booking.
 *               end_date:
 *                 type: string
 *                 format: date
 *                 description: The end date of the booking.
 *               statut:
 *                 type: string
 *                 enum: [confirmed, pending, cancelled]
 *                 description: The status of the booking.
 *     responses:
 *       201:
 *         description: The booking was successfully created.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Booking'
 *       400:
 *         description: Missing required fields.
 *       500:
 *         description: Server error.
 */
// Route pour créer une nouvelle réservation avec validations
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
 *     summary: Update a booking by ID
 *     tags: [Bookings]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The booking ID.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               listing_id:
 *                 type: integer
 *                 description: The ID of the listing being booked.
 *               user_id:
 *                 type: integer
 *                 description: The ID of the user making the booking.
 *               start_date:
 *                 type: string
 *                 format: date
 *                 description: The start date of the booking.
 *               end_date:
 *                 type: string
 *                 format: date
 *                 description: The end date of the booking.
 *               statut:
 *                 type: string
 *                 enum: [confirmed, pending, cancelled]
 *                 description: The status of the booking.
 *     responses:
 *       200:
 *         description: The booking was successfully updated.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Booking'
 *       400:
 *         description: Invalid booking ID or missing update data.
 *       500:
 *         description: Server error.
 */

// Route pour mettre à jour une réservation par ID avec validations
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
 *     summary: Delete a booking by ID
 *     tags: [Bookings]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The booking ID.
 *     responses:
 *       204:
 *         description: The booking was successfully deleted.
 *       400:
 *         description: Invalid booking ID.
 *       500:
 *         description: Server error.
 */

router.delete('/:id', validateIdParam, deleteBooking);

module.exports = router;