import { PrismaClient } from '../models/index';

const prisma = new PrismaClient();

export class UsersRepository {
  
  async getAllUsers() {
    const utilisateurs = await prisma.users.findMany({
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
    return JSON.stringify(utilisateurs);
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
    const deletedUtilisateur = await prisma.users.delete({
      where: { id },
    });
    return JSON.stringify(deletedUtilisateur);
  }

  async updateProfilePicture(id: number, imagePath: string) {

  
    const updatedUser = await prisma.users.update({
      where: { id },
      data: { profile_picture: imagePath },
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
