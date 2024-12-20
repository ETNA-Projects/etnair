import { IAvailability } from "@/interfaces/availability.interface";

export class Availability implements IAvailability {
    constructor(
        public id: number,
        public startDate: Date,
        public endDate: Date | null,
        public listingId?: number,
        public createdAt?: Date,
        public createdBy?: number,
        public updatedAt?: Date,
        public updatedBy?: number
    ) { }

    fromJSON(data: IAvailability): Availability {
        return new Availability(
            data.id,
            new Date(data.startDate),
            data.endDate ? new Date(data.endDate) : null,
            data.listingId,
            data.createdAt,
            data.createdBy,
            data.updatedAt,
            data.updatedBy
        );
    }
}