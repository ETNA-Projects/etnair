export interface IReview {
    id: number;
    content: string;
    rating: number;
    userId?: number;
    listingId?: number;
    createdAt?: Date;
    createdBy?: number;
    updatedAt?: Date;
    updatedBy?: number;
}