import { IBooking } from "@/interfaces/booking.interface";
import { BookingStatus } from "@/types/enums";

export class Booking implements IBooking {
    constructor(
        public id?: number,
        public startDate?: Date,
        public endDate?: Date,
        public userId?: number,
        public listingId?: number,
        public status?: BookingStatus,
        public bookingDate?: Date,
        public createdAt?: Date,
        public createdBy?: number,
        public updatedAt?: Date,
        public updatedBy?: number
    ) { }

    static fromJson(data: any): Booking {
        return new Booking(
            data.id,
            new Date(data.startDate),
            new Date(data.endDate),
            data.userId,
            data.listingId,
            data.status,
            new Date(data.bookingDate),
            new Date(data.createdAt),
            data.createdBy,
            data.updatedAt ? new Date(data.updatedAt) : undefined,
            data.updatedBy
        );
    }
}