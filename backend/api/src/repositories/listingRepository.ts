import { PrismaClient, listing_status, property_type } from '../models/index';

const prisma = new PrismaClient();

interface ListingUpdateData {
  title?: string;
  description?: string;
  price?: number;
  address?: string;
  city?: string;
  country?: string;
  property_type?: property_type;
  area?: number;
  capacity?: number;
  status?: listing_status;
  updated_by?: number;
  images?: Array<{
    url: string;
    description?: string;
    order?: number;
  }>;
  availabilities?: Array<{
    start_date: Date;
    end_date: Date;
  }>;
}

export class ListingRepository {
  async getAll() {
    return prisma.listings.findMany({
      select: {
        id: true,
        title: true,
        description: true,
        price: true,
        address: true,
        city: true,
        country: true,
        property_type: true,
        area: true,
        capacity: true,
        status: true,
        created_at: true,
        created_by: true,
        updated_at: true,
        updated_by: true,
        Availability: {
          select: {
            id: true,
            start_date: true,
            end_date: true,
          },
        },
        ListingImages: {
          select: {
            id: true,
            url: true,
            description: true,
            order: true,
            added_at: true,
          },
        },
        Bookings: true,
        Reviews: true,
      },
    });
  }

  async getById(id: number) {
    return prisma.listings.findUnique({
      where: { id },
      select: {
        id: true,
        title: true,
        description: true,
        price: true,
        address: true,
        city: true,
        country: true,
        property_type: true,
        area: true,
        capacity: true,
        status: true,
        created_at: true,
        created_by: true,
        updated_at: true,
        updated_by: true,
        Availability: {
          select: {
            id: true,
            start_date: true,
            end_date: true,
          },
        },
        ListingImages: {
          select: {
            id: true,
            url: true,
            description: true,
            order: true,
            added_at: true,
          },
        },
        Bookings: true,
        Reviews: true,
      },
    });
  }

  async create(data: {
    title: string;
    user_id: number;
    description: string;
    price: number;
    address: string;
    city: string;
    country: string;
    property_type: property_type;
    area: number;
    capacity: number;
    status: listing_status;
    created_by: number;
    images: Array<{
      url: string;
      description?: string;
      order?: number;
    }>;
    availabilities?: Array<{
      start_date: Date;
      end_date: Date;
    }>;
  }) {
    return prisma.listings.create({
      data: {
        title: data.title,
        user_id: data.user_id,
        description: data.description,
        price: data.price,
        address: data.address,
        city: data.city,
        country: data.country,
        property_type: data.property_type,
        area: data.area,
        capacity: data.capacity,
        status: data.status,
        created_by: data.created_by,
        Availability: {
          create: data.availabilities?.map((availability) => ({
            start_date: availability.start_date,
            end_date: availability.end_date,
          })),
        },
        ListingImages: {
          create: data.images.map((image) => ({
            url: image.url,
            description: image.description,
            order: image.order,
          })),
        },
      },
      select: {
        id: true,
        title: true,
        description: true,
        price: true,
        address: true,
        city: true,
        country: true,
        property_type: true,
        area: true,
        capacity: true,
        status: true,
        created_at: true,
        created_by: true,
        updated_at: true,
        updated_by: true,
        Availability: {
          select: {
            id: true,
            start_date: true,
            end_date: true,
          },
        },
        ListingImages: {
          select: {
            id: true,
            url: true,
            description: true,
            order: true,
            added_at: true,
          },
        },
      },
    });
  }

  async update(id: number, data: ListingUpdateData) {
    console.log('Update Data received in repository:', data);

    return await prisma.$transaction(async (prisma) => {
      // Supprimer les images existantes si images sont fournies
      if (data.images) {
        console.log(`Deleting existing images for listing ID: ${id}`);
        await prisma.listingImages.deleteMany({
          where: { listing_id: id },
        });
      }

      // Supprimer les disponibilités existantes si availability est fourni
      if (data.availabilities) {
        console.log(`Deleting existing availability for listing ID: ${id}`);
        await prisma.availability.deleteMany({
          where: { listing_id: id },
        });
      }

      // Mettre à jour les détails de l'annonce
      const updatedListing = await prisma.listings.update({
        where: { id },
        data: {
          title: data.title,
          description: data.description,
          price: data.price,
          address: data.address,
          city: data.city,
          country: data.country,
          property_type: data.property_type,
          area: data.area,
          capacity: data.capacity,
          status: data.status,
          updated_by: data.updated_by,
          // Gestion des images
          ...(data.images &&
            data.images.length > 0 && {
              ListingImages: {
                create: data.images.map((image) => ({
                  url: image.url,
                  description: image.description || '',
                  order: image.order || 1,
                })),
              },
            }),
          // Gestion des disponibilités
          ...(data.availabilities &&
            data.availabilities.length > 0 && {
              Availability: {
                create: data.availabilities.map((availability) => ({
                  start_date: availability.start_date,
                  end_date: availability.end_date,
                })),
              },
            }),
        },
        include: {
          Availability: true,
          ListingImages: true,
        },
      });

      console.log('Listing successfully updated:', updatedListing);
      return updatedListing;
    });
  }

  async delete(id: number) {
    return prisma.listings.delete({
      where: { id },
    });
  }

  async search(query: string) {
    return prisma.listings.findMany({
      where: {
        OR: [
          { title: { contains: query, mode: 'insensitive' } },
          { description: { contains: query, mode: 'insensitive' } },
        ],
      },
      select: {
        id: true,
        title: true,
        description: true,
        price: true,
        address: true,
        city: true,
        country: true,
        property_type: true,
        area: true,
        capacity: true,
        status: true,
        created_at: true,
        created_by: true,
        updated_at: true,
        updated_by: true,
        Availability: {
          select: {
            id: true,
            start_date: true,
            end_date: true,
          },
        },
        ListingImages: {
          select: {
            id: true,
            url: true,
            description: true,
            order: true,
            added_at: true,
          },
        },
        Bookings: true,
        Reviews: true,
      },
    });
  }

  async searchWithPagingAndOrder(
    query: string,
    page: number,
    limit: number,
    orderBy: string,
    order: 'asc' | 'desc'
  ) {
    return prisma.listings.findMany({
      where: {
        OR: [
          { title: { contains: query, mode: 'insensitive' } },
          { description: { contains: query, mode: 'insensitive' } },
        ],
      },
      select: {
        id: true,
        title: true,
        description: true,
        price: true,
        address: true,
        city: true,
        country: true,
        property_type: true,
        area: true,
        capacity: true,
        status: true,
        created_at: true,
        created_by: true,
        updated_at: true,
        updated_by: true,
        Availability: {
          select: {
            id: true,
            start_date: true,
            end_date: true,
          },
        },
        ListingImages: {
          select: {
            id: true,
            url: true,
            description: true,
            order: true,
            added_at: true,
          },
        },
        Bookings: true,
        Reviews: true,
      },
      orderBy: {
        [orderBy]: order,
      },
      skip: (page - 1) * limit,
      take: limit,
    });
  }

  async addImage(listing_id: number, imagePath: string, created_by: number) {
    return prisma.listingImages.create({
      data: {
        listing_id,
        url: imagePath,
        created_at: new Date(),
        created_by: created_by,
      },
    });
  }

  async deleteImage(listing_id: number, imageId: number) {
    return prisma.listingImages.deleteMany({
      where: {
        id: imageId,
        listing_id,
      },
    });
  }

  async getPathImage(listing_id: number, imageId: number) {
    return prisma.listingImages.findUnique({
      where: {
        id: imageId,
        listing_id,
      },
    });
  }
}
