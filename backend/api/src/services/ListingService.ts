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
  
  private repository: ListingRepository;

  constructor() {
    this.repository = new ListingRepository();
  }

  async createListing(data: ListingData) {
    // Validation des champs requis
    const requiredFields = [
      'title',
      'description',
      'price',
      'address',
      'city',
      'country',
      'property_type',
      'area',
      'capacity',
      'status',
    ];

    const missingFields = requiredFields.filter(
      (field) => !data[field as keyof ListingData]
    );

    if (missingFields.length > 0) {
      throw new Error(
        `Tous les champs sont requis: ${missingFields.join(', ')}`
      );
    }

    // Conversion des valeurs numériques
    const parsedPrice =
      typeof data.price === 'string' ? parseFloat(data.price) : data.price;
    const parsedArea =
      typeof data.area === 'string' ? parseFloat(data.area) : data.area;
    const parsedCapacity =
      typeof data.capacity === 'string'
        ? parseInt(data.capacity, 10)
        : data.capacity;

    if (isNaN(parsedPrice) || isNaN(parsedArea) || isNaN(parsedCapacity)) {
      throw new Error(
        'Les valeurs de prix, surface et capacité doivent être numériques.'
      );
    }

    // Validation des enums
    const enumStatus =
      listing_status[data.status as keyof typeof listing_status];
    if (!enumStatus) {
      throw new Error('Valeur de statut invalide');
    }

    const enumPropertyType =
      property_type[data.property_type as keyof typeof property_type];
    if (!enumPropertyType) {
      throw new Error('Valeur de type de propriété invalide');
    }

    data.price = parsedPrice;
    data.area = parsedArea;
    data.capacity = parsedCapacity;
    data.status = enumStatus;
    data.property_type = enumPropertyType;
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

    if (data.title !== undefined) updateData.title = data.title;
    if (data.description !== undefined)
      updateData.description = data.description;
    if (data.price !== undefined) updateData.price = data.price;
    if (data.address !== undefined) updateData.address = data.address;
    if (data.city !== undefined) updateData.city = data.city;
    if (data.country !== undefined) updateData.country = data.country;
    if (data.property_type !== undefined) {
      const enumPropertyType =
        property_type[data.property_type as keyof typeof property_type];
      if (!enumPropertyType) {
        throw new Error('Valeur de type de propriété invalide');
      }
      updateData.property_type = enumPropertyType;
    }
    if (data.area !== undefined) updateData.area = data.area;
    if (data.capacity !== undefined) updateData.capacity = data.capacity;
    if (data.status !== undefined) {
      const enumStatus =
        listing_status[data.status as keyof typeof listing_status];
      if (!enumStatus) {
        throw new Error('Valeur de statut invalide');
      }
      updateData.status = enumStatus;
    }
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

export default new ListingService();
