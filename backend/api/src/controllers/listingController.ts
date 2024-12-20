import { Request, Response } from 'express';
import CommentaireRepository from '../repositories/reviewRepository';
import { listingstatus, propertytype } from '../models/index';
import reviewRepository from '../repositories/reviewRepository';
import { ListingService } from '../services/ListingService';
import { ListingRepository } from '../repositories/listingRepository';

const listingService = new ListingService(new ListingRepository());

const getListings = async (req: Request, res: Response): Promise<void> => {
  try {
    const listings = await listingService.getAllListing();
    res.status(200).json(listings);
  } catch (error: any) {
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
    res.status(200).json(listing);
  } catch (error: any) {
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
    res.status(200).json(listings);
  } catch (error: any) {
    res.status(500).json({ error: 'Erreur de récupération des annonces' });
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
      originalname: file.originalname,
      buffer: file.buffer,
      description: '',
      order: index + 1,
    }));
    let availabilities = [];
    try {
      availabilities = req.body.availabilities
        ? JSON.parse(req.body.availabilities)
        : [];
    } catch (error: any) {}
    // Préparation des données
    const listingData = {
      ...req.body,
      images,
      availabilities,
      createdBy: user.id,
    };
    const newListing = await listingService.createListing(listingData);

    res.status(201).json(newListing);
  } catch (error: any) {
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
      originalname: file.originalname,
      buffer: file.buffer,
      description: '',
      order: index + 1,
    }));
    var availabilities = [];
    try {
      availabilities = req.body.availabilities
        ? JSON.parse(req.body.availabilities)
        : [];
    } catch (error: any) {}
    // Préparation des données pour la mise à jour
    const listingData = {
      ...req.body,
      images, // Nouveaux fichiers d'images
      availabilities, // Nouvelles disponibilités
    };

    const listing = await listingService.getListingById(parseInt(id, 10));
    if (!listing) {
      res.status(404).json({ error: 'Annonce non trouvée' });
      return;
    }

    const updatedListing = await listingService.updateListing(
      parseInt(id, 10),
      listingData
    );

    res.status(200).json(updatedListing);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};
const deleteListing = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;

  try {
    await listingService.deleteListing(parseInt(id, 10));
    res.status(200).json({ message: 'Annonce supprimée avec succès' });
  } catch (error: any) {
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
    limit = '20',
    orderBy = 'createdAt',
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
    res.status(200).json(listings);
  } catch (error: any) {
    res.status(500).json({
      error: 'Erreur lors de la recherche des annonces avec filtres' + error,
    });
  }
};

const getReviewsByListingId = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { id } = req.params;
  const { orderBy = 'createdAt', order = 'desc' } = req.query; // Par défaut, trier par date de création en ordre décroissant
  try {
    const commentaires = await reviewRepository.getByListingId(
      parseInt(id, 10),
      orderBy as string,
      order === 'asc' || order === 'desc' ? (order as 'asc' | 'desc') : 'desc'
    );
    res.json(commentaires);
  } catch (error: any) {
    res.status(500).json({ error: 'Erreur de récupération des commentaires' });
  }
  
};
const acceptBooking = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const user = (req as any).user;
  try {
    await listingService.acceptBooking(parseInt(id, 10), user.id);
    res.status(200).json({ message: 'Réservation acceptée avec succès' });
  } catch (error: any) {
    res.status(500).json({ error: 'Erreur lors de l\'acceptation de la réservation' });
  }
};

const rejectBooking = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const user = (req as any).user;
  try {
    await listingService.rejectBooking(parseInt(id, 10), user.id);
    res.status(200).json({ message: 'Réservation rejetée avec succès' });
  } catch (error: any) {
    res.status(500).json({ error: 'Erreur lors du rejet de la réservation' });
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
  acceptBooking,
  rejectBooking,
};
