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

const router = express.Router();

// Define routes for annonces
router.get('/', getListings); // Route to get all annonces
router.get('/search', searchListings); // Route to search annonces
router.get('/:id', getListingById); // Route to get an annonce by ID
router.post('/', createListing); // Route to create a new annonce
router.put('/:id', updateListing); // Route to update an annonce
router.delete('/:id', deleteListing); // Route to delete an annonce
router.get('/:id/commentaires', getReviewsByListingId);

module.exports = router;
