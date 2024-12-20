// src/services/listingService.ts

import { ListingRepository } from '../repositories/listingRepository';
import { BookingRepository } from '../repositories/BookingRepository';
import { listingstatus, propertytype } from '../models/index';
import minioClient from '../config/minio/minioClient';

async function generatePresignedUrl(objectName: string): Promise<string> {
  const bucketName = 'etnair-bucket';
  const expirySeconds = 60 * 60; // URL valide pendant 1 heure

  return await minioClient.presignedGetObject(
    bucketName,
    objectName,
    expirySeconds
  );
}

interface ListingData {
  title: string;
  description: string;
  price: number;
  address: string;
  city: string;
  country: string;
  propertytype: propertytype;
  area: number;
  capacity: number;
  status: listingstatus;
  userId: number;
  createdBy: number;
  images: Array<{
    url: string;
    description?: string;
    order: number;
    originalname: string;
    buffer: Buffer;
  }>;
  availabilities?: Array<{
    startDate: Date;
    endDate: Date;
  }>;
}

export class ListingService {
  private repository: ListingRepository;
  private bookingRepository: BookingRepository;
  constructor(ListingRepository: ListingRepository) {
    this.repository = ListingRepository;
    this.bookingRepository = new BookingRepository();
  }
  async getMyListings(userId: number) {
    const listings = await this.repository.getByUserId(userId);

    // Générer les URLs signées pour les images
    for (const listing of listings) {
      for (const image of listing.images) {
        if (image.url) {
          image.url = await generatePresignedUrl(image.url);
        }
      }
    }

    return listings;
  }

  async createListing(data: ListingData) {
    const uploadedImages: {
      url: string;
      description: string;
      order: number;
    }[] = [];
    const uploadPromises = data.images.map(async (file, index) => {
      const fileName = `${Date.now()}-${file.originalname}`; // Assurez-vous de créer un nom unique pour le fichier
      const fileStream = file.buffer; // En supposant que vous utilisez `multer` avec `memoryStorage` pour récupérer le fichier dans un buffer

      // Upload sur MinIO
      await minioClient.putObject('etnair-bucket', fileName, fileStream);

      // Ajouter l'URL de l'image sur MinIO
      uploadedImages.push({
        url: fileName,
        description: file.description || '',
        order: file.order || index + 1,
      });
    });

    // Attendre que tous les fichiers soient téléchargés
    await Promise.all(uploadPromises);

    // Prépare les données de l'annonce
    const listingData = {
      ...data,
      images: uploadedImages,
      userId: data.createdBy,
      availabilities: data.availabilities?.map((availability) => ({
        startDate: new Date(availability.startDate),
        endDate: new Date(availability.endDate),
      })),
    };
    console.log(listingData);

    const listing = await this.repository.create(listingData);

    for (const image of listing.images) {
      if (image.url) {
        image.url = await generatePresignedUrl(image.url);
      }
    }

    return listing;
  }

  async getAllListing() {
    const listings = await this.repository.getAll();

    // Générer les URLs signées pour chaque annonce
    for (const listing of listings) {
      for (const image of listing.images) {
        if (image.url) {
          image.url = await generatePresignedUrl(image.url);
        }
      }
    }

    return listings;
  }

  async updateListing(id: number, data: ListingData) {
    // Validation des champs optionnels
    const updateData: any = {};

    if (data.availabilities && data.availabilities.length > 0) {
      updateData.availabilities = data.availabilities;
    }
    if (data.images && data.images.length > 0) {
      updateData.images = data.images;
    }

    return await this.repository.update(id, updateData);
  }

  async getListingById(id: number) {
    const listing = await this.repository.getById(id);
    if (!listing) {
      return null;
    }
    // Générer les URLs signées pour les images
    for (const image of listing.images) {
      if (image.url) {
        image.url = await generatePresignedUrl(image.url);
      }
    }

    return listing;
  }

  async deleteListing(id: number) {
    return await this.repository.delete(id);
  }

  async searchWithFilters(
    location: string,
    startDate: string,
    endDate: string,
    page: number,
    limit: number,
    orderBy: string,
    order: 'asc' | 'desc'
  ) {
    const listings = await this.repository.searchWithFilters(
      location,
      startDate,
      endDate,
      page,
      limit,
      orderBy,
      order
    );

    // Générer les URLs signées pour chaque annonce
    for (const listing of listings.data) {
      for (const image of listing.images) {
        if (image.url) {
          image.url = await generatePresignedUrl(image.url);
        }
      }
    }

    return listings;
  }

  async deleteImageFromBien(id: number, imageId: number) {
    return await this.repository.deleteImage(id, imageId);
  }

  async acceptBooking(bookingId: number, userId: number) {
    const booking = JSON.parse(await this.bookingRepository.getById(bookingId));
    if (booking.userId !== userId) {
      throw new Error("Vous n'êtes pas autorisé à accepter cette réservation.");
    }
    return await this.repository.acceptBooking(bookingId);
  }

  async rejectBooking(bookingId: number, userId: number) {
    const booking = JSON.parse(await this.bookingRepository.getById(bookingId));
    if (booking.userId !== userId) {
      throw new Error("Vous n'êtes pas autorisé à rejeter cette réservation.");
    }
    return await this.repository.rejectBooking(bookingId);
  }
  
}

export default new ListingService(new ListingRepository());
