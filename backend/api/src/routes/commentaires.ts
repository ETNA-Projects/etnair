// src/routes/commentaireRoutes.ts
import express from 'express';
import {
  getAllCommentaires,
  getCommentaireById,
  createCommentaire,
  updateCommentaire,
  deleteCommentaire,
} from '../controllers/commentaireController';

const router = express.Router();

// Routes publiques
router.get('/', getAllCommentaires);
router.get('/:id', getCommentaireById);

// Routes protégées (nécessitent une authentification)
router.post('/', createCommentaire);
router.put('/:id', updateCommentaire);
router.delete('/:id', deleteCommentaire);

module.exports = router;
