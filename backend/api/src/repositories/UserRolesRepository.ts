import { PrismaClient } from '../models/index';
const prisma = new PrismaClient();

export class UserRolesRepository {
  async getAllUserRoles() {
    const roles = await prisma.userRole.findMany({
      include: {
        role: true,
       
      },
    });
    return JSON.stringify(roles);
  }

  async getUserRoleById(roleId: number,userId: number) {
  // Test pour vérifier si la donnée existe
  const user = await prisma.users.findUnique({
    where: {
      id: userId,
    },
    include: {
      userRoles: true,
    },
  });

  if (!user) {
    return null;
  }

  // Si la donnée existe, test de la méthode findUnique
  const userRole = await prisma.userRole.findUnique({
    where: {
      userId_roleId: {
        userId,
        roleId,
      },
    },
  });
  
  return userRole;
}

  async createUserRole(data: {
    userId: number;
    roleId: number;
    createdBy?: number;
  }) {
    const newRole = await prisma.userRole.create({
      data,
    });
    return JSON.stringify(newRole);
  }

  async updateUserRole(userId: number, roleId: number, data: any) {
    const updatedRole = await prisma.userRole.update({
      where: {
        userId_roleId: {
          userId,
          roleId,
        },
      },
      data,
    });
    return JSON.stringify(updatedRole);
  }

  async deleteUserRole(userId: number, roleId: number) {
    const deletedRole = await prisma.userRole.delete({
      where: {
        userId_roleId: {
          userId,
          roleId,
        },
      },
    });
    return JSON.stringify(deletedRole);
  }
}
