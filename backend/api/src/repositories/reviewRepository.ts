import { PrismaClient } from '../models/index';
const prisma = new PrismaClient();

export class ReviewRepository {

  async getFiltered({ page, limit, sort, order, filters }: { page: number; limit: number; sort: string; order: string; filters: any; }) {
    const skip = (page - 1) * limit;
    const orderBy = { [sort]: order };

    console.log('filters', filters);
    const reviews = await prisma.reviews.findMany({
      where: {
      rating: {
        gte: filters.rating, // Minimum rating filter
      },
      listingId: filters.listingId,
      },
      skip,
      take: limit,
      orderBy,
      select: {
      id: true,
      content: true,
      rating: true,
      listingId: true,
      createdAt: true,
      user: {
        select: {
        id: true,
        name: true,
        profilePicture: true,
        createdAt: true,
        },
      },
      },
    });

    const totalReviews = await prisma.reviews.count({ where: filters });

    return {
      data: reviews,
      pagination: {
        total: totalReviews,
        page,
        limit,
      },
    };
  }
  async getAll() {
    return prisma.reviews.findMany();
  }

  async getById(id: number) {
    return prisma.reviews.findUnique({
      where: { id },
    });
  }

  async create(data: {
    content: string;
    rating: number;
    userId: number;
    listingId: number;
    createdBy: number;
  }) {
    return prisma.reviews.create({
      data,
    });
  }

  async update(
    id: number,
    data: {
      content?: string;
      rating?: number;
      modifiedBy: number;
    }
  ) {
    return prisma.reviews.update({
      where: { id },
      data,
    });
  }

  async delete(id: number) {
    return prisma.reviews.delete({
      where: { id },
    });
  }

  async getByListingId(
    annonceId: number,
    orderBy: string,
    order: 'asc' | 'desc'
  ) {
    return prisma.reviews.findMany({
      where: { listingId: annonceId },
      orderBy: {
        [orderBy]: order,
      },
      select: {
        id: true,
        content: true,
        rating: true,
        listingId: true,
        createdAt: true,
        user: {
          select: {
            id: true,
            name: true,
            profilePicture: true,
            createdAt: true,
          },
        },
      },
    });
  }
}

export default new ReviewRepository();
