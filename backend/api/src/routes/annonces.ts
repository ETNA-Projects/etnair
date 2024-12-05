import express from 'express';
import {
  getAnnonces,
  getAnnonceById,
  createAnnonce,
  updateAnnonce,
  deleteAnnonce,
  searchAnnonces,
  getCommentairesByAnnonceID,
} from '../controllers/annonceController';

const router = express.Router();

// Define routes for annonces
router.get('/', getAnnonces); // Route to get all annonces
router.get('/search', searchAnnonces); // Route to search annonces
router.get('/:id', getAnnonceById); // Route to get an annonce by ID
router.post('/', createAnnonce); // Route to create a new annonce
router.put('/:id', updateAnnonce); // Route to update an annonce
router.delete('/:id', deleteAnnonce); // Route to delete an annonce
router.get('/:id/commentaires', getCommentairesByAnnonceID);

module.exports = router;
