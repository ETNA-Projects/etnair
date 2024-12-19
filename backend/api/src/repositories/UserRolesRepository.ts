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

  async getUserRoleById(userId: number, roleId: number) {
    const role = await prisma.userRole.findUnique({
      where: {
        userId_roleId: {
          userId,
          roleId,
        },
      },
      include: {
        role: true,
      },
    });
    return JSON.stringify(role);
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
