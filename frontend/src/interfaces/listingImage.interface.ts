export interface IListingImage {
    id?: number;
    listingId?: number;
    url: string;
    description: string;
    order: number;
    addedAt?: Date;
    createdAt?: Date;
    createdBy: number;
    updatedAt?: Date;
    updatedBy?: number;
}