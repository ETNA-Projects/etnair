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
import { uploadListings } from '../middleware/upload';
import { setUserFields } from '../middleware/setUserFields';

const router = express.Router();

// Define routes for annonces
router.get('/', getListings); // Route to get all annonces
router.get('/search', searchListings); // Route to search annonces
router.get('/:id', getListingById); // Route to get an annonce by ID
router.post(
  '/',
  uploadListings.array('images', 10),
  setUserFields,
  createListing
);

router.put(
  '/:id',
  uploadListings.array('images', 10),
  setUserFields,
  updateListing
); // Route to update an annonce
router.delete('/:id', deleteListing); // Route to delete an annonce
router.get('/:id/commentaires', getReviewsByListingId);

module.exports = router;
