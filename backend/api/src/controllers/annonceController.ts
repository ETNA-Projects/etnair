import { Request, Response } from 'express';
import Annonce from '../models/Annonce';

const getAnnonces = async (req: Request, res: Response): Promise<void> => {
  try {
    const annonces = await Annonce.getAll();
    res.json(annonces);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erreur de récupération des annonces' });
  }
};

const getAnnonceById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const annonce = await Annonce.getById(Number(id));
    if (annonce) {
      res.json(annonce);
    } else {
      res.status(404).json({ error: 'Annonce non trouvée' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erreur de récupération de l'annonce" });
  }
};

const createAnnonce = async (req: Request, res: Response): Promise<void> => {
  const { bien_id, titre, description, prix, date_disponible_start, date_disponible_end, statut } = req.body;
  try {
    await Annonce.create({
      bien_id,
      titre,
      description,
      prix,
      date_disponible_start,
      date_disponible_end,
      statut
    });
    const newAnnonce = await Annonce.getById(bien_id);
    res.status(201).json(newAnnonce);
    } catch (error) {
  
    console.error(error);
    res.status(500).json({ error: "Erreur lors de la création de l'annonce" });
  }
};

const updateAnnonce = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const { bien_id, titre, description, prix, date_disponible_start, date_disponible_end, statut } = req.body;
  try {
    await Annonce.update(Number(id), {
      bien_id,
      titre,
      description,
      prix,
      date_disponible_start,
      date_disponible_end,
      statut
    });
  const updatedAnnonce = await Annonce.getById(Number(id));
  res.json(updatedAnnonce);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erreur lors de la mise à jour de l'annonce" });
  }
};

const deleteAnnonce = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    await Annonce.delete(Number(id));
    res.json({ message: 'Annonce supprimée avec succès' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erreur lors de la suppression de l'annonce" });
  }
};

const searchAnnonces = async (req: Request, res: Response): Promise<void> => {
  const { query } = req.query;
  try {
    const annonces = await Annonce.search(query as string);
    res.json(annonces);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erreur lors de la recherche des annonces' });
  }
};

export { getAnnonces, getAnnonceById, createAnnonce, updateAnnonce, deleteAnnonce, searchAnnonces };
