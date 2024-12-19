import { BookingService } from "../../src/services/BookingService";
import { BookingRepository } from "../../src/repositories/BookingRepository";

jest.mock('../../src/repositories/BookingRepository');

const mockRepository = new BookingRepository();
const bookingService = new BookingService(mockRepository);

describe('BookingService', () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('getAllBookings', () => {
        it('devrait retourner toutes les réservations', async () => {
            const mockBookings = [{ id: 1 }, { id: 2 }];
            mockRepository.getAll = jest.fn().mockResolvedValue(mockBookings);

            const result = await bookingService.getAllBookings();

            expect(mockRepository.getAll).toHaveBeenCalled();
            expect(result).toEqual(mockBookings);
        });
    });

    describe('getBookingById', () => {
        it('devrait retourner une réservation par ID', async () => {
            const mockBooking = { id: 1 };
            mockRepository.getById = jest.fn().mockResolvedValue(mockBooking);

            const result = await bookingService.getBookingById(1);

            expect(mockRepository.getById).toHaveBeenCalledWith(1);
            expect(result).toEqual(mockBooking);
        });
    });

    describe('createReservation', () => {
        it('devrait créer une nouvelle réservation', async () => {
            const mockBooking = { id: 1 };
            const reservationData = {
                listing_id: 1,
                user_id: 1,
                start_date: new Date(),
                end_date: new Date(),
                status: 'confirmed' as 'confirmed',
                created_by: 1,
            };
            mockRepository.create = jest.fn().mockResolvedValue(mockBooking);

            const result = await bookingService.createReservation(
                reservationData.listing_id,
                reservationData.user_id,
                reservationData.start_date,
                reservationData.end_date,
                reservationData.status,
                reservationData.created_by
            );

            expect(mockRepository.create).toHaveBeenCalledWith(reservationData);
            expect(result).toEqual(mockBooking);
        });
    });

    describe('updateBooking', () => {
        it('devrait mettre à jour une réservation', async () => {
            const mockBooking = { id: 1 };
            const updateData = { status: 'cancelled' };
            mockRepository.update = jest.fn().mockResolvedValue(mockBooking);

            const result = await bookingService.updateBooking(1, updateData);

            expect(mockRepository.update).toHaveBeenCalledWith(1, updateData);
            expect(result).toEqual(mockBooking);
        });
    });

    describe('deleteBooking', () => {
        it('devrait supprimer une réservation', async () => {
            const mockBooking = { id: 1 };
            mockRepository.delete = jest.fn().mockResolvedValue(mockBooking);

            const result = await bookingService.deleteBooking(1);

            expect(mockRepository.delete).toHaveBeenCalledWith(1);
            expect(result).toEqual(mockBooking);
        });
    });

    describe('getMyBookings', () => {
        it('devrait retourner les réservations de l\'utilisateur', async () => {
            const mockBookings = [{ id: 1 }, { id: 2 }];
            mockRepository.getMyBookings = jest.fn().mockResolvedValue(mockBookings);

            const result = await bookingService.getMyBookings(1);

            expect(mockRepository.getMyBookings).toHaveBeenCalledWith(1);
            expect(result).toEqual(mockBookings);
        });
    });

    describe('searchBookingsWithFilters', () => {
        it('devrait rechercher des réservations avec des filtres', async () => {
            const mockBookings = [{ id: 1 }, { id: 2 }];
            const query = 'test';
            const page = 1;
            const limit = 10;
            const sortBy = 'date';
            const order = 'asc';
            const filters = {};
            mockRepository.searchWithFilters = jest.fn().mockResolvedValue(mockBookings);

            const result = await bookingService.searchBookingsWithFilters(query, page, limit, sortBy, order, filters);

            expect(mockRepository.searchWithFilters).toHaveBeenCalledWith(query, page, limit, sortBy, order, filters);
            expect(result).toEqual(mockBookings);
        });
    });
});