import { PrismaClient } from '../models/index';

const prisma = new PrismaClient();

class AnnonceRepository {

  async getAll() {
    return prisma.annonces.findMany({
      select: {
        id: true,
        titre: true,
        description: true,
        Biens: {
          select: {
            id: true,
            utilisateur_id: true,
            nom: true,
            description: true,
            adresse: true,
            ville: true,
            pays: true,
            type_logement: true,
            surface: true,
            capacite: true,
            ImagesBiens: {
              select: {
                url: true,
                description: true,
                date_ajout: true,
                ordre: true,
              },
            },
          },
        },
        Commentaires: true,
        Reservations: true,
      },
    });
  }

  async getById(id: number) {
    return prisma.annonces.findUnique({
      where: { id },
      select: {
        id: true,
        titre: true,
        description: true,
        Biens: {
          select: {
            id: true,
            utilisateur_id: true,
            nom: true,
            description: true,
            adresse: true,
            ville: true,
            pays: true,
            type_logement: true,
            surface: true,
            capacite: true,
            ImagesBiens: {
              select: {
                url: true,
                description: true,
                date_ajout: true,
                ordre: true,
              },
            },
          },
        },
        Commentaires: true,
        Reservations: true,
      },
    });
  }

  async create(data: {
    bien_id: number;
    titre: string;
    description: string;
    prix: number;
    date_disponible_start: Date;
    date_disponible_end: Date;
    statut: string;
    user_creation: number;
  }) {
    return prisma.annonces.create({
      data,
    });
  }

  async update(
    id: number,
    data: {
      bien_id?: number;
      titre?: string;
      description?: string;
      prix?: number;
      date_disponible_start?: Date;
      date_disponible_end?: Date;
      statut?: string;
      user_modification: number;
    }
  ) {
    return prisma.annonces.update({
      where: { id },
      data,
    });
  }

  async delete(id: number) {
    return prisma.annonces.delete({
      where: { id },
    });
  }

  async search(query: string) {
    return prisma.annonces.findMany({
      where: {
        OR: [
          { titre: { contains: query, mode: 'insensitive' } },
          { description: { contains: query, mode: 'insensitive' } },
        ],
      },
      include: {
        Biens: {
          include: {
            ImagesBiens: true,
          },
        },
        Commentaires: true,
    },
    });
  }

  async searchWithPagingAndOrder( query: string, page: number, limit: number, orderBy: string, order: 'asc' | 'desc') {
    return prisma.annonces.findMany({
      where: {
        OR: [
          { titre: { contains: query, mode: 'insensitive' } },
          { description: { contains: query, mode: 'insensitive' } },
        ],
      },
      include: {
        Biens: {
          include: {
            ImagesBiens: true,
          },
        },
        Commentaires: true,
      },
      orderBy: {
        [orderBy]: order,
      },
      skip: (page - 1) * limit,
      take: limit,
    });
  }
}

export default new AnnonceRepository();
