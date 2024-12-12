const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

export class UserRolesRepository {
  async getAllUserRoles() {
    const roles = await prisma.userRoles.findMany({
      include: {
        Roles: true,
        UserRole_UserRole_created_byToUsers: true,
        UserRole_UserRole_updated_byToUsers: true,
        UserRole_UserRole_user_idToUsers: true,
      },
    });
    return JSON.stringify(roles);
  }

  async getUserRoleById(user_id: number, role_id: number) {
    const role = await prisma.userRoles.findUnique({
      where: {
        user_id_role_id: {
          user_id,
          role_id,
        },
      },
      include: {
        Roles: true,
      },
    });
    return JSON.stringify(role);
  }

  async createUserRole(data: {
    user_id: number;
    role_id: number;
    created_by?: number;
  }) {
    const newRole = await prisma.userRoles.create({
      data,
    });
    return JSON.stringify(newRole);
  }

  async updateUserRole(user_id: number, role_id: number, data: any) {
    const updatedRole = await prisma.userRoles.update({
      where: {
        user_id_role_id: {
          user_id,
          role_id,
        },
      },
      data,
    });
    return JSON.stringify(updatedRole);
  }

  async deleteUserRole(user_id: number, role_id: number) {
    const deletedRole = await prisma.userRoles.delete({
      where: {
        user_id_role_id: {
          user_id,
          role_id,
        },
      },
    });
    return JSON.stringify(deletedRole);
  }
}
