import { IAvailability } from "@/interfaces/availability.interface";
import { ListingStatus, PropertyType } from "./enums";
import { IListing } from "@/interfaces/listing.interface";

export class ListingCreationRequestDto {
    constructor(
        public title: string,
        public description: string,
        public price: number,
        public address: string,
        public city: string,
        public country: string,
        public propertytype: PropertyType,
        public area: number,
        public capacity: number,
        public availabilities: IAvailability[],
        public images: File[],
        public status: ListingStatus
    ) { }

    static fromJson(data: IListing): ListingCreationRequestDto {
        return new ListingCreationRequestDto(
            data.title,
            data.description,
            data.price,
            data.address,
            data.city,
            data.country,
            data.propertytype,
            data.area,
            data.capacity,
            data.availabilities,
            data.images as File[] || [],
            data.status
        );
    }
}