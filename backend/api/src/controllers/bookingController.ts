import { Request, Response } from 'express';

import { BookingService } from '../services/BookingService';
import { BookingRepository } from '../repositories/BookingRepository';

const bookingService = new BookingService(new BookingRepository());
export const getBookings = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const bookings = await bookingService.getAllBookings();
    res.status(200).json(JSON.parse(bookings));
  } catch (error: any) {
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
    const { annonceId, userId, startDate, endDate, status } = req.body;

    const user = (req as any).user;
    const userCreation = user.id;

    const newReservation = await bookingService.createReservation(
      annonceId,
      userId,
      startDate,
      endDate,
      status,
      userCreation
    );
    res.status(201).json(JSON.parse(newReservation));
  } catch (error: any) {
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

    const user = (req as any).user;
    const { listingId, startDate, endDate, status } = data;
    data.updatedBy = user.id;
    data.updatedAt = new Date();
    const updatedReservation = await bookingService.updateBooking(id, {
      ...data,
      listingId,
      startDate,
      endDate,
      status,
    });

    res.status(200).json(JSON.parse(updatedReservation));
  } catch (error: any) {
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
    const userId = (req as any).user.id;
    const bookings = await bookingService.getMyBookings(userId);
    res.status(200).json(JSON.parse(bookings));
  } catch (error: any) {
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
      sortBy = 'startDate',
      order = 'asc',
      filters,
    } = req.query;

    const pageNumber = parseInt(page as string, 10);
    const limitNumber = parseInt(limit as string, 10);
    const sortOrder = order === 'desc' ? 'desc' : 'asc';

    var filterOptions = {};
    try {
      filterOptions =
        typeof filters === 'string' ? JSON.parse(filters) : {};
    }
    catch(error) {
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

    res.status(200).json(JSON.parse(bookings));
  } catch (error: any) {
    res.status(500).json({
      message: 'Erreur lors de la recherche des réservations.',
      error: error.message,
    });
  }
};
