export interface IAvailability {
    id?: number | null;
    startDate: Date;
    endDate: Date | null;
    listingId?: number;
    createdAt?: Date;
    createdBy?: number;
    updatedAt?: Date;
    updatedBy?: number;
}