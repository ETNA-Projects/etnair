import { Request, Response } from 'express';
import BienRepository from '../repositories/bienRepository';
import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

const getBiens = async (req: Request, res: Response): Promise<void> => {
  try {
    const biens = await BienRepository.getAll();
    res.json(biens);
  } catch (error: any) {
    console.error('Erreur de récupération des Biens avec images:', error);
    res
      .status(500)
      .json({ error: 'Erreur de récupération des Biens avec images' });
  }
};

const getBienById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const bien = await BienRepository.getById(parseInt(id, 10));
    if (!bien) {
      res.status(404).json({ error: 'Bien non trouvé' });
      return;
    }
    res.json(bien);
  } catch (error: any) {
    console.error('Erreur de récupération du Bien avec images:', error);
    res
      .status(500)
      .json({ error: 'Erreur de récupération du Bien avec images' });
  }
};

const createBien = async (req: Request, res: Response): Promise<void> => {
  const {
    utilisateur_id,
    nom,
    description,
    adresse,
    ville,
    pays,
    type_logement,
    surface,
    capacite,
  } = req.body;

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
    res
      .status(400)
      .json({ error: 'Tous les champs sont requis', missingFields });
    return;
  }

  try {
    const user_creation = 1; // Adapter selon l'implémentation de l'auth

    const newBien = await BienRepository.create({
      utilisateur_id,
      nom,
      description,
      adresse,
      ville,
      pays,
      type_logement,
      surface,
      capacite,
      user_creation,
    });

    res.status(201).json(newBien);
  } catch (error: any) {
    console.error('Erreur lors de la création du Bien:', error);
    res.status(500).json({ error: 'Erreur lors de la création du Bien' });
  }
};

const updateBien = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const {
    utilisateur_id,
    nom,
    description,
    adresse,
    ville,
    pays,
    type_logement,
    surface,
    capacite,
  } = req.body;

  try {
    const user_modification = 1; // Adapter selon l'implémentation de l'auth

    const updatedBien = await BienRepository.update(parseInt(id, 10), {
      utilisateur_id,
      nom,
      description,
      adresse,
      ville,
      pays,
      type_logement,
      surface,
      capacite,
      user_modification,
    });

    if (!updatedBien) {
      res.status(404).json({ error: 'Bien non trouvé' });
      return;
    }

    res.json(updatedBien);
  } catch (error: any) {
    console.error('Erreur lors de la mise à jour du Bien:', error);
    res.status(500).json({ error: 'Erreur lors de la mise à jour du Bien' });
  }
};

const deleteBien = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;

  try {
    await BienRepository.delete(parseInt(id, 10));
    res.json({ message: 'Bien supprimé avec succès' });
  } catch (error: any) {
    console.error('Erreur lors de la suppression du Bien:', error);
    res.status(500).json({ error: 'Erreur lors de la suppression du Bien' });
  }
};

const addImageToBien = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const { image } = req.body;

  if (!image) {
    res.status(400).json({ error: 'Image est requise' });
    return;
  }

  try {
    const imageId = uuidv4();
    const imagePath = path.join(__dirname, '../uploads', `${imageId}.jpg`);

    // Enregistrer l'image sur le serveur
    fs.writeFileSync(imagePath, image, 'base64');

    // Enregistrer l'image dans la base de données
    await BienRepository.addImage(parseInt(id, 10), imagePath);

    const updatedBien = await BienRepository.getById(parseInt(id, 10));
    res.status(201).json({
      message: 'Image ajoutée avec succès',
      imageId,
      bien: updatedBien,
    });
  } catch (error: any) {
    console.error("Erreur lors de l'ajout de l'image:", error);
    res.status(500).json({ error: "Erreur lors de l'ajout de l'image" });
  }
};

const deleteImageFromBien = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { id, imageId } = req.params;

  try {
    const image = await BienRepository.getById(parseInt(id, 10));
    if (!image) {
      res.status(404).json({ error: 'Image non trouvée' });
      return;
    }

    // Supprimer l'image du serveur
    fs.unlinkSync(
      image.ImagesBiens.find(
        (img: { id: number; path: string }) => img.id === parseInt(imageId, 10)
      ).path
    );

    // Supprimer l'image de la base de données
    await BienRepository.deleteImage(parseInt(id, 10), parseInt(imageId, 10));

    res.json({ message: 'Image supprimée avec succès' });
  } catch (error: any) {
    console.error("Erreur lors de la suppression de l'image:", error);
    res.status(500).json({ error: "Erreur lors de la suppression de l'image" });
  }
};

export {
  getBiens,
  getBienById,
  createBien,
  updateBien,
  deleteBien,
  addImageToBien,
  deleteImageFromBien,
};
