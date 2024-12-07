import { Request, Response } from 'express';
import ReviewRepository from '../repositories/reviewRepository';

const getAllReviews = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const reviews = await ReviewRepository.getAll();
    res.status(200).json(reviews);
  } catch (error: any) {
    console.error(error);
    res.status(500).json({
      message: 'Erreur lors de la récupération des commentaires.',
      error: error.message,
    });
  }
};

const getReviewById = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = parseInt(req.params.id, 10);
    const review = await ReviewRepository.getById(id);
    if (!review) {
      res.status(404).json({ message: 'Commentaire non trouvé.' });
      return;
    }
    res.status(200).json(review);
  } catch (error: any) {
    console.error(error);
    res.status(500).json({
      message: 'Erreur lors de la récupération du commentaire.',
      error: error.message,
    });
  }
};

const createReview = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { content, rating, listing_id } = req.body;

    // Vérification des champs obligatoires
    if (!content || rating === undefined || !listing_id) {
      res.status(400).json({
        message:
          'Les champs contenu, note, user_id et annonce_id sont obligatoires.',
      });
      return;
    }

    const user = (req as any).user; // Récupérer l'utilisateur ajouté par le middleware
    const user_id = user.id;
  
   
  
    const newReview = await ReviewRepository.create({
      content,
      rating,
      user_id: user_id,
      listing_id,
      created_by: user_id,
    });

    res.status(201).json({
      message: 'Commentaire créé avec succès.',
      commentaire: newReview,
    });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({
      message: 'Erreur lors de la création du commentaire.',
      error: error.message,
    });
  }
};

const updateReview = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = parseInt(req.params.id, 10);
    const { content, rating, listing_id } = req.body;

    const user = (req as any).user; // Récupérer l'utilisateur ajouté par le middleware
    const user_id = user.id;

    const updatedReview = await ReviewRepository.update(id, {
      content,
      rating,
      listing_id,
      modified_by: user_id,
    });

    if (!updatedReview) {
      res.status(404).json({ message: 'Commentaire non trouvé.' });
      return;
    }

    res.status(200).json({
      message: 'Commentaire mis à jour avec succès.',
      commentaire: updatedReview,
    });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({
      message: 'Erreur lors de la mise à jour du commentaire.',
      error: error.message,
    });
  }
};

const deleteReview = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = parseInt(req.params.id, 10);
    const success = await ReviewRepository.delete(id);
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
  getAllReviews,
  getReviewById,
  createReview,
  updateReview,
  deleteReview,
};
