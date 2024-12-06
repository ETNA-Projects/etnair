import { PrismaClient } from '../models/index';

const prisma = new PrismaClient();

export class UtilisateursRepository {
  
  async getAllUtilisateurs() {
    const utilisateurs = await prisma.utilisateurs.findMany({
      include: {
        UtilisateurRoles_UtilisateurRoles_utilisateur_idToUtilisateurs: {
          select: {
            Roles: {
              select: {
                nom: true,
              },
            },
          },
        },
        Biens_Biens_utilisateur_idToUtilisateurs: {
          select: {
            id: true,
            nom: true,
            description: true,
            adresse: true,
            ville: true,
            pays: true,
            type_logement: true,
            surface: true,
            capacite: true,
            date_creation: true,
          },
        },
        Reservations_Reservations_utilisateur_idToUtilisateurs: true,
        Commentaires_Commentaires_utilisateur_idToUtilisateurs: {
          select: {
            id: true,
            contenu: true,
            date_creation: true,
            annonce_id: true
          }
        }
      },
    });
    return JSON.stringify(utilisateurs);
  }

  async getUtilisateurById(id: number) {
    const utilisateur = await prisma.utilisateurs.findUnique({
      where: { id },
      include: {
        UtilisateurRoles_UtilisateurRoles_utilisateur_idToUtilisateurs: {
          select: {
            Roles: {
              select: {
                nom: true,
              },
            },
          },
        },
        Biens_Biens_utilisateur_idToUtilisateurs: {
          select: {
            id: true,
            nom: true,
            description: true,
            adresse: true,
            ville: true,
            pays: true,
            type_logement: true,
            surface: true,
            capacite: true,
            date_creation: true,
          },
        },
        Reservations_Reservations_utilisateur_idToUtilisateurs: true,
        Commentaires_Commentaires_utilisateur_idToUtilisateurs: {
          select: {
            id: true,
            contenu: true,
            date_creation: true,
            annonce_id: true
          }
        }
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
