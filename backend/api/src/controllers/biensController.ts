import { Request, Response } from 'express';
import db from '../config/db'; // Importer la configuration de la base de données
import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';


// Récupérer tous les biens avec leurs images
const getBiens = async (req: Request, res: Response): Promise<void> => {
    try {
        const biens = await db.any('SELECT * FROM "Biens"');
        const biensWithImages = await Promise.all(
            biens.map(async (bien) => {
                const images = await db.any('SELECT id, path FROM "ImagesBiens" WHERE bien_id = $1', [bien.id]);
                bien.images = images;
                return bien;
            })
        );
        res.json(biensWithImages);
    } catch (error) {
        console.error('Erreur de récupération des Biens avec images:', error);
        res.status(500).json({ error: 'Erreur de récupération des Biens avec images' });
    }
};


// Récupérer un bien par son ID avec ses images
const getBienById = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    try {
        const bien = await db.oneOrNone('SELECT * FROM "Biens" WHERE id = $1', [id]);
        if (!bien) {
            res.status(404).json({ error: 'Bien non trouvé' });
            return;
        }

        const images = await db.any('SELECT id, path FROM "ImagesBiens" WHERE bien_id = $1', [id]);
        bien.images = images;

        res.json(bien);
    } catch (error) {
        console.error('Erreur de récupération du Bien avec images:', error);
        res.status(500).json({ error: 'Erreur de récupération du Bien avec images' });
    }
};
// Créer un nouveau bien
const createBien = async (req: Request, res: Response): Promise<void> => {
    const { utilisateur_id, nom, description, adresse, ville, pays, type_logement, surface, capacite } = req.body;

    const missingFields: string[] = [];
    if (!utilisateur_id) missingFields.push('utilisateur_id');
    if (!nom) missingFields.push('nom');
    if (!description) missingFields.push('description');
    if (!adresse) missingFields.push('adresse');
    if (!ville) missingFields.push('ville');
    if (!pays) missingFields.push('pays');
    if (!type_logement) missingFields.push('type_logement');
    if (!surface) missingFields.push('surface');
    if (!capacite) missingFields.push('capacite');

    if (missingFields.length > 0) {
        res.status(400).json({ error: 'Tous les champs sont requis', missingFields });
        return;
    }

    try {
        // Vérifier que l'utilisateur existe
        const utilisateur = await db.oneOrNone('SELECT id FROM "Utilisateurs" WHERE id = $1', [utilisateur_id]);
        if (!utilisateur) {
            res.status(404).json({ error: 'Utilisateur non trouvé' });
            return;
        }

        // Vérifier que le type de logement est valide
        const validTypes = ['appartement', 'maison', 'studio'];
        if (!validTypes.includes(type_logement)) {
            res.status(400).json({ error: 'Type de logement invalide' });
            return;
        }

        await db.none(
            'INSERT INTO "Biens"(utilisateur_id, nom, description, adresse, ville, pays, type_logement, surface, capacite) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9)',
            [utilisateur_id, nom, description, adresse, ville, pays, type_logement, surface, capacite]
        );

        const newBien = await db.one('SELECT * FROM "Biens" WHERE id = (SELECT MAX(id) FROM "Biens")');
        res.status(201).json(newBien);
    } catch (error) {
        console.error('Erreur lors de la création du Bien:', error);
        res.status(500).json({ error: 'Erreur lors de la création du Bien' });
    }
};
// Mettre à jour un bien
const updateBien = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const { utilisateur_id, nom, description, adresse, ville, pays, type_logement, surface, capacite } = req.body;

    try {
        // Vérifier que le bien existe
        const bien = await db.oneOrNone('SELECT id FROM "Biens" WHERE id = $1', [id]);
        if (!bien) {
            res.status(404).json({ error: 'Bien non trouvé' });
            return;
        }

        // Vérifier que l'utilisateur existe si utilisateur_id est fourni
        if (utilisateur_id) {
            const utilisateur = await db.oneOrNone('SELECT id FROM "Utilisateurs" WHERE id = $1', [utilisateur_id]);
            if (!utilisateur) {
            res.status(404).json({ error: 'Utilisateur non trouvé' });
            return;
            }
        }

        // Vérifier que le type de logement est valide si type_logement est fourni
        const validTypes = ['appartement', 'maison', 'studio'];
        if (type_logement && !validTypes.includes(type_logement)) {
            res.status(400).json({ error: 'Type de logement invalide' });
            return;
        }

        // Construire la requête de mise à jour dynamiquement
        const fields: string[] = [];
        const values: any[] = [];
        let index = 1;

        if (utilisateur_id) {
            fields.push(`utilisateur_id = $${index++}`);
            values.push(utilisateur_id);
        }
        if (nom) {
            fields.push(`nom = $${index++}`);
            values.push(nom);
        }
        if (description) {
            fields.push(`description = $${index++}`);
            values.push(description);
        }
        if (adresse) {
            fields.push(`adresse = $${index++}`);
            values.push(adresse);
        }
        if (ville) {
            fields.push(`ville = $${index++}`);
            values.push(ville);
        }
        if (pays) {
            fields.push(`pays = $${index++}`);
            values.push(pays);
        }
        if (type_logement) {
            fields.push(`type_logement = $${index++}`);
            values.push(type_logement);
        }
        if (surface) {
            fields.push(`surface = $${index++}`);
            values.push(surface);
        }
        if (capacite) {
            fields.push(`capacite = $${index++}`);
            values.push(capacite);
        }

        // Ajouter les champs de date_modification et user_modification
        fields.push(`date_modification = $${index++}`);
        values.push(new Date());
        fields.push(`user_modification = $${index++}`);
        values.push(req.body.user_modification);

        if (fields.length === 0) {
            res.status(400).json({ error: 'Aucun champ à mettre à jour' });
            return;
        }

        values.push(id);
        const query = `UPDATE "Biens" SET ${fields.join(', ')} WHERE id = $${index}`;
        await db.none(query, values);

        const updatedBien = await db.one('SELECT * FROM "Biens" WHERE id = $1', [id]);
        res.json(updatedBien);
    } catch (error) {
        console.error('Erreur lors de la mise à jour du Bien:', error);
        res.status(500).json({ error: 'Erreur lors de la mise à jour du Bien' });
    }
};

// Supprimer un bien
const deleteBien = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;

    try {
        // Vérifier que le bien existe
        const bien = await db.oneOrNone('SELECT id FROM "Biens" WHERE id = $1', [id]);
        if (!bien) {
            res.status(404).json({ error: 'Bien non trouvé' });
            return;
        }

        // Supprimer les images associées au bien
        await db.none('DELETE FROM "ImagesBiens" WHERE bien_id = $1', [id]);

        // Supprimer le bien
        await db.none('DELETE FROM "Biens" WHERE id = $1', [id]);

        res.json({ message: 'Bien et ses images supprimés avec succès' });
    } catch (error) {
        console.error('Erreur lors de la suppression du Bien:', error);
        res.status(500).json({ error: 'Erreur lors de la suppression du Bien' });
    }
};

// Ajouter une image à un bien

// Supprimer une image d'un bien
const addImageToBien = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const { image } = req.body;

    if (!image) {
        res.status(400).json({ error: 'Image est requise' });
        return;
    }

    try {
        // Vérifier que le bien existe
        const bien = await db.oneOrNone('SELECT id FROM "Biens" WHERE id = $1', [id]);
        if (!bien) {
            res.status(404).json({ error: 'Bien non trouvé' });
            return;
        }

        const imageId = uuidv4();
        const imagePath = path.join(__dirname, '../uploads', `${imageId}.jpg`);

        // Enregistrer l'image sur le serveur
        fs.writeFileSync(imagePath, image, 'base64');

        // Enregistrer l'image dans la base de données
        await db.none('INSERT INTO "ImagesBiens"(id, bien_id, path) VALUES($1, $2, $3)', [imageId, id, imagePath]);

        const updatedBien = await db.one('SELECT * FROM "Biens" WHERE id = $1', [id]);
        res.status(201).json({ message: 'Image ajoutée avec succès', imageId, bien: updatedBien });
    } catch (error) {
        console.error('Erreur lors de l\'ajout de l\'image:', error);
        res.status(500).json({ error: 'Erreur lors de l\'ajout de l\'image' });
    }
};

const deleteImageFromBien = async (req: Request, res: Response): Promise<void> => {
    const { id, imageId } = req.params;

    try {
        // Vérifier que l'image existe
        const image = await db.oneOrNone('SELECT path FROM "ImagesBiens" WHERE id = $1 AND bien_id = $2', [imageId, id]);
        if (!image) {
            res.status(404).json({ error: 'Image non trouvée' });
            return;
        }

        // Supprimer l'image du serveur
        fs.unlinkSync(image.path);

        // Supprimer l'image de la base de données
        await db.none('DELETE FROM "ImagesBiens" WHERE id = $1 AND bien_id = $2', [imageId, id]);

        res.json({ message: 'Image supprimée avec succès' });
    } catch (error) {
        console.error('Erreur lors de la suppression de l\'image:', error);
        res.status(500).json({ error: 'Erreur lors de la suppression de l\'image' });
    }
};
export { getBiens, getBienById, createBien, updateBien, deleteBien,addImageToBien, deleteImageFromBien };