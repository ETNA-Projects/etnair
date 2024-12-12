// src/services/listingService.ts

import { MulterFile } from '../types/multer'; // Définissez un type si nécessaire
import { ListingRepository } from '../repositories/listingRepository';
import { listing_status, property_type } from '../models/index';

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
  }>;
  availabilities?: Array<{
    start_date: Date;
    end_date: Date;
  }>;
}

export class ListingService {
  private repository: ListingRepository;

  constructor() {
    this.repository = new ListingRepository();
  }

  async createListing(data: ListingData) {
    return this.repository.create({
      ...data,
      user_id: data.created_by,
    });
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
}

export default new ListingService();
