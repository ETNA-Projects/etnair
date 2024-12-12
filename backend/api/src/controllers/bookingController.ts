import { Request, Response } from 'express';

import { BookingService } from '../services/BookingService';

const bookingService = new BookingService();
export const getBookings = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const bookings = await bookingService.getAllBookings();
    res.status(200).json(JSON.parse(bookings));
  } catch (error: any) {
    console.error(error);
    res.status(500).json({
      message: 'Erreur lors de la récupération des réservations.',
      error: error.message,
    });
  }
};

export const getBookingById = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = parseInt(req.params.id, 10);
    const reservation = await bookingService.getBookingById(id);
    if (!reservation) {
      res.status(404).json({ message: 'Réservation non trouvée.' });
      return;
    }
    res.status(200).json(JSON.parse(reservation));
  } catch (error: any) {
    console.error(error);
    res.status(500).json({
      message: 'Erreur lors de la récupération de la réservation.',
      error: error.message,
    });
  }
};

export const createBooking = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { annonce_id, user_id, start_date, end_date, statut } = req.body;

    const user = (req as any).user; // Récupérer l'utilisateur ajouté par le middleware
    const user_creation = user.id;

    const newReservation = await bookingService.createReservation(
      annonce_id,
      user_id,
      start_date,
      end_date,
      statut,
      user_creation
    );
    res.status(201).json(JSON.parse(newReservation));
  } catch (error: any) {
    console.error(error);
    res.status(500).json({
      message: 'Erreur lors de la création de la réservation.',
      error: error.message,
    });
  }
};

export const updateBooking = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = parseInt(req.params.id, 10);
    const data = req.body;

    // Vérification du statut de réservation
    const user = (req as any).user; // Récupérer l'utilisateur ajouté par le middleware
    const { listing_id, start_date, end_date, statut } = data;
    data.updated_by = user.id;
    data.updated_at = new Date();
    const updatedReservation = await bookingService.updateBooking(id, {
      ...data,
      listing_id,
      start_date,
      end_date,
      statut,
    });

    res.status(200).json(JSON.parse(updatedReservation));
  } catch (error: any) {
    console.error(error);
    res.status(500).json({
      message: 'Erreur lors de la mise à jour de la réservation.',
      error: error.message,
    });
  }
};

export const deleteBooking = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = parseInt(req.params.id, 10);
    await bookingService.deleteBooking(id);
    res.status(204).json({ message: 'Réservation supprimée avec succès.' });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({
      message: 'Erreur lors de la suppression de la réservation.',
      error: error.message,
    });
  }
};

export const getMyBookings = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const user_id = (req as any).user.id;
    const bookings = await bookingService.getMyBookings(user_id);
    res.status(200).json(JSON.parse(bookings));
  } catch (error: any) {
    console.error(error);
    res.status(500).json({
      message: 'Erreur lors de la récupération de vos réservations.',
      error: error.message,
    });
  }
};

export const searchBookings = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const {
      query,
      page = 1,
      limit = 20,
      sortBy = 'start_date',
      order = 'asc',
      filters,
    } = req.query;

    const pageNumber = parseInt(page as string, 10);
    const limitNumber = parseInt(limit as string, 10);
    const sortOrder = order === 'desc' ? 'desc' : 'asc';

    // Valider les paramètres
    var filterOptions = {};
    try{
      filterOptions =
      typeof filters === 'string' ? JSON.parse(filters) : {};
    }
    catch(error){
      console.error(error);
    }
    
    const searchQuery = typeof query === 'string' ? query : '';

    const bookings = await bookingService.searchBookingsWithFilters(
      searchQuery,
      pageNumber,
      limitNumber,
      sortBy as string,
      sortOrder,
      filterOptions
    );

    // Envoyer la réponse
    res.status(200).json(JSON.parse(bookings));
  } catch (error: any) {
    console.error(error);
    res.status(500).json({
      message: 'Erreur lors de la recherche des réservations.',
      error: error.message,
    });
  }
};
