import { ReviewService } from "../../src/services/ReviewService";
import { ReviewRepository } from "../../src/repositories/reviewRepository";

jest.mock('../../src/repositories/ReviewRepository');

const mockRepository = new ReviewRepository();
const reviewService = new ReviewService(mockRepository);

describe('ReviewService', () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('getFilteredReviews', () => {
        it('devrait retourner les avis filtrés', async () => {
            const mockReviews = [{ id: 1 }, { id: 2 }];
            const filters = { rating: 5 };
            mockRepository.getFiltered = jest.fn().mockResolvedValue(mockReviews);

            const result = await reviewService.getFilteredReviews({ page: 1, limit: 10, sort: 'rating', order: 'asc', filters });
            console.log(result);
            expect(mockRepository.getFiltered).toHaveBeenCalledWith({ page: 1, limit: 10, sort: 'rating', order: 'asc', filters });
            expect(result).toEqual(mockReviews);
        });
    });

    describe('createReview', () => {
        it('devrait créer un nouvel avis', async () => {
            const mockReview = { id: 1 };
            const reviewData = {
                content: 'Great place!',
                rating: 5,
                listing_id: 1,
                user_id: 1,
                created_by: 1,
            };
            mockRepository.create = jest.fn().mockResolvedValue(mockReview);

            const result = await reviewService.createReview(reviewData);

            expect(mockRepository.create).toHaveBeenCalledWith(reviewData);
            expect(result).toEqual(mockReview);
        });
    });

    describe('updateReview', () => {
        it('devrait mettre à jour un avis', async () => {
            const mockReview = { id: 1 };
            const updateData = { content: 'Updated review', rating: 4, modified_by: 1 };
            mockRepository.update = jest.fn().mockResolvedValue(mockReview);

            const result = await reviewService.updateReview(1, updateData);

            expect(mockRepository.update).toHaveBeenCalledWith(1, updateData);
            expect(result).toEqual(mockReview);
        });
    });

    describe('deleteReview', () => {
        it('devrait supprimer un avis', async () => {
            const mockReview = { id: 1 };
            mockRepository.delete = jest.fn().mockResolvedValue(mockReview);

            const result = await reviewService.deleteReview(1);

            expect(mockRepository.delete).toHaveBeenCalledWith(1);
            expect(result).toEqual(mockReview);
        });
    });

    describe('getAllReviews', () => {
        it('devrait retourner tous les avis', async () => {
            const mockReviews = [{ id: 1 }, { id: 2 }];
            mockRepository.getAll = jest.fn().mockResolvedValue(mockReviews);

            const result = await reviewService.getAllReviews();

            expect(mockRepository.getAll).toHaveBeenCalled();
            expect(result).toEqual(mockReviews);
        });
    });

    describe('getReviewById', () => {
        it('devrait retourner un avis par ID', async () => {
            const mockReview = { id: 1 };
            mockRepository.getById = jest.fn().mockResolvedValue(mockReview);

            const result = await reviewService.getReviewById(1);

            expect(mockRepository.getById).toHaveBeenCalledWith(1);
            expect(result).toEqual(mockReview);
        });
    });

    describe('getReviewsByListingId', () => {
        it('devrait retourner les avis par ID de listing', async () => {
            const mockReviews = [{ id: 1 }, { id: 2 }];
            mockRepository.getByListingId = jest.fn().mockResolvedValue(mockReviews);

            const result = await reviewService.getReviewsByListingId(1, 'rating', 'asc');

            expect(mockRepository.getByListingId).toHaveBeenCalledWith(1, 'rating', 'asc');
            expect(result).toEqual(mockReviews);
        });
    });
});