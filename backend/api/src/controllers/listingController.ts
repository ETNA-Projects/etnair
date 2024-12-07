import { Request, Response } from 'express';
import CommentaireRepository from '../repositories/reviewRepository';
import { listing_status, property_type } from '../models/index';
import reviewRepository from '../repositories/reviewRepository';
import { ListingRepository } from '../repositories/listingRepository';
import { ListingService } from '../services/listingService';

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
  const {
    title,
    description,
    price,
    address,
    city,
    country,
    property_type,
    area,
    capacity,
    available_from,
    available_until,
    status,
    images,
  } = req.body;

  const missingFields: string[] = [];
  if (!title) missingFields.push('title');
  if (!description) missingFields.push('description');
  if (price === undefined) missingFields.push('price');
  if (!address) missingFields.push('address');
  if (!city) missingFields.push('city');
  if (!country) missingFields.push('country');
  if (!property_type) missingFields.push('property_type');
  if (area === undefined) missingFields.push('area');
  if (capacity === undefined) missingFields.push('capacity');
  if (!available_from) missingFields.push('available_from');
  if (!available_until) missingFields.push('available_until');
  if (!status) missingFields.push('status');
  if (!images || !Array.isArray(images)) missingFields.push('images');

  if (missingFields.length > 0) {
    res.status(400).json({ error: 'Tous les champs sont requis', missingFields });
    return;
  }

  try {
    const user_creation = 1; // Adapter selon l'implémentation de l'auth

    const enumStatus = listing_status[status as keyof typeof listing_status];
    if (!enumStatus) {
      res.status(400).json({ error: 'Valeur de statut invalide' });
      return;
    }

    const newListing = await listingRepository.create({
      title,
      description,
      price,
      address,
      city,
      country,
      property_type,
      area,
      capacity,
      available_from: new Date(available_from),
      available_until: new Date(available_until),
      status: enumStatus,
      created_by: user_creation,
      images: images.map((img: any) => ({
        url: img.url,
        description: img.description,
        order: img.order,
      })),
    });

    res.status(201).json(newListing);
  } catch (error: any) {
    console.error("Erreur lors de la création de l'annonce:", error);
    res.status(500).json({ error: "Erreur lors de la création de l'annonce" });
  }
};

const updateListing = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const {
    title,
    description,
    price,
    address,
    city,
    country,
    property_type,
    area,
    capacity,
    availabilities,
    status,
    images,
  } = req.body;

  try {
    const user_modification = 1; // Adapter selon l'implémentation de l'auth

    const updateData: any = {
      updated_by: user_modification,
    };

    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (price !== undefined) updateData.price = price;
    if (address !== undefined) updateData.address = address;
    if (city !== undefined) updateData.city = city;
    if (country !== undefined) updateData.country = country;
    if (property_type !== undefined) updateData.property_type = property_type;
    if (area !== undefined) updateData.area = area;
    if (capacity !== undefined) updateData.capacity = capacity;
    if (status !== undefined) {
      const enumStatus = listing_status[status as keyof typeof listing_status];
      if (!enumStatus) {
        res.status(400).json({ error: 'Valeur de statut invalide' });
        return;
      }
      updateData.status = enumStatus;
    }
    if (availabilities && Array.isArray(availabilities)) {
      updateData.availabilities = availabilities.map((availability: any) => ({
        id: availability.id,
        start_date: new Date(availability.start_date),
        end_date: new Date(availability.end_date),
      }));
    }
    
    if (images && Array.isArray(images)) {
      updateData.images = images.map((img: any) => ({
        where: { id: img.id || -1 },
        update: img.id
          ? { url: img.url, description: img.description, order: img.order }
          : {},
        create: img.id
          ? undefined
          : { url: img.url, description: img.description, order: img.order }, // Créez une nouvelle image si aucun ID n'est fourni
      }));
    }
    

    const updatedListing = await listingRepository.update(parseInt(id, 10), updateData);

    if (!updatedListing) {
      res.status(404).json({ error: 'Annonce non trouvée' });
      return;
    }

    res.json(updatedListing);
  } catch (error: any) {
    console.error("Erreur lors de la mise à jour de l'annonce:", error);
    res.status(500).json({ error: "Erreur lors de la mise à jour de l'annonce" });
  }
};

const deleteListing = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;

  try {
    await listingRepository.delete(parseInt(id, 10));
    res.json({ message: 'Annonce supprimée avec succès' });
  } catch (error: any) {
    console.error("Erreur lors de la suppression de l'annonce:", error);
    res.status(500).json({ error: "Erreur lors de la suppression de l'annonce" });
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
      error:
        'Erreur lors de la recherche des annonces avec pagination et tri',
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


const addImageToListing = async (req: Request, res: Response): Promise<void> => {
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
    await listingService.addImageToListing(parseInt(id, 10), file,user.id);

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
    await listingService.deleteImageFromBien(parseInt(id, 10), parseInt(imageId, 10));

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