import { IReview } from "@/interfaces/review.interface";

export class Review implements IReview {
    constructor(
        public id: number,
        public content: string,
        public rating: number,
        public userId?: number,
        public listingId?: number,
        public createdAt?: Date,
        public createdBy?: number,
        public updatedAt?: Date,
        public updatedBy?: number
    ) { }

    static fromJson(data: any): Review {
        return new Review(
            data.id,
            data.content,
            data.rating,
            data.user_id,
            data.listing_id,
            data.createdAt ? new Date(data.createdAt) : undefined,
            data.created_by,
            data.updated_at ? new Date(data.updatedAt) : undefined,
            data.updated_by
        );
    }
}