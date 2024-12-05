import { Request, Response } from 'express';
import AnnonceRepository from '../repositories/annonceRepository';
import CommentaireRepository from '../repositories/commentaireRepository';

const getAnnonces = async (req: Request, res: Response): Promise<void> => {
  try {
    const annonces = await AnnonceRepository.getAll();
    res.json(annonces);
  } catch (error: any) {
    console.error('Erreur de récupération des annonces:', error);
    res.status(500).json({ error: 'Erreur de récupération des annonces' });
  }
};

const getAnnonceById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const annonce = await AnnonceRepository.getById(parseInt(id, 10));
    if (!annonce) {
      res.status(404).json({ error: 'Annonce non trouvée' });
      return;
    }
    res.json(annonce);
  } catch (error: any) {
    console.error("Erreur de récupération de l'annonce:", error);
    res.status(500).json({ error: "Erreur de récupération de l'annonce" });
  }
};

const createAnnonce = async (req: Request, res: Response): Promise<void> => {
  const {
    bien_id,
    titre,
    description,
    prix,
    date_disponible_start,
    date_disponible_end,
    statut,
  } = req.body;

  const missingFields: string[] = [];
  if (!bien_id) missingFields.push('bien_id');
  if (!titre) missingFields.push('titre');
  if (!description) missingFields.push('description');
  if (!prix) missingFields.push('prix');
  if (!date_disponible_start) missingFields.push('date_disponible_start');
  if (!date_disponible_end) missingFields.push('date_disponible_end');
  if (!statut) missingFields.push('statut');

  if (missingFields.length > 0) {
    res
      .status(400)
      .json({ error: 'Tous les champs sont requis', missingFields });
    return;
  }

  try {
    const user_creation = 1; // Adapter selon l'implémentation de l'auth

    const newAnnonce = await AnnonceRepository.create({
      bien_id,
      titre,
      description,
      prix,
      date_disponible_start,
      date_disponible_end,
      statut,
      user_creation,
    });

    res.status(201).json(newAnnonce);
  } catch (error: any) {
    console.error("Erreur lors de la création de l'annonce:", error);
    res.status(500).json({ error: "Erreur lors de la création de l'annonce" });
  }
};

const updateAnnonce = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const {
    bien_id,
    titre,
    description,
    prix,
    date_disponible_start,
    date_disponible_end,
    statut,
  } = req.body;

  try {
    const user_modification = 1; // Adapter selon l'implémentation de l'auth

    const updatedAnnonce = await AnnonceRepository.update(parseInt(id, 10), {
      bien_id,
      titre,
      description,
      prix,
      date_disponible_start,
      date_disponible_end,
      statut,
      user_modification,
    });

    if (!updatedAnnonce) {
      res.status(404).json({ error: 'Annonce non trouvée' });
      return;
    }

    res.json(updatedAnnonce);
  } catch (error: any) {
    console.error("Erreur lors de la mise à jour de l'annonce:", error);
    res
      .status(500)
      .json({ error: "Erreur lors de la mise à jour de l'annonce" });
  }
};

const deleteAnnonce = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;

  try {
    await AnnonceRepository.delete(parseInt(id, 10));
    res.json({ message: 'Annonce supprimée avec succès' });
  } catch (error: any) {
    console.error("Erreur lors de la suppression de l'annonce:", error);
    res
      .status(500)
      .json({ error: "Erreur lors de la suppression de l'annonce" });
  }
};

const searchAnnonces = async (req: Request, res: Response): Promise<void> => {
  const {
    query,
    page = 1,
    limit = 10,
    orderBy = 'date_creation',
    order = 'desc',
  } = req.query;
  try {
    const annonces = await AnnonceRepository.searchWithPagingAndOrder(
      query as string,
      parseInt(page as string, 10),
      parseInt(limit as string, 10),
      orderBy as string,
      order === 'asc' || order === 'desc' ? order : 'desc'
    );
    res.json(annonces);
  } catch (error: any) {
    console.error(
      'Erreur lors de la recherche des annonces avec pagination et tri:',
      error
    );
    res
      .status(500)
      .json({
        error:
          'Erreur lors de la recherche des annonces avec pagination et tri',
      });
  }
};

const getCommentairesByAnnonceID = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { id } = req.params;
  const { orderBy = 'date_creation', order = 'desc' } = req.query; // Par défaut, trier par date de création en ordre décroissant
  try {
    const commentaires = await CommentaireRepository.getByAnnonceID(
      parseInt(id, 10),
      orderBy as string,
      order as 'asc' | 'desc'
    );
    res.json(commentaires);
  } catch (error: any) {
    console.error('Erreur de récupération des commentaires:', error);
    res.status(500).json({ error: 'Erreur de récupération des commentaires' });
  }
};

export {
  getAnnonces,
  getAnnonceById,
  createAnnonce,
  updateAnnonce,
  deleteAnnonce,
  searchAnnonces,
  getCommentairesByAnnonceID,
};
