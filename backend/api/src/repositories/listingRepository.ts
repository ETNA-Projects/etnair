import { PrismaClient, listing_status, property_type } from '../models/index'; // Assurez-vous que l'import est correct

const prisma = new PrismaClient();

class ListingRepository {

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
    description: string;
    price: number;
    address: string;
    city: string;
    country: string;
    property_type: property_type;
    area: number;
    capacity: number;
    available_from: Date;
    available_until: Date;
    status: listing_status// Utilisez l'enum ici
    created_by: number;
    images: Array<{
      url: string;
      description?: string;
      order?: number;
    }>;
  }) {
    return prisma.listings.create({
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
        status: data.status, // Assignment correct de l'enum
        created_by: data.created_by,
        Availability: {
          create: {
            start_date: data.available_from,
            end_date: data.available_until
          },
        },
        ListingImages: {
          create: data.images.map(image => ({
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

  async update(
    id: number,
    data: {
      title?: string;
      description?: string;
      price?: number;
      address?: string;
      city?: string;
      country?: string;
      property_type?: property_type;
      area?: number;
      capacity?: number;
      status?: listing_status; // Utilisez l'enum ici
      updated_by: number;
      available_from?: Date;
      available_until?: Date;
      images?: Array<{
        id?: number;
        url: string;
        description?: string;
        order?: number;
      }>;
    }
  ) {
    return prisma.listings.update({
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
        status: data.status, // Assignment correct de l'enum
        updated_by: data.updated_by,
        ListingImages: data.images ? {
          upsert: data.images.map(image => ({
            where: { id: image.id || 0 },
            update: {
              url: image.url,
              description: image.description,
              order: image.order,
            },
            create: {
              url: image.url,
              description: image.description,
              order: image.order,
            },
          })),
        } : undefined,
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
}

export default new ListingRepository();