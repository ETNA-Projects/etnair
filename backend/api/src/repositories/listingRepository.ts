import { PrismaClient, bookingstatus, listingstatus, propertytype } from '../models/index';

const prisma = new PrismaClient();

export const availabilitySelect = {
  id: true,
  startDate: true,
  endDate: true,
};

export const imageListingSelect = {
  id: true,
  url: true,
  description: true,
  order: true,
};

interface ListingUpdateData {
  title?: string;
  description?: string;
  price?: number;
  address?: string;
  city?: string;
  country?: string;
  propertytype?: propertytype;
  area?: number;
  capacity?: number;
  status?: listingstatus;
  updatedBy?: number;
  images?: Array<{
    url: string;
    description?: string;
    order?: number;
  }>;
  availabilities?: Array<{
    startDate: Date;
    endDate: Date;
  }>;
}

export class ListingRepository {
  async getByUserId(userId: number) {
    return prisma.listings.findMany({
      where: {
        userId: userId,
      },
      select: {
        id: true,
        title: true,
        description: true,
        price: true,
        address: true,
        city: true,
        country: true,
        propertytype: true,
        area: true,
        capacity: true,
        status: true,
        createdAt: true,
        createdBy: true,
        updatedAt: true,
        updatedBy: true,
        availabilities: {
          select: availabilitySelect,
        },
        images: {
          select: imageListingSelect,
        },
        bookings: true,
        reviews: true,
      },
    });
  }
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
        propertytype: true,
        area: true,
        capacity: true,
        status: true,
        createdAt: true,
        createdBy: true,
        updatedAt: true,
        updatedBy: true,
        availabilities: {
          select: availabilitySelect,
        },
        images: {
          select: imageListingSelect,
        },
        bookings: true,
        reviews: true,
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
        propertytype: true,
        area: true,
        capacity: true,
        status: true,
        createdAt: true,
        createdBy: true,
        updatedAt: true,
        updatedBy: true,
        availabilities: {
          select: availabilitySelect,
        },
        images: {
          select: imageListingSelect,
        },
        bookings: true,
        reviews: true,
      },
    });
  }

  async create(data: {
    title: string;
    userId: number;
    description: string;
    price: number;
    address: string;
    city: string;
    country: string;
    propertytype: propertytype;
    area: number;
    capacity: number;
    status: listingstatus;
    createdBy: number;
    images: Array<{
      url: string;
      description?: string;
      order?: number;
    }>;
    availabilities?: Array<{
      startDate: Date;
      endDate: Date;
    }>;
  }) {
    return prisma.listings.create({
      data: {
        title: data.title,
        userId: data.userId,
        description: data.description,
        price: data.price,
        address: data.address,
        city: data.city,
        country: data.country,
        propertytype: data.propertytype,
        area: data.area,
        capacity: data.capacity,
        status: data.status,
        createdBy: data.createdBy,
        availabilities: {
          create: data.availabilities?.map((availability) => ({
            startDate: availability.startDate,
            endDate: availability.endDate,
          })),
        },
        images: {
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
        propertytype: true,
        area: true,
        capacity: true,
        status: true,
        createdAt: true,
        createdBy: true,
        updatedAt: true,
        updatedBy: true,
        availabilities: {
          select: availabilitySelect,
        },
        images: {
          select: imageListingSelect,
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
          where: { listingId: id },
        });
      }

      // Supprimer les disponibilités existantes si availability est fourni
      if (data.availabilities) {
        console.log(`Deleting existing availability for listing ID: ${id}`);
        await prisma.availability.deleteMany({
          where: { listingId: id },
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
          propertytype: data.propertytype,
          area: data.area,
          capacity: data.capacity,
          status: data.status,
          updatedBy: data.updatedBy,
          // Gestion des images
          ...(data.images &&
            data.images.length > 0 && {
              listingImages: {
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
              availability: {
                create: data.availabilities.map((availability) => ({
                  startDate: availability.startDate,
                  endDate: availability.endDate,
                })),
              },
            }),
        },
        select: {
          availabilities: {
            select: availabilitySelect,
          },
          images: {
            select: imageListingSelect,
          },
        },
      });

      console.log('Listing successfully updated:', updatedListing);
      return updatedListing;
    });
  }

  async delete(id: number) {
    await prisma.listingImages.deleteMany({
      where: { listingId: id },
    });
    await prisma.availability.deleteMany({
      where: { listingId: id },
    });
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
        propertytype: true,
        area: true,
        capacity: true,
        status: true,
        createdAt: true,
        createdBy: true,
        updatedAt: true,
        updatedBy: true,
        availabilities: {
          select: availabilitySelect,
        },
        images: {
          select: imageListingSelect,
        },
        bookings: true,
        reviews: true,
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
        propertytype: true,
        area: true,
        capacity: true,
        status: true,
        createdAt: true,
        createdBy: true,
        updatedAt: true,
        updatedBy: true,
        availabilities: {
          select: availabilitySelect,
        },
        images: {
          select: imageListingSelect,
        },
        bookings: true,
        reviews: true,
      },
      orderBy: {
        [orderBy]: order,
      },
      skip: (page - 1) * limit,
      take: limit,
    });
  }

  async addImage(listingId: number, image: any, createdBy: number) {
    return prisma.listingImages.create({
      data: {
        listingId,
        url: image.url,
        createdAt: new Date(),
        createdBy: createdBy,
      },
    });
  }

  async deleteImage(listingId: number, imageId: number) {
    return prisma.listingImages.deleteMany({
      where: {
        id: imageId,
        listingId,
      },
    });
  }

  async getPathImage(listingId: number, imageId: number) {
    return prisma.listingImages.findUnique({
      where: {
        id: imageId,
        listingId,
      },
    });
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
    console.log('Searching listings with filters:', {
      location,
      startDate,
      endDate,
      page,
      limit,
      orderBy,
      order,
    });

    const [listings, totalCount] = await prisma.$transaction([
      prisma.listings.findMany({
        where: {
          AND: [
            {
              OR: [
                { address: { contains: location, mode: 'insensitive' } },
                { city: { contains: location, mode: 'insensitive' } },
                { country: { contains: location, mode: 'insensitive' } },
              ],
            },
            ...(startDate && endDate
              ? [
                  {
                    availabilities: {
                      some: {
                        startDate: { lte: new Date(startDate) },
                        endDate: { gte: new Date(endDate) },
                      },
                    },
                  },
                ]
              : []),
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
          propertytype: true,
          area: true,
          capacity: true,
          status: true,
          createdAt: true,
          createdBy: true,
          updatedAt: true,
          updatedBy: true,
          availabilities: {
            select: availabilitySelect,
          },
          images: {
            select: imageListingSelect,
          },
          bookings: true,
          reviews: true,
        },
        orderBy: {
          [orderBy]: order,
        },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.listings.count({
        where: {
          AND: [
            {
              OR: [
                { address: { contains: location, mode: 'insensitive' } },
                { city: { contains: location, mode: 'insensitive' } },
                { country: { contains: location, mode: 'insensitive' } },
              ],
            },
            ...(startDate && endDate
              ? [
                  {
                    availabilities: {
                      some: {
                        startDate: { lte: new Date(startDate) },
                        endDate: { gte: new Date(endDate) },
                      },
                    },
                  },
                ]
              : []),
          ],
        },
      }),
    ]);

    return {
      data: listings,
      pagination: {
        total: totalCount,
        page,
        limit,
        totalPages: Math.ceil(totalCount / limit),
      },
    };
  }

  async acceptBooking(bookingId: number) {
    return prisma.bookings.update({
      where: { id: bookingId },
      data: { status: bookingstatus.confirmed },
    });
  }

  async rejectBooking(bookingId: number) {
    return prisma.bookings.update({
      where: { id: bookingId },
      data: { status: bookingstatus.cancelled },
    });
  }

  
}
