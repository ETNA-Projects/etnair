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
router.get('/filter', getFilteredReviews);
router.get('/:id', getReviewById);

// Routes protégées (nécessitent une authentification)
router.post('/', createReview);
router.put('/:id', updateReview);
router.delete('/:id', deleteReview);

module.exports = router;
