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
