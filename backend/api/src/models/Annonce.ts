import db from '../config/db';

interface AnnonceData {
    bien_id: number;
    titre: string;
    description: string;
    prix: number;
    date_disponible_start: Date;
    date_disponible_end: Date;
    statut: string;
}

class Annonce {
    static async getAll() {
        const result = await db.any('SELECT * FROM "Annonces"');
        return result;
    }

    static async getById(id: number) {
        const result = await db.oneOrNone(
            'SELECT * FROM "Annonces" WHERE id = $1',
            [id]
        );
        return result;
    }

    static async create(data: AnnonceData) {
        const result = await db.none(
            'INSERT INTO "Annonces"("bien_id", "titre", "description", "prix", "date_disponible_start", "date_disponible_end", "statut", "date_creation") VALUES($1, $2, $3, $4, $5, $6, $7, $8)',
            [
                data.bien_id,
                data.titre,
                data.description,
                data.prix,
                data.date_disponible_start,
                data.date_disponible_end,
                data.statut,
                new Date()
            ]
        );
        return result;
    }

    static async update(id: number, data: AnnonceData) {
        const result = await db.none(
            'UPDATE "Annonces" SET "bien_id" = $1, "titre" = $2, "description" = $3, "prix" = $4, "date_disponible_start" = $5, "date_disponible_end" = $6, "statut" = $7, "date_modification" = $8 WHERE "id" = $9',
            [
                data.bien_id,
                data.titre,
                data.description,
                data.prix,
                data.date_disponible_start,
                data.date_disponible_end,
                data.statut,
                new Date(),
                id
            ]
        );
        return result;
    }

    static async delete(id: number) {
        const result = await db.none('DELETE FROM "Annonces" WHERE "id" = $1', [
            id,
        ]);
        return result;
    }
    static async search(query: string) {
        const result = await db.any(
            `SELECT a.*, b.nom AS bien_nom, b.adresse AS bien_adresse, b.ville AS bien_ville, b.pays AS bien_pays
             FROM "Annonces" a
             INNER JOIN "Biens" b ON a.bien_id = b.id
             WHERE a."titre" ILIKE $1 
             OR b."nom" ILIKE $1 
             OR b."adresse" ILIKE $1 
             OR b."ville" ILIKE $1 
             OR b."pays" ILIKE $1`,
            [`%${query}%`]
        );
        return result;
    }
    

}

export default Annonce;
