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
      listing_id: filters.listing_id,
      },
      skip,
      take: limit,
      orderBy,
      select: {
      id: true,
      content: true,
      rating: true,
      listing_id: true,
      created_at: true,
      Users_Reviews_user_idToUsers: {
        select: {
        id: true,
        name: true,
        profile_picture: true,
        created_at: true,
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
    user_id: number;
    listing_id: number;
    created_by: number;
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
      modified_by: number;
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
      where: { listing_id: annonceId },
      orderBy: {
        [orderBy]: order,
      },
      select: {
        id: true,
        content: true,
        rating: true,
        listing_id: true,
        created_at: true,
        Users_Reviews_user_idToUsers: {
          select: {
            id: true,
            name: true,
            profile_picture: true,
            created_at: true,
          },
        },
      },
    });
  }
}

export default new ReviewRepository();
