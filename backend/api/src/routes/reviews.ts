// src/routes/commentaireRoutes.ts
import express from 'express';
import { body, param } from 'express-validator';
import { validate, validateIdParam } from '../middleware/validateEndoint';
import {
  getAllReviews,
  getReviewById,
  createReview,
  updateReview,
  deleteReview,
} from '../controllers/reviewController';

const router = express.Router();

// Routes publiques
router.get('/', getAllReviews);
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
