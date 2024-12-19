import { IBooking } from "@/interfaces/booking.interface";
import { BookingStatus } from "@/types/enums";

export class Booking implements IBooking {
    constructor(
        public id: number,
        public startDate: Date,
        public endDate: Date,
        public userId: number,
        public listingId: number,
        public status: BookingStatus,
        public bookingDate: Date,
        public createdAt: Date,
        public createdBy: number,
        public updatedAt?: Date,
        public updatedBy?: number
    ) { }

    static fromJson(data: any): Booking {
        return new Booking(
            data.id,
            new Date(data.start_date),
            new Date(data.end_date),
            data.user_id,
            data.listing_id,
            data.status,
            new Date(data.booking_date),
            new Date(data.created_at),
            data.created_by,
            data.updatedAt ? new Date(data.updatedAt) : undefined,
            data.updated_by
        );
    }
}