import { PrismaClient } from '../models/index';
const prisma = new PrismaClient();

class CommentaireRepository {
  async getAll() {
    return prisma.commentaires.findMany();
  }

  async getById(id: number) {
    return prisma.commentaires.findUnique({
      where: { id },
    });
  }

  async create(data: {
    contenu: string;
    note: number;
    utilisateur_id: number;
    annonce_id: number;
    user_creation: number;
  }) {
    return prisma.commentaires.create({
      data,
    });
  }

  async update(
    id: number,
    data: {
      contenu?: string;
      note?: number;
      utilisateur_id?: number;
      annonce_id?: number;
      user_modification: number;
    }
  ) {
    return prisma.commentaires.update({
      where: { id },
      data,
    });
  }

  async delete(id: number) {
    return prisma.commentaires.delete({
      where: { id },
    });
  }
}

export default new CommentaireRepository();
