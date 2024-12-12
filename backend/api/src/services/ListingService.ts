// src/services/listingService.ts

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
  constructor(ListingRepository: ListingRepository) {
    this.repository = ListingRepository;
  }
  async getMyListings(userId: number) {
    return await this.repository.getByUserId(userId);
  }
  private repository: ListingRepository;

  

  async createListing(data: ListingData) {
    return this.repository.create({
      ...data,
      user_id: data.created_by,
    });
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

  async addImageToListing(id: number, file: Express.Multer.File, userId: number) {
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
