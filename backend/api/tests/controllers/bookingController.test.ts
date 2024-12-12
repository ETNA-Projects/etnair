// bookingController.test.ts
import { Request, Response } from 'express';
import { getBookings, createBooking, deleteBooking,getBookingById,getMyBookings,searchBookings,updateBooking } from '../../src/controllers/bookingController';
import { BookingService } from '../../src/services/BookingService';
import { error } from 'console';

jest.mock('../../src/services/BookingService');

const mockRequest = {} as Request;
const mockResponse = () => {
  const res = {} as Response;
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

describe('getBookings', () => {
  let req: Request;
  let res: Response;

  beforeEach(() => {
    req = mockRequest;
    res = mockResponse();
  });

  it("devrait retourner 200 et les données des réservations en cas de succès", async () => {
    const mockData = JSON.stringify([{ id: 1, name: 'Réservation de test' }]);
    (BookingService.prototype.getAllBookings as jest.Mock).mockResolvedValue(mockData);

    await getBookings(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(JSON.parse(mockData));
  });

  it("devrait retourner 500 et un message d'erreur si une erreur se produit", async () => {
    const mockError = new Error('Erreur de base de données');
    (BookingService.prototype.getAllBookings as jest.Mock).mockRejectedValue(mockError);

    await getBookings(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ message: 'Erreur lors de la récupération des réservations.', error: mockError.message });
  });


it("devrait gérer le cas où getAllBookings retourne un tableau vide", async () => {
    const emptyData = JSON.stringify([]);
    (BookingService.prototype.getAllBookings as jest.Mock).mockResolvedValue(emptyData);

    await getBookings(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith([]);
});

it("devrait gérer le cas où getAllBookings retourne null", async () => {
    const nullData = JSON.stringify(null);
    (BookingService.prototype.getAllBookings as jest.Mock).mockResolvedValue(nullData);

    await getBookings(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(null);
});

it("devrait gérer une erreur de parsing JSON", async () => {
    const invalidJson = "invalid json";
    (BookingService.prototype.getAllBookings as jest.Mock).mockResolvedValue(invalidJson);

    await getBookings(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
        message: 'Erreur lors de la récupération des réservations.'
    }));
});

describe('getBookingById', () => {
    let req: Request;
    let res: Response;

    beforeEach(() => {
        req = { params: { id: '1' } } as unknown as Request;
        res = mockResponse();
    });

    it("devrait retourner 200 et la réservation si elle existe", async () => {
        const mockData = JSON.stringify({ id: 1, name: 'Réservation test' });
        (BookingService.prototype.getBookingById as jest.Mock).mockResolvedValue(mockData);

        await getBookingById(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(JSON.parse(mockData));
    });

    it("devrait retourner 404 si la réservation n'existe pas", async () => {
        (BookingService.prototype.getBookingById as jest.Mock).mockResolvedValue(null);

        await getBookingById(req, res);

        expect(res.status).toHaveBeenCalledWith(404);
        expect(res.json).toHaveBeenCalledWith({ message: 'Réservation non trouvée.' });
    });
});

describe('createBooking', () => {
    let req: Request;
    let res: Response;

    beforeEach(() => {
        req = {
            body: {
                annonce_id: 1,
                user_id: 1,
                start_date: '2024-01-01',
                end_date: '2024-01-02',
                statut: 'pending'
            },
            user: { id: 1 }
        } as unknown as Request;
        res = mockResponse();
    });

    it("devrait créer une nouvelle réservation avec succès", async () => {
        const mockData = JSON.stringify({ id: 1, ...req.body });
        (BookingService.prototype.createReservation as jest.Mock).mockResolvedValue(mockData);

        await createBooking(req, res);

        expect(res.status).toHaveBeenCalledWith(201);
        expect(res.json).toHaveBeenCalledWith(JSON.parse(mockData));
    });
});

describe('updateBooking', () => {
    let req: Request;
    let res: Response;

    beforeEach(() => {
        req = {
            params: { id: '1' },
            body: {
                listing_id: 1,
                start_date: '2024-01-01',
                end_date: '2024-01-02',
                statut: 'confirmed'
            },
            user: { id: 1 }
        } as unknown as Request;
        res = mockResponse();
    });

    it("devrait mettre à jour la réservation avec succès", async () => {
        const mockData = JSON.stringify({ id: 1, ...req.body });
        (BookingService.prototype.updateBooking as jest.Mock).mockResolvedValue(mockData);

        await updateBooking(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(JSON.parse(mockData));
    });
});

describe('deleteBooking', () => {
    let req: Request;
    let res: Response;

    beforeEach(() => {
        req = { params: { id: '1' } } as unknown as Request;
        res = mockResponse();
    });

    it("devrait supprimer la réservation avec succès", async () => {
        (BookingService.prototype.deleteBooking as jest.Mock).mockResolvedValue(undefined);

        await deleteBooking(req, res);

        expect(res.status).toHaveBeenCalledWith(204);
    });
});

describe('searchBookings', () => {
    let req: Request;
    let res: Response;

    beforeEach(() => {
        req = {
            query: {
                query: 'test',
                page: '1',
                limit: '20',
                sortBy: 'start_date',
                order: 'asc',
                filters: '{}'
            }
        } as unknown as Request;
        res = mockResponse();
    });

    it("devrait rechercher les réservations avec succès", async () => {
        const mockData = JSON.stringify([{ id: 1, name: 'Réservation test' }]);
        (BookingService.prototype.searchBookingsWithFilters as jest.Mock).mockResolvedValue(mockData);

        await searchBookings(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(JSON.parse(mockData));
    });

    it("devrait retourner 500 et un message d'erreur si une erreur se produit", async () => {
        const mockError = new Error('Erreur de base de données');
        (BookingService.prototype.searchBookingsWithFilters as jest.Mock).mockRejectedValue(mockError);

        await searchBookings(req, res);

        expect(res.status).toHaveBeenCalledWith(500);
        expect(res.json).toHaveBeenCalledWith({ message: 'Erreur lors de la recherche des réservations.', error: mockError.message });
    });
});
});
