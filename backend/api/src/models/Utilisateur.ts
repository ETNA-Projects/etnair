import db from '../config/db';

interface UtilisateurData {
  nom: string;
  email: string;
  mot_de_passe: string;
  image_profil?: string;
}

class Utilisateur {
  static async getAll() {
    const result = await db.any('SELECT * FROM "Utilisateurs"');
    return result;
  }

  static async getById(id: number) {
    const result = await db.oneOrNone(
      'SELECT * FROM "Utilisateurs" WHERE id = $1',
      [id]
    );
    return result;
  }

  static async create(data: UtilisateurData) {
    const result = await db.none(
      'INSERT INTO "Utilisateurs"("nom", "email", "mot_de_passe", "image_profil", "date_creation") VALUES($1, $2, $3, $4, $5)',
      [data.nom, data.email, data.mot_de_passe, data.image_profil, new Date()]
    );
    return result;
  }

  static async update(id: number, data: UtilisateurData) {
    const result = await db.none(
      'UPDATE "Utilisateurs" SET "nom" = $1, "email" = $2, "mot_de_passe" = $3, "image_profil" = $4, "date_modification" = $5 WHERE "id" = $6',
      [
        data.nom,
        data.email,
        data.mot_de_passe,
        data.image_profil,
        new Date(),
        id,
      ]
    );
    return result;
  }

  static async delete(id: number) {
    const result = await db.none('DELETE FROM "Utilisateurs" WHERE "id" = $1', [
      id,
    ]);
    return result;
  }
}

export default Utilisateur;
