import { Request, Response } from 'express';
import ReviewService from '../services/ReviewService';

const getAllReviews = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const reviews = await ReviewService.getAllReviews();
    res.status(200).json(reviews);
  } catch (error: any) {
    console.error(error);
    res.status(500).json({
      message: 'Erreur lors de la récupération des commentaires.',
      error: error.message,
    });
  }
};

const getFilteredReviews = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { page = 1, limit = 10, sort = 'created_by', order = 'desc', rating, listing_id } = req.query;

    const filters: any = {};
    if (rating) filters.rating = parseInt(rating as string, 10);
    if (listing_id) filters.listing_id = parseInt(listing_id as string, 10);

    const reviews = await ReviewService.getFilteredReviews({
      page: parseInt(page as string, 10),
      limit: parseInt(limit as string, 10),
      sort: sort as string,
      order: order as string,
      filters,
    });

    res.status(200).json(reviews);
  } catch (error: any) {
    console.error(error);
    res.status(500).json({
      message: 'Erreur lors de la récupération des commentaires filtrés.',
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
    const review = await ReviewService.getReviewById(id);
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

    const newReview = await ReviewService.createReview({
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

    const updatedReview = await ReviewService.updateReview(id, {
      content,
      rating,
      listing_id,
      updated_by: user_id,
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
    const success = await ReviewService.deleteReview(id);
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
  getFilteredReviews,
  getAllReviews,
  getReviewById,
  createReview,
  updateReview,
  deleteReview,
};
