import { Request, Response } from 'express';
import CommentaireRepository from '../repositories/reviewRepository';
import { listing_status, property_type } from '../models/index';
import reviewRepository from '../repositories/reviewRepository';
import { ListingRepository } from '../repositories/listingRepository';
import { ListingService } from '../services/ListingService';

const listingRepository = new ListingRepository();
const listingService = new ListingService();

const getListings = async (req: Request, res: Response): Promise<void> => {
  try {
    const listings = await listingRepository.getAll();
    res.json(listings);
  } catch (error: any) {
    console.error('Erreur de récupération des annonces:', error);
    res.status(500).json({ error: 'Erreur de récupération des annonces' });
  }
};

const getListingById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const listing = await listingRepository.getById(parseInt(id, 10));
    if (!listing) {
      res.status(404).json({ error: 'Annonce non trouvée' });
      return;
    }
    res.json(listing);
  } catch (error: any) {
    console.error("Erreur de récupération de l'annonce:", error);
    res.status(500).json({ error: "Erreur de récupération de l'annonce" });
  }
};

const createListing = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = (req as any).user;
    if (!user || !user.id) {
      res.status(401).json({ error: 'Utilisateur non authentifié' });
      return;
    }

    // Récupération des images
    const files = req.files as Express.Multer.File[];
    const images = files.map((file, index) => ({
      url: `/uploads/listings/${file.filename}`,
      description: '',
      order: index + 1,
    }));
    const availabilities = req.body.availabilities
      ? JSON.parse(req.body.availabilities)
      : [];
    // Préparation des données
    const listingData = {
      ...req.body,
      images,
      availabilities,
    };
    const newListing = await listingService.createListing(listingData);

    res.status(201).json(newListing);
  } catch (error: any) {
    console.error("Erreur lors de la création de l'annonce:", error.message);
    res.status(400).json({ error: error.message });
  }
};

const updateListing = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;

  try {
    const user = (req as any).user;
    if (!user || !user.id) {
      res.status(401).json({ error: 'Utilisateur non authentifié' });
      return;
    }

    // Récupération des images
    const files = (req.files as Express.Multer.File[]) || [];
    const images = files.map((file, index) => ({
      url: `/uploads/listings/${file.filename}`,
      description: '',
      order: index + 1,
    }));
    const availabilities = req.body.availabilities
      ? JSON.parse(req.body.availabilities)
      : [];

    // Préparation des données pour la mise à jour
    const listingData = {
      ...req.body,
      images, // Nouveaux fichiers d'images
      availabilities, // Nouvelles disponibilités
    };

    const updatedListing = await listingService.updateListing(
      parseInt(id, 10),
      listingData
    );

    if (!updatedListing) {
      res.status(404).json({ error: 'Annonce non trouvée' });
      return;
    }

    res.json(updatedListing);
  } catch (error: any) {
    console.error("Erreur lors de la mise à jour de l'annonce:", error.message);
    res.status(400).json({ error: error.message });
  }
};
const deleteListing = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;

  try {
    await listingRepository.delete(parseInt(id, 10));
    res.json({ message: 'Annonce supprimée avec succès' });
  } catch (error: any) {
    console.error("Erreur lors de la suppression de l'annonce:", error);
    res
      .status(500)
      .json({ error: "Erreur lors de la suppression de l'annonce" });
  }
};

const searchListings = async (req: Request, res: Response): Promise<void> => {
  const {
    query,
    page = '1',
    limit = '10',
    orderBy = 'created_at',
    order = 'desc',
  } = req.query;

  try {
    const listings = await listingRepository.searchWithPagingAndOrder(
      query as string,
      parseInt(page as string, 10),
      parseInt(limit as string, 10),
      orderBy as string,
      order === 'asc' || order === 'desc' ? (order as 'asc' | 'desc') : 'desc'
    );
    res.json(listings);
  } catch (error: any) {
    console.error(
      'Erreur lors de la recherche des annonces avec pagination et tri:',
      error
    );
    res.status(500).json({
      error: 'Erreur lors de la recherche des annonces avec pagination et tri',
    });
  }
};

const getReviewsByListingId = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { id } = req.params;
  const { orderBy = 'created_at', order = 'desc' } = req.query; // Par défaut, trier par date de création en ordre décroissant
  try {
    const commentaires = await reviewRepository.getByListingId(
      parseInt(id, 10),
      orderBy as string,
      order === 'asc' || order === 'desc' ? (order as 'asc' | 'desc') : 'desc'
    );
    res.json(commentaires);
  } catch (error: any) {
    console.error('Erreur de récupération des commentaires:', error);
    res.status(500).json({ error: 'Erreur de récupération des commentaires' });
  }
};

const addImageToListing = async (
  req: Request,
  res: Response
): Promise<void> => {
  const file = req.file;
  const { id } = req.params;

  console.log('File received:', req.file);
  if (!file) {
    res.status(400).json({ error: 'Image est requise' });
    return;
  }

  try {
    const user = (req as any).user;
    // Enregistrer l'image dans la base de données
    await listingService.addImageToListing(parseInt(id, 10), file, user.id);

    const updatedBien = await listingService.getListingById(parseInt(id, 10));
    res.status(201).json({
      message: 'Image ajoutée avec succès',
      bien: updatedBien,
    });
  } catch (error: any) {
    console.error("Erreur lors de l'ajout de l'image:", error);
    res.status(500).json({ error: "Erreur lors de l'ajout de l'image" });
  }
};

const deleteImageFromListing = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { id, imageId } = req.params;

  try {
    const image = await listingService.getListingById(parseInt(id, 10));
    if (!image) {
      res.status(404).json({ error: 'Image non trouvée' });
      return;
    }

    // Supprimer l'image de la base de données
    await listingService.deleteImageFromBien(
      parseInt(id, 10),
      parseInt(imageId, 10)
    );

    res.json({ message: 'Image supprimée avec succès' });
  } catch (error: any) {
    console.error("Erreur lors de la suppression de l'image:", error);
    res.status(500).json({ error: "Erreur lors de la suppression de l'image" });
  }
};

export {
  getListings,
  getListingById,
  createListing,
  updateListing,
  deleteListing,
  searchListings,
  getReviewsByListingId,
};
