// src/controllers/commentaireController.ts
import { Request, Response } from 'express';
import Commentaire from '../models/Commentaire';

const getAllCommentaires = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const commentaires = await Commentaire.getAll();
    res.status(200).json(commentaires);
  } catch (error: any) {
    console.error(error);
    res.status(500).json({
      message: 'Erreur lors de la récupération des commentaires.',
      error: error.message,
    });
  }
};

const getCommentaireById = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = parseInt(req.params.id, 10);
    const commentaire = await Commentaire.getById(id);
    if (!commentaire) {
      res.status(404).json({ message: 'Commentaire non trouvé.' });
      return;
    }
    res.status(200).json(commentaire);
  } catch (error: any) {
    console.error(error);
    res.status(500).json({
      message: 'Erreur lors de la récupération du commentaire.',
      error: error.message,
    });
  }
};

const createCommentaire = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { contenu, note, utilisateur_id, annonce_id } = req.body;

    // Vérification des champs obligatoires
    if (!contenu || note === undefined || !utilisateur_id || !annonce_id) {
      res.status(400).json({
        message:
          'Les champs contenu, note, utilisateur_id et annonce_id sont obligatoires.',
      });
      return;
    }

    //const user_creation = req.user?.id || 1; //TODO
    const user_creation = 1; // Adapter selon l'implémentation de l'auth

    const newCommentaire = await Commentaire.create({
      contenu,
      note,
      utilisateur_id,
      annonce_id,
      user_creation,
    });

    res.status(201).json({
      message: 'Commentaire créé avec succès.',
      commentaire: newCommentaire,
    });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({
      message: 'Erreur lors de la création du commentaire.',
      error: error.message,
    });
  }
};

const updateCommentaire = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = parseInt(req.params.id, 10);
    const { contenu, note, utilisateur_id, annonce_id } = req.body;

    //const user_modification = req.user?.id || 1; //TODO
    const user_modification = 1; // Adapter selon l'implémentation de l'auth

    const updatedCommentaire = await Commentaire.update(id, {
      contenu,
      note,
      utilisateur_id,
      annonce_id,
      user_modification,
    });

    if (!updatedCommentaire) {
      res.status(404).json({ message: 'Commentaire non trouvé.' });
      return;
    }

    res.status(200).json({
      message: 'Commentaire mis à jour avec succès.',
      commentaire: updatedCommentaire,
    });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({
      message: 'Erreur lors de la mise à jour du commentaire.',
      error: error.message,
    });
  }
};

const deleteCommentaire = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = parseInt(req.params.id, 10);
    const success = await Commentaire.delete(id);
    if (!success) {
      res.status(404).json({ message: 'Commentaire non trouvé.' });
      return;
    }
    res.status(200).json({ message: 'Commentaire supprimé avec succès.' });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({
      message: 'Erreur lors de la suppression du commentaire.',
      error: error.message,
    });
  }
};

export {
  getAllCommentaires,
  getCommentaireById,
  createCommentaire,
  updateCommentaire,
  deleteCommentaire,
};
