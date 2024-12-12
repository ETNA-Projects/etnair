import { Request, Response } from 'express';

interface CustomRequest extends Request {
    user?: { id: number };
}
import { getAllReviews, getFilteredReviews, getReviewById, createReview, updateReview, deleteReview } from '../../src/controllers/reviewController';
import ReviewService from '../../src/services/ReviewService';

jest.mock('../../src/services/ReviewService');

const mockRequest = {} as Request;
const mockResponse = () => {
    const res = {} as Response;
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res;
};

describe('ReviewController', () => {
    let req: CustomRequest;
    let res: Response;

    beforeEach(() => {
        req = mockRequest;
        res = mockResponse();
    });

    describe('getAllReviews', () => {
        it('should return 200 and all reviews on success', async () => {
            const mockData = [{ id: 1, content: 'Great place!' }];
            (ReviewService.getAllReviews as jest.Mock).mockResolvedValue(mockData);

            await getAllReviews(req, res);

            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith(mockData);
        });

        it('should return 500 and an error message on failure', async () => {
            const mockError = new Error('Database error');
            (ReviewService.getAllReviews as jest.Mock).mockRejectedValue(mockError);

            await getAllReviews(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({
                message: 'Erreur lors de la récupération des commentaires.',
                error: mockError.message,
            });
        });
    });

    describe('getFilteredReviews', () => {
        beforeEach(() => {
            req.query = { page: '1', limit: '20', sort: 'created_by', order: 'desc' };
        });

        it('should return 200 and filtered reviews on success', async () => {
            const mockData = [{ id: 1, content: 'Great place!' }];
            (ReviewService.getFilteredReviews as jest.Mock).mockResolvedValue(mockData);

            await getFilteredReviews(req, res);

            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith(mockData);
        });

        it('should return 500 and an error message on failure', async () => {
            const mockError = new Error('Database error');
            (ReviewService.getFilteredReviews as jest.Mock).mockRejectedValue(mockError);

            await getFilteredReviews(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({
                message: 'Erreur lors de la récupération des commentaires filtrés.',
                error: mockError.message,
            });
        });
    });

    describe('getReviewById', () => {
        beforeEach(() => {
            req.params = { id: '1' };
        });

        it('should return 200 and the review if it exists', async () => {
            const mockData = { id: 1, content: 'Great place!' };
            (ReviewService.getReviewById as jest.Mock).mockResolvedValue(mockData);

            await getReviewById(req, res);

            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith(mockData);
        });

        it('should return 404 if the review does not exist', async () => {
            (ReviewService.getReviewById as jest.Mock).mockResolvedValue(null);

            await getReviewById(req, res);

            expect(res.status).toHaveBeenCalledWith(404);
            expect(res.json).toHaveBeenCalledWith({ message: 'Commentaire non trouvé.' });
        });

        it('should return 500 and an error message on failure', async () => {
            const mockError = new Error('Database error');
            (ReviewService.getReviewById as jest.Mock).mockRejectedValue(mockError);

            await getReviewById(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({
                message: 'Erreur lors de la récupération du commentaire.',
                error: mockError.message,
            });
        });
    });

    describe('createReview', () => {
        beforeEach(() => {
            req.body = { content: 'Great place!', rating: 5, listing_id: 1 };
            req.user = { id: 1 } as any;
        });

        it('should create a new review successfully', async () => {
            const mockData = { id: 1, ...req.body, user_id: 1, created_by: 1 };
            (ReviewService.createReview as jest.Mock).mockResolvedValue(mockData);

            await createReview(req, res);

            expect(res.status).toHaveBeenCalledWith(201);
            expect(res.json).toHaveBeenCalledWith({
                message: 'Commentaire créé avec succès.',
                commentaire: mockData,
            });
        });

        it('should return 400 if required fields are missing', async () => {
            req.body = { content: 'Great place!', rating: 5 };
            await createReview(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith({
                message: 'Les champs contenu, note, user_id et annonce_id sont obligatoires.',
            });
        });

        it('should return 500 and an error message on failure', async () => {
            const mockError = new Error('Database error');
            (ReviewService.createReview as jest.Mock).mockRejectedValue(mockError);

            await createReview(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({
                message: 'Erreur lors de la création du commentaire.',
                error: mockError.message,
            });
        });
    });

    describe('updateReview', () => {
        beforeEach(() => {
            req.params = { id: '1' };
            req.body = { content: 'Updated review', rating: 4 };
            req.user = { id: 1 } as any;
        });

        it('should update the review successfully', async () => {
            const mockData = { id: 1, ...req.body, modified_by: 1 };
            (ReviewService.updateReview as jest.Mock).mockResolvedValue(mockData);

            await updateReview(req, res);

            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith({
                message: 'Commentaire mis à jour avec succès.',
                commentaire: mockData,
            });
        });

        it('should return 404 if the review does not exist', async () => {
            (ReviewService.updateReview as jest.Mock).mockResolvedValue(null);

            await updateReview(req, res);

            expect(res.status).toHaveBeenCalledWith(404);
            expect(res.json).toHaveBeenCalledWith({ message: 'Commentaire non trouvé.' });
        });

        it('should return 500 and an error message on failure', async () => {
            const mockError = new Error('Database error');
            (ReviewService.updateReview as jest.Mock).mockRejectedValue(mockError);

            await updateReview(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({
                message: 'Erreur lors de la mise à jour du commentaire.',
                error: mockError.message,
            });
        });
    });

    describe('deleteReview', () => {
        beforeEach(() => {
            req.params = { id: '1' };
        });

        it('should delete the review successfully', async () => {
            (ReviewService.deleteReview as jest.Mock).mockResolvedValue(true);

            await deleteReview(req, res);

            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith({ message: 'Commentaire supprimé avec succès.' });
        });

        it('should return 404 if the review does not exist', async () => {
            (ReviewService.deleteReview as jest.Mock).mockResolvedValue(false);

            await deleteReview(req, res);

            expect(res.status).toHaveBeenCalledWith(404);
            expect(res.json).toHaveBeenCalledWith({ message: 'Commentaire non trouvé.' });
        });

        it('should return 500 and an error message on failure', async () => {
            const mockError = new Error('Database error');
            (ReviewService.deleteReview as jest.Mock).mockRejectedValue(mockError);

            await deleteReview(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({
                message: 'Erreur lors de la suppression du commentaire.',
                error: mockError.message,
            });
        });
    });
});