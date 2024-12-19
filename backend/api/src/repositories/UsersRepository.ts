import { PrismaClient, Users } from '../models/index';

const prisma = new PrismaClient();

export class UsersRepository {
  async getFiltered({
    page,
    limit,
    sort,
    order,
    filters,
  }: {
    page: number;
    limit: number;
    sort: string;
    order: string;
    filters: any;
  }) {
    const skip = (page - 1) * limit;
    const orderBy = { [sort]: order };

    const users = await prisma.users.findMany({
      where: {
        OR: [
          {
            name: {
              contains: filters.query || '',
              mode: 'insensitive',
            },
          },
          {
            email: {
              contains: filters.query || '',
              mode: 'insensitive',
            },
          },
        ],
      },
      skip,
      take: limit,
      orderBy,
      include: {
        userRoles: {
          select: {
            role: {
              select: {
                name: true,
              },
            },
          },
        },
        createdListings: {
          select: {
            id: true,
            title: true,
            description: true,
            address: true,
            city: true,
            country: true,
            propertytype: true,
            area: true,
            capacity: true,
            createdAt: true,
          },
        },
        userBookings: true,
        userReviews: {
          select: {
            id: true,
            content: true,
            createdAt: true,
            listingId: true,
          },
        },
      },
    });

    const totalUsers = await prisma.users.count({
      where: {
        OR: [
          { name: { contains: filters.query, mode: 'insensitive' } },
          { email: { contains: filters.query, mode: 'insensitive' } },
        ],
      },
    });

    return {
      data: users,
      pagination: {
        total: totalUsers,
        page,
        limit,
      },
    };
  }

  async getAllUsers(): Promise<any> {
    const users = await prisma.users.findMany({
      include: {
        userRoles: {
          select: {
            role: {
              select: {
                name: true,
              },
            },
          },
        },
        createdListings: {
          select: {
            id: true,
            title: true,
            description: true,
            address: true,
            city: true,
            country: true,
            propertytype: true,
            area: true,
            capacity: true,
            createdAt: true,
          },
        },
        userBookings: true,
        userReviews: {
          select: {
            id: true,
            content: true,
            createdAt: true,
            listingId: true,
          },
        },
      },
    });
    return users;
  }

  async getUserById(id: number) {
    const user = await prisma.users.findUnique({
      where: { id },
      include: {
        userRoles: {
          select: {
            role: {
              select: {
                name: true,
              },
            },
          },
        },
        createdListings: {
          select: {
            id: true,
            title: true,
            description: true,
            address: true,
            city: true,
            country: true,
            propertytype: true,
            area: true,
            capacity: true,
            createdAt: true,
          },
        },
        userBookings: true,
        userReviews: {
          select: {
            id: true,
            content: true,
            createdAt: true,
            listingId: true,
          },
        },
      },
    });
    return user;
  }

  async updateUser(
    id: number,
    data: {
      name?: string;
      email?: string;
    }
  ) {
    const updatedUser = await prisma.users.update({
      where: { id },
      data: {
        name: data.name,
        email: data.email,
      },
    });
    return JSON.stringify(updatedUser);
  }

  async deleteUser(id: number) {
    const deletedUser = await prisma.users.delete({
      where: { id },
    });
    return JSON.stringify(deletedUser);
  }

  async updateProfilePicture(id: number, imagePath: string) {
    console.log('imagePath', imagePath);
    console.log('id', id);
    const updatedUser = await prisma.users.update({
      where: { id },
      data: {
        profilePicture: imagePath,
        updatedBy: id,
        updatedAt: new Date(),
      },
    });
    return updatedUser;
  }

  async deleteProfilePicture(id: number) {
    const updatedUser = await prisma.users.update({
      where: { id },
      data: { profilePicture: null },
    });
    return JSON.stringify(updatedUser);
  }

  async getImagePath(id: number) {
    const userId = await prisma.users.findUnique({
      where: { id },
    });
    return userId?.profilePicture;
  }

  async changePassword(userId: number, newPassword: string) {
    const updatedUser = await prisma.users.update({
      where: { id: userId },
      data: { password: newPassword },
    });
    return updatedUser;
  }
}
