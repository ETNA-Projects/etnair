import { ListingService } from "../../src/services/ListingService";
import { ListingRepository } from "../../src/repositories/listingRepository";
import { start } from "repl";

jest.mock('../../src/repositories/listingRepository');

const mockRepository = new ListingRepository();
const listingService = new ListingService(mockRepository);

describe('ListingService', () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('getMyListings', () => {
        it('devrait retourner toutes les annonces de l\'utilisateur', async () => {
            const mockListings = [{ id: 1 }, { id: 2 }];
            mockRepository.getByUserId = jest.fn().mockResolvedValue(mockListings);

            const result = await listingService.getMyListings(1);

            expect(mockRepository.getByUserId).toHaveBeenCalledWith(1);
            expect(result).toEqual(mockListings);
        });
    });

    describe('createListing', () => {
        it('devrait créer une nouvelle annonce', async () => {
            const mockListing = { id: 1 };
            const listingData=  {
                title: 'Test Listing',
                description: 'Test Description',
                price: 100,
                address: 'Test Address',
                city: 'Test City',
                country: 'Test Country',
                property_type: 'house' as 'house',
                area: 100,
                capacity: 4,
                status: 'published' as 'published',
                user_id: 1,
                created_by: 1,
                images: [{ url: 'test.jpg', order: 1 }],
                availabilities: [{ start_date: new Date(), end_date: new Date() }]
            };
            mockRepository.create = jest.fn().mockResolvedValue(mockListing);

            const result = await listingService.createListing(listingData);

            expect(mockRepository.create).toHaveBeenCalledWith({
                ...listingData,
                user_id: listingData.created_by,
            });
            expect(result).toEqual(mockListing);
        });
    });

    describe('getAllListing', () => {
        it('devrait retourner toutes les annonces', async () => {
            const mockListings = [{ id: 1 }, { id: 2 }];
            mockRepository.getAll = jest.fn().mockResolvedValue(mockListings);

            const result = await listingService.getAllListing();

            expect(mockRepository.getAll).toHaveBeenCalled();
            expect(result).toEqual(mockListings);
        });
    });

    describe('updateListing', () => {
        it('devrait mettre à jour une annonce', async () => {
            const mockListing = { id: 1 };
            mockRepository.getById = jest.fn().mockResolvedValue(mockListing);

            const updateData = {
                title: 'Updated Listing',            
                description: 'Updated Description',            
                price: 150,            
                address: 'Updated Address',            
                city: 'Updated City',            
                country: 'Updated Country',            
                property_type: 'apartment' as 'apartment',            
                area: 120,            
                capacity: 5,            
                status: 'draft' as 'draft',            
                user_id: 1,            
                created_by: 1,            
                start_date: new Date(),            
                end_date: new Date(),     
                images: [], // Add an empty array for images     
            };
            
            mockRepository.update = jest.fn().mockResolvedValue(mockListing);

            const result = await listingService.updateListing(1, updateData);
            expect(result).toEqual(mockListing);
        });
    });

    describe('getListingById', () => {
        it('devrait retourner une annonce par ID', async () => {
            const mockListing = { id: 1 };
            mockRepository.getById = jest.fn().mockResolvedValue(mockListing);

            const result = await listingService.getListingById(1);

            expect(mockRepository.getById).toHaveBeenCalledWith(1);
            expect(result).toEqual(mockListing);
        });
    });

    describe('deleteListing', () => {
        it('devrait supprimer une annonce', async () => {
            const mockListing = { id: 1 };
            mockRepository.delete = jest.fn().mockResolvedValue(mockListing);

            const result = await listingService.deleteListing(1);

            expect(mockRepository.delete).toHaveBeenCalledWith(1);
            expect(result).toEqual(mockListing);
        });
    });

    describe('searchWithFilters', () => {
        it('devrait rechercher des annonces avec des filtres', async () => {
            const mockListings = [{ id: 1 }, { id: 2 }];
            const location = 'Test City';
            const startDate = '2023-01-01';
            const endDate = '2023-12-31';
            const page = 1;
            const limit = 10;
            const orderBy = 'price';
            const order = 'asc';
            mockRepository.searchWithFilters = jest.fn().mockResolvedValue(mockListings);

            const result = await listingService.searchWithFilters(location, startDate, endDate, page, limit, orderBy, order);

            expect(mockRepository.searchWithFilters).toHaveBeenCalledWith(location, startDate, endDate, page, limit, orderBy, order);
            expect(result).toEqual(mockListings);
        });
    });

    describe('addImageToListing', () => {
        it('devrait ajouter une image à une annonce', async () => {
            const mockListing = { id: 1 };
            const file = { filename: 'test.jpg' } as Express.Multer.File;
            mockRepository.addImage = jest.fn().mockResolvedValue(mockListing);

            const result = await listingService.addImageToListing(1, file, 1);

            expect(mockRepository.addImage).toHaveBeenCalledWith(1, {
                url: `/uploads/listings/${file.filename}`,
                description: '',
                order: 1,
            }, 1);
            expect(result).toEqual(mockListing);
        });
    });

    describe('deleteImageFromBien', () => {
        it('devrait supprimer une image d\'une annonce', async () => {
            const mockListing = { id: 1 };
            mockRepository.deleteImage = jest.fn().mockResolvedValue(mockListing);

            const result = await listingService.deleteImageFromBien(1, 1);

            expect(mockRepository.deleteImage).toHaveBeenCalledWith(1, 1);
            expect(result).toEqual(mockListing);
        });
    });
});