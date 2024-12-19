const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

export class UserRolesRepository {
  async getAllUserRoles() {
    const roles = await prisma.userRoles.findMany({
      include: {
        roles: true,
        userRoleCreatedByUsers: true,
        userRoleUpdatedByUsers: true,
        userRoleUserIdToUsers: true,
      },
    });
    return JSON.stringify(roles);
  }

  async getUserRoleById(userId: number, roleId: number) {
    const role = await prisma.userRoles.findUnique({
      where: {
        userIdRoleId: {
          userId,
          roleId,
        },
      },
      include: {
        roles: true,
      },
    });
    return JSON.stringify(role);
  }

  async createUserRole(data: {
    userId: number;
    roleId: number;
    createdBy?: number;
  }) {
    const newRole = await prisma.userRoles.create({
      data,
    });
    return JSON.stringify(newRole);
  }

  async updateUserRole(userId: number, roleId: number, data: any) {
    const updatedRole = await prisma.userRoles.update({
      where: {
        userIdRoleId: {
          userId,
          roleId,
        },
      },
      data,
    });
    return JSON.stringify(updatedRole);
  }

  async deleteUserRole(userId: number, roleId: number) {
    const deletedRole = await prisma.userRoles.delete({
      where: {
        userIdRoleId: {
          userId,
          roleId,
        },
      },
    });
    return JSON.stringify(deletedRole);
  }
}
