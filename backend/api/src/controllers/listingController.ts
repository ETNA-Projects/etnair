import { Request, Response } from 'express';
import CommentaireRepository from '../repositories/reviewRepository';
import { listing_status, property_type } from '../models/index';
import reviewRepository from '../repositories/reviewRepository';
import { ListingService } from '../services/ListingService';

const listingService = new ListingService();

const getListings = async (req: Request, res: Response): Promise<void> => {
  try {
    const listings = await listingService.getAllListing();
    res.json(listings);
  } catch (error: any) {
    console.error('Erreur de récupération des annonces:', error);
    res.status(500).json({ error: 'Erreur de récupération des annonces' });
  }
};

const getListingById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const listing = await listingService.getListingById(parseInt(id, 10));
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

const getMyListings = async (req: Request, res: Response): Promise<void> => {
  const user = (req as any).user;
  if (!user || !user.id) {
    res.status(401).json({ error: 'Utilisateur non authentifié' });
    return;
  }

  try {
    const listings = await listingService.getMyListings(user.id);
    res.json(listings);
  } catch (error: any) {
    console.error('Erreur de récupération des annonces:', error);
    res.status(500).json({ error: 'Erreur de récupération des annonces' });
  }
}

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
    await listingService.deleteListing(parseInt(id, 10));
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
    location,
    startDate,
    endDate,
    page = '1',
    limit = '10',
    orderBy = 'created_at',
    order = 'desc',
  } = req.query;

  try {
    const listings = await listingService.searchWithFilters(
      location as string,
      startDate as string,
      endDate as string,
      parseInt(page as string, 10),
      parseInt(limit as string, 10),
      orderBy as string,
      order === 'asc' || order === 'desc' ? (order as 'asc' | 'desc') : 'desc'
    );
    res.json(listings);
  } catch (error: any) {
    console.error(
      'Erreur lors de la recherche des annonces avec filtres:',
      error
    );
    res.status(500).json({
      error: 'Erreur lors de la recherche des annonces avec filtres',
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

export {
  getListings,
  getListingById,
  getMyListings,
  createListing,
  updateListing,
  deleteListing,
  searchListings,
  getReviewsByListingId,
};
