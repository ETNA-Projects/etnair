import { Request, Response } from 'express';
import { getListings, getListingById, getMyListings, createListing, updateListing, deleteListing, searchListings, getReviewsByListingId } from '../../src/controllers/listingController';
import { ListingService } from '../../src/services/ListingService';

jest.mock('../../src/services/ListingService');

const mockRequest = {} as Request;
const mockResponse = () => {
    const res = {} as Response;
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res;
};

describe('getListings', () => {
    let req: Request;
    let res: Response;

    beforeEach(() => {
        req = mockRequest;
        res = mockResponse();
    });

    it("devrait retourner 200 et les annonces en cas de succès", async () => {
        const mockData = [{ id: 1, title: 'Annonce de test' }];
        (ListingService.prototype.getAllListing as jest.Mock).mockResolvedValue(mockData);

        await getListings(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(mockData);
    });

    it("devrait retourner 500 et un message d'erreur si une erreur se produit", async () => {
        const mockError = new Error('Erreur de base de données');
        (ListingService.prototype.getAllListing as jest.Mock).mockRejectedValue(mockError);

        await getListings(req, res);

        expect(res.status).toHaveBeenCalledWith(500);
        expect(res.json).toHaveBeenCalledWith({ error: 'Erreur de récupération des annonces' });
    });
});

describe('getListingById', () => {
    let req: Request;
    let res: Response;

    beforeEach(() => {
        req = { params: { id: '1' } } as unknown as Request;
        res = mockResponse();
    });

    it("devrait retourner 200 et l'annonce si elle existe", async () => {
        const mockData = { id: 1, title: 'Annonce de test' };
        (ListingService.prototype.getListingById as jest.Mock).mockResolvedValue(mockData);

        await getListingById(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(mockData);
    });

    it("devrait retourner 404 si l'annonce n'existe pas", async () => {
        (ListingService.prototype.getListingById as jest.Mock).mockResolvedValue(null);

        await getListingById(req, res);

        expect(res.status).toHaveBeenCalledWith(404);
        expect(res.json).toHaveBeenCalledWith({ error: 'Annonce non trouvée' });
    });
});

describe('getMyListings', () => {
    let req: Request;
    let res: Response;

    beforeEach(() => {
        req = { user: { id: 1 } } as unknown as Request;
        res = mockResponse();
    });

    it("devrait retourner 200 et les annonces de l'utilisateur", async () => {
        const mockData = [{ id: 1, title: 'Annonce de test' }];
        (ListingService.prototype.getMyListings as jest.Mock).mockResolvedValue(mockData);

        await getMyListings(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(mockData);
    });

    it("devrait retourner 401 si l'utilisateur n'est pas authentifié", async () => {
        req = {} as Request;

        await getMyListings(req, res);

        expect(res.status).toHaveBeenCalledWith(401);
        expect(res.json).toHaveBeenCalledWith({ error: 'Utilisateur non authentifié' });
    });
});

describe('createListing', () => {
    let req: Request;
    let res: Response;

    beforeEach(() => {
        req = {
            body: {
                title: 'Nouvelle annonce',
                description: 'Description de test',
                price: 100,
                address: 'Adresse de test',
                city: 'Ville de test',
                country: 'Pays de test',
                property_type: 'house',
                area: 100,
                capacity: 4,
                status: 'available',
                created_by: 1,
                images: [],
                availabilities: []
            },
            user: { id: 1 },
            files: []
        } as unknown as Request;
        res = mockResponse();
    });

    it("devrait créer une nouvelle annonce avec succès", async () => {
        const mockData = { id: 1, ...req.body };
        (ListingService.prototype.createListing as jest.Mock).mockResolvedValue(mockData);

        await createListing(req, res);

        expect(res.status).toHaveBeenCalledWith(201);
        expect(res.json).toHaveBeenCalledWith(mockData);
    });

    it("devrait retourner 401 si l'utilisateur n'est pas authentifié", async () => {
        req = { body: req.body, files: req.files } as unknown as Request;

        await createListing(req, res);

        expect(res.status).toHaveBeenCalledWith(401);
        expect(res.json).toHaveBeenCalledWith({ error: 'Utilisateur non authentifié' });
    });
});

describe('updateListing', () => {
    let req: Request;
    let res: Response;

    beforeEach(() => {
        req = {
            params: { id: '1' },
            body: {
                title: 'Annonce mise à jour',
                description: 'Description mise à jour',
                price: 150,
                address: 'Adresse mise à jour',
                city: 'Ville mise à jour',
                country: 'Pays mis à jour',
                property_type: 'apartment',
                area: 120,
                capacity: 5,
                status: 'available',
                images: [],
                availabilities: []
            },
            user: { id: 1 },
            files: []
        } as unknown as Request;
        res = mockResponse();
    });

    it("devrait mettre à jour l'annonce avec succès", async () => {
        const mockData = { id: 2, ...req.body };
        (ListingService.prototype.getListingById as jest.Mock).mockResolvedValue(mockData);
        (ListingService.prototype.updateListing as jest.Mock).mockResolvedValue(mockData);

        await updateListing(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(mockData);
    });

    it("devrait retourner 404 si l'annonce n'existe pas", async () => {
        (ListingService.prototype.getListingById as jest.Mock).mockResolvedValue(null);
        (ListingService.prototype.updateListing as jest.Mock).mockResolvedValue(null);

        await updateListing(req, res);

        expect(res.status).toHaveBeenCalledWith(404);
        expect(res.json).toHaveBeenCalledWith({ error: 'Annonce non trouvée' });
    });

    it("devrait retourner 401 si l'utilisateur n'est pas authentifié", async () => {
        req = { params: req.params, body: req.body, files: req.files } as unknown as Request;

        await updateListing(req, res);

        expect(res.status).toHaveBeenCalledWith(401);
        expect(res.json).toHaveBeenCalledWith({ error: 'Utilisateur non authentifié' });
    });
});

describe('deleteListing', () => {
    let req: Request;
    let res: Response;

    beforeEach(() => {
        req = { params: { id: '1' } } as unknown as Request;
        res = mockResponse();
    });

    it("devrait supprimer l'annonce avec succès", async () => {
        (ListingService.prototype.deleteListing as jest.Mock).mockResolvedValue(undefined);

        await deleteListing(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({ message: 'Annonce supprimée avec succès' });
    });

    it("devrait retourner 500 et un message d'erreur si une erreur se produit", async () => {
        const mockError = new Error('Erreur de base de données');
        (ListingService.prototype.deleteListing as jest.Mock).mockRejectedValue(mockError);

        await deleteListing(req, res);

        expect(res.status).toHaveBeenCalledWith(500);
        expect(res.json).toHaveBeenCalledWith({ error: "Erreur lors de la suppression de l'annonce" });
    });
});

describe('searchListings', () => {
    let req: Request;
    let res: Response;

    beforeEach(() => {
        req = {
            query: {
                location: 'Paris',
                startDate: '2024-01-01',
                endDate: '2024-01-02',
                page: '1',
                limit: '20',
                orderBy: 'created_at',
                order: 'desc'
            }
        } as unknown as Request;
        res = mockResponse();
    });

    it("devrait rechercher les annonces avec succès", async () => {
        const mockData = [{ id: 1, title: 'Annonce de test' }];
        (ListingService.prototype.searchWithFilters as jest.Mock).mockResolvedValue(mockData);

        await searchListings(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(mockData);
    });

    it("devrait retourner 500 et un message d'erreur si une erreur se produit", async () => {
        const mockError = new Error('Erreur de base de données');
        (ListingService.prototype.searchWithFilters as jest.Mock).mockRejectedValue(mockError);

        await searchListings(req, res);

        expect(res.status).toHaveBeenCalledWith(500);
        expect(res.json).toHaveBeenCalledWith({ error: 'Erreur lors de la recherche des annonces avec filtres' });
    });
});
