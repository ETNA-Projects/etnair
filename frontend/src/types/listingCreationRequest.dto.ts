import { IAvailability } from "@/interfaces/availability.interface";
import { ListingStatus } from "./enums";
import { IListing } from "@/interfaces/listing.interface";
import { IListingImage } from "@/interfaces/listingImage.interface";

export class ListingCreationRequestDto {
    constructor(
        public title: string,
        public description: string,
        public price: number,
        public address: string,
        public city: string,
        public country: string,
        public propertyType: string,
        public area: number,
        public capacity: number,
        public availabilities: IAvailability[],
        public images: IListingImage[],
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
            data.propertyType,
            data.area,
            data.capacity,
            data.availabilities,
            data.images || [] as IListingImage[],
            data.status
        );
    }
}