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
import { body, param, query } from 'express-validator';
import { validate, validateIdParam } from '../middleware/validateEndpoint';

const router = express.Router();

// Route pour obtenir tous les listings
router.get('/', getListings);

// Route pour rechercher des listings avec validation des paramètres de requête si nécessaire
router.get(
  '/search',
  validate([
    query('q')
      .optional()
      .isString()
      .withMessage(
        'Le paramètre de recherche doit être une chaîne de caractères'
      ),
    query('city')
      .optional()
      .isString()
      .withMessage('Le paramètre city doit être une chaîne de caractères'),
    query('priceMin')
      .optional()
      .isFloat({ gt: 0 })
      .withMessage('priceMin doit être un nombre positif')
      .toFloat(),
    query('priceMax')
      .optional()
      .isFloat({ gt: 0 })
      .withMessage('priceMax doit être un nombre positif')
      .toFloat(),
  ]),
  searchListings
);

// Route pour obtenir un listing par ID avec validation
router.get('/:id', validateIdParam, getListingById);
router.post(
  '/',
  uploadListings.array('images', 10),
  setUserFields,
  validate([
    body('title').notEmpty().withMessage('Le titre est obligatoire'),
    body('description')
      .notEmpty()
      .withMessage('La description est obligatoire'),
    body('price')
      .isFloat({ gt: 0 })
      .withMessage('Le prix doit être un nombre positif')
      .toFloat(),
    body('address').notEmpty().withMessage("L'adresse est obligatoire"),
    body('city').notEmpty().withMessage('La ville est obligatoire'),
    body('country').notEmpty().withMessage('Le pays est obligatoire'),
    body('property_type')
      .isIn(['apartment', 'house', 'studio'])
      .withMessage('Type de propriété invalide'),
    body('area')
      .isFloat({ gt: 0 })
      .withMessage('La surface doit être un nombre positif')
      .toFloat(),
    body('capacity')
      .isInt({ gt: 0 })
      .withMessage('La capacité doit être un entier positif')
      .toInt(),
    body('status')
      .isIn(['draft', 'published', 'archived'])
      .withMessage('Statut invalide'),
  ]),
  createListing
);

router.patch(
  '/:id',
  validateIdParam, // Valide le paramètre 'id'
  uploadListings.array('images', 10), // Gère le téléchargement des images
  setUserFields, // Définit les champs utilisateur
  validate([
    body('title')
      .optional()
      .notEmpty()
      .withMessage('Le titre ne peut pas être vide'),
    body('description')
      .optional()
      .notEmpty()
      .withMessage('La description ne peut pas être vide'),
    body('price')
      .optional()
      .isFloat({ gt: 0 })
      .withMessage('Le prix doit être un nombre positif')
      .toFloat(),
    body('address')
      .optional()
      .notEmpty()
      .withMessage("L'adresse ne peut pas être vide"),
    body('city')
      .optional()
      .notEmpty()
      .withMessage('La ville ne peut pas être vide'),
    body('country')
      .optional()
      .notEmpty()
      .withMessage('Le pays ne peut pas être vide'),
    body('property_type')
      .optional()
      .isIn(['apartment', 'house', 'studio'])
      .withMessage('Type de propriété invalide'),
    body('area')
      .optional()
      .isFloat({ gt: 0 })
      .withMessage('La surface doit être un nombre positif')
      .toFloat(),
    body('capacity')
      .optional()
      .isInt({ gt: 0 })
      .withMessage('La capacité doit être un entier positif')
      .toInt(),
    body('status')
      .optional()
      .isIn(['draft', 'published', 'archived'])
      .withMessage('Statut invalide')
      .trim()
      .escape(),
  ]),
  updateListing
);

router.delete('/:id', validateIdParam, deleteListing);

// Route pour obtenir les commentaires d'un listing par ID
router.get('/:id/commentaires', validateIdParam, getReviewsByListingId);

export default router;
