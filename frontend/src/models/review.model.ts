export class Review {
    constructor(
        public id: number,
        public content: string,
        public rating: number,
        public userId: number,
        public listingId: number,
        public createdAt: Date,
        public createdBy: number,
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
            new Date(data.created_at),
            data.created_by,
            data.updated_at ? new Date(data.updated_at) : undefined,
            data.updated_by
        );
    }
}