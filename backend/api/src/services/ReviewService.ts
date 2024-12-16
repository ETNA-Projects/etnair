import { ReviewRepository } from '../repositories/reviewRepository';

interface ReviewData {
    content: string;
    rating: number;
    listing_id: number;
    user_id: number;
    created_by: number;
}

interface UpdateReviewData {
    content?: string;
    rating?: number;
    listing_id?: number;
    modified_by: number;
}

export class ReviewService {
    private reviewRepository: ReviewRepository;
    constructor(reviewRepository: ReviewRepository) {
        this.reviewRepository = reviewRepository;
    }

    async getFilteredReviews({ page, limit, sort, order, filters }: { page: number; limit: number; sort: string; order: string; filters: any; }) {
        // Validation des valeurs numériques
        if (isNaN(page) || isNaN(limit)) {
            throw new Error('Les valeurs de page et de limite doivent être numériques.');
        }

        // Validation des valeurs de tri
        const validSortFields = ['content', 'rating', 'listing_id', 'user_id', 'created_by'];
        if (!validSortFields.includes(sort)) {
            throw new Error(`Le champ de tri doit être l'un des suivants: ${validSortFields.join(', ')}`);
        }

        // Validation de l'ordre de tri
        if (order !== 'asc' && order !== 'desc') {
            throw new Error("L'ordre de tri doit être 'asc' ou 'desc'.");
        }

        // Application des filtres
        const filterConditions: any = {};
        for (const key in filters) {
            if (filters.hasOwnProperty(key)) {
                filterConditions[key] = filters[key];
            }
        }

        // Appel au repository pour récupérer les avis filtrés
        return this.reviewRepository.getFiltered({ page, limit, sort, order, filters: filterConditions });
    }

    

    async createReview(data: ReviewData) {
        // Validation des champs requis
        const requiredFields = ['content', 'rating', 'listing_id', 'user_id', 'created_by'];

        const missingFields = requiredFields.filter(
            (field) => !data[field as keyof ReviewData]
        );

        if (missingFields.length > 0) {
            throw new Error(`Tous les champs sont requis: ${missingFields.join(', ')}`);
        }

        // Validation des valeurs numériques
        const parsedRating = typeof data.rating === 'string' ? parseFloat(data.rating) : data.rating;

        if (isNaN(parsedRating)) {
            throw new Error('La valeur de la note doit être numérique.');
        }

        data.rating = parsedRating;

        return this.reviewRepository.create(data);
    }

    async updateReview(id: number, data: UpdateReviewData) {
        // Validation des champs optionnels
        const updateData: any = {};

        if (data.content !== undefined) updateData.content = data.content;
        if (data.rating !== undefined) updateData.rating = data.rating;
        if (data.listing_id !== undefined) updateData.listing_id = data.listing_id;
        updateData.modified_by = data.modified_by;

        return this.reviewRepository.update(id, updateData);
    }

    async deleteReview(id: number) {
        return this.reviewRepository.delete(id);
    }

    async getAllReviews() {
        return this.reviewRepository.getAll();
    }

    async getReviewById(id: number) {
        return this.reviewRepository.getById(id);
    }

    async getReviewsByListingId(listingId: number, orderBy: string, order: 'asc' | 'desc') {
        return this.reviewRepository.getByListingId(listingId, orderBy, order);
    }
}

export default new ReviewService( new ReviewRepository() );
