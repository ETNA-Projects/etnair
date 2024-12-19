import { ListingStatus, PropertyType } from "@/types/enums";
import { IAvailability } from "./availability.interface";
import { IListingImage } from "./listingImage.interface";

export interface IListing {
    id?: number;
    title: string;
    description: string;
    price: number;
    status: ListingStatus;
    address: string;
    city: string;
    country: string;
    propertyType: PropertyType;
    area: number;
    capacity: number;
    availabilities: IAvailability[];
    images?: IListingImage[] | File[];
    createdAt?: Date;
    createdBy?: number;
    updatedAt?: Date;
    updatedBy?: number;
}