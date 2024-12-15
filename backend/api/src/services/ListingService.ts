// src/services/listingService.ts

import { ListingRepository } from '../repositories/listingRepository';
import { listing_status, property_type } from '../models/index';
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
  property_type: property_type;
  area: number;
  capacity: number;
  status: listing_status;
  user_id: number;
  created_by: number;
  images: Array<{
    url: string;
    description?: string;
    order: number;
    originalname: string;
    buffer: Buffer;
  }>;
  availabilities?: Array<{
    start_date: Date;
    end_date: Date;
  }>;
}

export class ListingService {
  constructor(ListingRepository: ListingRepository) {
    this.repository = ListingRepository;
  }
  async getMyListings(userId: number) {
    return await this.repository.getByUserId(userId);
  }
  private repository: ListingRepository;

  async createListing(data: ListingData) {
    const uploadedImages = [];
    for (const file of data.images) {
      const fileName = `${Date.now()}-${file.originalname}`; // Assurez-vous de créer un nom unique pour le fichier
      const fileStream = file.buffer; // En supposant que vous utilisez `multer` avec `memoryStorage` pour récupérer le fichier dans un buffer

      // Upload sur MinIO
      await minioClient.putObject('etnair-bucket', fileName, fileStream);

      // Ajouter l'URL de l'image sur MinIO
      const imageUrl = `http://minio.etnair.website/etnair-bucket/${fileName}`;
      uploadedImages.push({
        url: fileName,
        description: file.description || '',
        order: file.order || 1,
      });
    }

    // Prépare les données de l'annonce
    const listingData = {
      ...data,
      images: uploadedImages, // Remplace data.images par uploadedImages
      user_id: data.created_by,
    };

    const listing = await this.repository.create(listingData);

    for (const image of listing.ListingImages) {
      if (image.url) {
        image.url = await generatePresignedUrl(image.url);
      }
    }

    return listing;
  }
  async getAllListing() {
    return await this.repository.getAll();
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
    return await this.repository.getById(id);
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
    return await this.repository.searchWithFilters(
      location,
      startDate,
      endDate,
      page,
      limit,
      orderBy,
      order
    );
  }

  async addImageToListing(
    id: number,
    file: Express.Multer.File,
    userId: number
  ) {
    const image = {
      url: `/uploads/listings/${file.filename}`,
      description: '',
      order: 1,
    };
    return await this.repository.addImage(id, image, userId);
  }

  async deleteImageFromBien(id: number, imageId: number) {
    return await this.repository.deleteImage(id, imageId);
  }
}

export default new ListingService(new ListingRepository());
