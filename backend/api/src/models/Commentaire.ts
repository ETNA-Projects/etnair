// src/models/Commentaire.ts
import db from '../config/db';

interface CommentaireData {
  id: number;
  contenu: string;
  note: number;
  utilisateur_id: number;
  annonce_id: number;
  date_creation?: Date;
  user_creation: number;
  date_modification?: Date;
  user_modification?: number;
}

class Commentaire {
  static async getAll(): Promise<CommentaireData[]> {
    const result = await db.any<CommentaireData>(
      'SELECT * FROM "Commentaires"'
    );
    return result;
  }

  static async getById(id: number): Promise<CommentaireData | null> {
    const result = await db.oneOrNone<CommentaireData>(
      'SELECT * FROM "Commentaires" WHERE id = $1',
      [id]
    );
    return result;
  }

  static async create(
    data: Omit<CommentaireData, 'id' | 'date_creation' | 'date_modification'>
  ): Promise<CommentaireData> {
    const result = await db.one<CommentaireData>(
      `INSERT INTO "Commentaires" (
         contenu, note, utilisateur_id, annonce_id, date_creation, user_creation
       ) VALUES ($1, $2, $3, $4, now(), $5) RETURNING *`,
      [
        data.contenu,
        data.note,
        data.utilisateur_id,
        data.annonce_id,
        data.user_creation,
      ]
    );
    return result;
  }

  static async update(
    id: number,
    data: Partial<CommentaireData>
  ): Promise<CommentaireData | null> {
    const existingCommentaire = await Commentaire.getById(id);
    if (!existingCommentaire) {
      return null;
    }

    const updatedCommentaire: CommentaireData = {
      ...existingCommentaire,
      ...data,
      date_modification: new Date(),
    };

    const result = await db.one<CommentaireData>(
      `UPDATE "Commentaires" SET
         contenu = $1,
         note = $2,
         utilisateur_id = $3,
         annonce_id = $4,
         date_modification = $5,
         user_modification = $6
       WHERE id = $7 RETURNING *`,
      [
        updatedCommentaire.contenu,
        updatedCommentaire.note,
        updatedCommentaire.utilisateur_id,
        updatedCommentaire.annonce_id,
        updatedCommentaire.date_modification,
        updatedCommentaire.user_modification,
        id,
      ]
    );
    return result;
  }

  static async delete(id: number): Promise<boolean> {
    const result = await db.result('DELETE FROM "Commentaires" WHERE id = $1', [
      id,
    ]);
    return result.rowCount > 0;
  }
}

export default Commentaire;
