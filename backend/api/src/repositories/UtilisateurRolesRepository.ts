const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

export class UtilisateurRolesRepository {
  async getAllUtilisateurRoles() {
    const roles = await prisma.utilisateurRoles.findMany({
      include: {
        Roles: true,
        Utilisateurs_UtilisateurRoles_user_creationToUtilisateurs: true,
        Utilisateurs_UtilisateurRoles_user_modificationToUtilisateurs: true,
        Utilisateurs_UtilisateurRoles_utilisateur_idToUtilisateurs: true,
      },
    });
    return JSON.stringify(roles);
  }

  async getUtilisateurRoleById(utilisateur_id: number, role_id: number) {
    const role = await prisma.utilisateurRoles.findUnique({
      where: {
        utilisateur_id_role_id: {
          utilisateur_id,
          role_id,
        },
      },
      include: {
        Roles: true,
      },
    });
    return JSON.stringify(role);
  }

  async createUtilisateurRole(data: {
    utilisateur_id: number;
    role_id: number;
    user_creation?: number;
  }) {
    const newRole = await prisma.utilisateurRoles.create({
      data,
    });
    return JSON.stringify(newRole);
  }

  async updateUtilisateurRole(utilisateur_id: number, role_id: number, data: any) {
    const updatedRole = await prisma.utilisateurRoles.update({
      where: {
        utilisateur_id_role_id: {
          utilisateur_id,
          role_id,
        },
      },
      data,
    });
    return JSON.stringify(updatedRole);
  }

  async deleteUtilisateurRole(utilisateur_id: number, role_id: number) {
    const deletedRole = await prisma.utilisateurRoles.delete({
      where: {
        utilisateur_id_role_id: {
          utilisateur_id,
          role_id,
        },
      },
    });
    return JSON.stringify(deletedRole);
  }
}
