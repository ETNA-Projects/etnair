import { PrismaClient } from '../models/index';

const prisma = new PrismaClient();

export class UtilisateursRepository {
  
  async getAllUtilisateurs() {
    const utilisateurs = await prisma.utilisateurs.findMany({
      include: {
        UtilisateurRoles_UtilisateurRoles_utilisateur_idToUtilisateurs: true,
        Biens_Biens_user_creationToUtilisateurs: true,
        Biens_Biens_user_modificationToUtilisateurs: true,
        Biens_Biens_utilisateur_idToUtilisateurs: true,
        Reservations_Reservations_user_creationToUtilisateurs: true,
        Reservations_Reservations_user_modificationToUtilisateurs: true,
        Reservations_Reservations_utilisateur_idToUtilisateurs: true,
        Commentaires_Commentaires_user_creationToUtilisateurs: true,
        Commentaires_Commentaires_user_modificationToUtilisateurs: true,
        Commentaires_Commentaires_utilisateur_idToUtilisateurs: true,
        ImagesBiens_ImagesBiens_user_creationToUtilisateurs: true,
        ImagesBiens_ImagesBiens_user_modificationToUtilisateurs: true,
        Roles_Roles_user_creationToUtilisateurs: true,
        Roles_Roles_user_modificationToUtilisateurs: true,
      },
    });
    return JSON.stringify(utilisateurs);
  }

  async getUtilisateurById(id: number) {
    const utilisateur = await prisma.utilisateurs.findUnique({
      where: { id },
      include: {
        UtilisateurRoles_UtilisateurRoles_utilisateur_idToUtilisateurs: true,
        Biens_Biens_user_creationToUtilisateurs: true,
        Biens_Biens_user_modificationToUtilisateurs: true,
        Biens_Biens_utilisateur_idToUtilisateurs: true,
        Reservations_Reservations_user_creationToUtilisateurs: true,
        Reservations_Reservations_user_modificationToUtilisateurs: true,
        Reservations_Reservations_utilisateur_idToUtilisateurs: true,
        Commentaires_Commentaires_user_creationToUtilisateurs: true,
        Commentaires_Commentaires_user_modificationToUtilisateurs: true,
        Commentaires_Commentaires_utilisateur_idToUtilisateurs: true,
        ImagesBiens_ImagesBiens_user_creationToUtilisateurs: true,
        ImagesBiens_ImagesBiens_user_modificationToUtilisateurs: true,
      },
    });
    return JSON.stringify(utilisateur);
  }

  async createUtilisateur(data: {
    nom: string;
    email: string;
    mot_de_passe?: string;
    user_creation?: number;
  }) {
    const newUtilisateur = await prisma.utilisateurs.create({
      data,
    });
    return JSON.stringify(newUtilisateur);
  }

  async updateUtilisateur(id: number, data: any) {
    const updatedUtilisateur = await prisma.utilisateurs.update({
      where: { id },
      data,
    });
    return JSON.stringify(updatedUtilisateur);
  }

  async deleteUtilisateur(id: number) {
    const deletedUtilisateur = await prisma.utilisateurs.delete({
      where: { id },
    });
    return JSON.stringify(deletedUtilisateur);
  }

  async updateProfilePicture(id: number, imagePath: string) {

  
    const updatedUtilisateur = await prisma.utilisateurs.update({
      where: { id },
      data: { image_profil: imagePath },
    });
    return JSON.stringify(updatedUtilisateur);
  }

  async deleteProfilePicture(id: number) {
    const updatedUtilisateur = await prisma.utilisateurs.update({
      where: { id },
      data: { image_profil: null },
    });
    return JSON.stringify(updatedUtilisateur);
  }

  async getImagePath(id: number) {
    const utilisateur = await prisma.utilisateurs.findUnique({
      where: { id },
    });
    return utilisateur?.image_profil;
  }
}
