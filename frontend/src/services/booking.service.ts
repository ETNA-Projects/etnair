// bookingService.ts

import { IBooking } from '../interfaces/booking.interface';
import api from '../services/api';
import { API_ROUTES } from '../constants/routes';
import { Booking } from '@/models/booking.model';
import { Utils } from '@/utils/utils';

class BookingService {
  // Service pour récupérer toutes les réservations
  getBookings = async (): Promise<Booking[]> => {
    try {
      const response = await api.get<IBooking[]>(API_ROUTES.BOOKINGS);
      return response.data.map(Booking.fromJson);
    } catch (error: any) {
      console.error('Erreur dans le service getBookings:', error.message);
      throw new Error(
        error.response?.data?.message ||
          'Erreur lors de la récupération des réservations'
      );
    }
  };

  // Service pour récupérer une réservation par son ID
  getBookingById = async (id: string): Promise<Booking> => {
    try {
      const response = await api.get<IBooking>(
        API_ROUTES.BOOKING_BY_ID(id)
      );
      return Booking.fromJson(response.data);
    } catch (error: any) {
      console.error('Erreur dans le service getBookingById:', error.message);
      throw new Error(
        error.response?.data?.message ||
          'Erreur lors de la récupération de la réservation'
      );
    }
  };

  // Service pour créer une nouvelle réservation
  createBooking = async (
    booking: Booking
  ): Promise<Booking> => {
    try {
      const response = await api.post<IBooking>(
        API_ROUTES.CREATE_BOOKING,
        booking
      );
      return Booking.fromJson(response.data);
    } catch (error: any) {
      console.error('Erreur lors de la création de la réservation:', error.message);
      throw new Error(
        error.response?.data?.message ||
          'Erreur lors de la création de la réservation'
      );
    }
  };

  // Service pour mettre à jour une réservation
  updateBooking = async (id: string, booking: Booking): Promise<Booking> => {
    try {
      const response = await api.put<IBooking>(
        API_ROUTES.UPDATE_BOOKING(id),
        booking
      );
      return Booking.fromJson(response.data);
    } catch (error: any) {
      console.error('Erreur dans le service updateBooking:', error.message);
      throw new Error(
        error.response?.data?.message ||
          'Erreur lors de la mise à jour de la réservation'
      );
    }
  };

  // Service pour supprimer une réservation
  deleteBooking = async (id: string): Promise<Booking> => {
    try {
      const response = await api.delete<IBooking>(
        API_ROUTES.CANCEL_BOOKING(id)
      );
      return Booking.fromJson(response.data);
    } catch (error: any) {
      console.error('Erreur dans le service deleteBooking:', error.message);
      throw new Error(
        error.response?.data?.message ||
          'Erreur lors de la suppression de la réservation'
      );
    }
  };
/*
  // Service pour rechercher des réservations avec des filtres
  searchBookings = async (
    query: string = '',
    page: number = 1,
    limit: number = 10,
    sortBy: string = 'start_date',
    order: 'asc' | 'desc' = 'asc',
    filters: any = {}
  ): Promise<{
    data: Booking[];
    pagination: {
      total: number;
      totalPages: number;
      page: number;
      limit: number;
    };
  }> => {
    try {
      const response = await api.get(API_ROUTES.BOOKING_SEARCH, {
        params: { query, page, limit, sortBy, order, ...filters },
      });
      const { data, pagination } = response.data;
      if (Array.isArray(data)) {
        return {
          data: data.map(Booking.fromJson),
          pagination,
        };
      } else {
        throw new Error('Les données des réservations ne sont pas un tableau');
      }
    } catch (error: any) {
      console.error('Erreur dans le service searchBookings:', error.message);
      throw new Error(
        error.response?.data?.message ||
          'Erreur pendant la recherche des réservations'
      );
    }
  };*/

  // Service pour récupérer les réservations de l'utilisateur authentifié
  getMyBookings = async (): Promise<Booking[]> => {
    try {
      const response = await api.get<IBooking[]>(API_ROUTES.BOOKINGS);
      return response.data.map(Booking.fromJson);
    } catch (error: any) {
      console.error('Erreur dans le service getMyBookings:', error.message);
      throw new Error(
        error.response?.data?.message ||
          'Erreur lors de la récupération de vos réservations'
      );
    }
  };
}

export default new BookingService();