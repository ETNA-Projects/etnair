import { PrismaClient } from '../models/index';
const prisma = new PrismaClient();

export class BienRepository {
  async getAll() {
    return prisma.biens.findMany({
      include: {
        ImagesBiens: {
          select: {
            url: true,
            description: true,
            date_ajout: true,
            ordre: true,

          },
        },
      },
    });
  }

  async getById(id: number) {
    return prisma.biens.findUnique({
      where: { id },
      include: {
        ImagesBiens: {
          select: {
            id: true,
            url: true,
            description: true,
            date_ajout: true,
            ordre: true,

          },
        }
      },
    });
  }

  async create(data: {
    utilisateur_id: number;
    nom: string;
    description: string;
    adresse: string;
    ville: string;
    pays: string;
    type_logement: string;
    surface: number;
    capacite: number;
    user_creation: number;
  }) {
    return prisma.biens.create({
      data,
    });
  }

  async update(
    id: number,
    data: {
      utilisateur_id?: number;
      nom?: string;
      description?: string;
      adresse?: string;
      ville?: string;
      pays?: string;
      type_logement?: string;
      surface?: number;
      capacite?: number;
      user_modification: number;
    }
  ) {
    return prisma.biens.update({
      where: { id },
      data,
    });
  }

  async delete(id: number) {
    return prisma.biens.delete({
      where: { id },
    });
  }

  async addImage(bien_id: number, imagePath: string, user_creation: number) {
    return prisma.imagesBiens.create({
      data: {
        bien_id,
        url: imagePath,
        date_ajout: new Date(),
        user_creation: user_creation,
      },
    });
  }

  async deleteImage(bien_id: number, imageId: number ) {
    return prisma.imagesBiens.deleteMany({
      where: {
        id: imageId,
        bien_id,
      },
    });
  }

  async getPathImage(bien_id: number, imageId: number) {
    return prisma.imagesBiens.findUnique({
      where: {
        id: imageId,
        bien_id,
      },
    });
  }
}

export default new BienRepository();
