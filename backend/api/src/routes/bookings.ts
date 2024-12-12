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
import { validate, validateIdParam } from '../middleware/validateEndoint'; // Assurez-vous que le chemin est correct

const router = express.Router();

// Define routes for reservations
router.get('/', getBookings); // Route to get all reservations
router.get('/mesReservations', validate([]), getMyBookings);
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
      .withMessage('SortBy invalide'),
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
router.get('/:id', validateIdParam, getBookingById);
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
router.delete('/:id', validateIdParam, deleteBooking);

export default router;
