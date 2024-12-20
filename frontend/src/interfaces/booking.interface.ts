import { BookingStatus } from "@/types/enums";

export interface IBooking {
    id?: number;
    startDate?: Date;
    endDate?: Date;
    userId?: number;
    listingId?: number;
    status?: BookingStatus;
    bookingDate?: Date;
    createdAt?: Date;
    createdBy?: number;
    updatedAt?: Date;
    updatedBy?: number;
}