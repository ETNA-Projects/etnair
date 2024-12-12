import { PrismaClient } from '../models/index';

const prisma = new PrismaClient();

export class UsersRepository {
  
  async getFiltered({ page, limit, sort, order, filters }: { page: number; limit: number; sort: string; order: string; filters: any; }) {
    const skip = (page - 1) * limit;
    const orderBy = { [sort]: order };

    

    const users = await prisma.users.findMany({
      where: {
      OR: [
        {
        name: {
          contains: filters.query || '',
          mode: 'insensitive'
        }
        },
        {
        email: {
          contains: filters.query || '',
          mode: 'insensitive'
        }
        }
      ]
      },
      skip,
      take: limit,
      orderBy,
      include: {
      UserRole_UserRole_user_idToUsers: {
        select: {
        Roles: {
          select: {
          name: true
          }
        }
        }
      },
      Listings_Listings_created_byToUsers: {
        select: {
        id: true,
        title: true,
        description: true,
        address: true,
        city: true,
        country: true,
        property_type: true,
        area: true,
        capacity: true,
        created_at: true
        }
      },
      Bookings_Bookings_user_idToUsers: true,
      Reviews_Reviews_user_idToUsers: {
        select: {
        id: true,
        content: true,
        created_at: true,
        listing_id: true
        }
      }
      }
    });

    const totalUsers = await prisma.users.count({ where: { OR: [{ name: { contains: filters.query, mode: 'insensitive' } }, { email: { contains: filters.query, mode: 'insensitive' } }] } });

    return {
      data: users,
      pagination: {
        total: totalUsers,
        page,
        limit,
      },
    };
  }
  
  async getAllUsers() {
    const users = await prisma.users.findMany({
      include: {
        UserRole_UserRole_user_idToUsers: {
          select: {
            Roles: {
              select: {
                name: true,
              },
            },
          },
        },
        Listings_Listings_created_byToUsers: {
          select: {
            id: true,
            title: true,
            description: true,
            address: true,
            city: true,
            country: true,
            property_type: true,
            area: true,
            capacity: true,
            created_at: true,
          },
        },
        Bookings_Bookings_user_idToUsers: true,
        Reviews_Reviews_user_idToUsers: {
          select: {
            id: true,
            content: true,
            created_at: true,
            listing_id: true
          }
        }
      },
    });
    return JSON.stringify(users);
  }

  async getUserById(id: number) {
    const user_id = await prisma.users.findUnique({
      where: { id },
      include: {
        UserRole_UserRole_user_idToUsers: {
          select: {
            Roles: {
              select: {
                name: true,
              },
            },
          },
        },
        Listings_Listings_created_byToUsers: {
          select: {
            id: true,
            title: true,
            description: true,
            address: true,
            city: true,
            country: true,
            property_type: true,
            area: true,
            capacity: true,
            created_at: true,
          },
        },
        Bookings_Bookings_user_idToUsers: true,
        Reviews_Reviews_user_idToUsers: {
          select: {
            id: true,
            content: true,
            created_at: true,
            listing_id: true
          }
        }
      },
    });
    return JSON.stringify(user_id);
  }

  async updateUser(id: number, data: any) {
    const updatedUser = await prisma.users.update({
      where: { id },
      data,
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

  
    const updatedUser = await prisma.users.update({
      where: { id },
      data: { 
      profile_picture: imagePath,
      updated_by: id,
      updated_at: new Date()
      },
    });
    return JSON.stringify(updatedUser);
  }

  async deleteProfilePicture(id: number) {
    const updatedUser = await prisma.users.update({
      where: { id },
      data: { profile_picture: null },
    });
    return JSON.stringify(updatedUser);
  }

  async getImagePath(id: number) {
    const user_id = await prisma.users.findUnique({
      where: { id },
    });
    return user_id?.profile_picture;
  }
}
