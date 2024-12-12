import { ListingStatus, PropertyType } from "@/types/enums";

export interface IListing {
    id: number;
    title: string;
    description: string;
    price: number;
    available_from: Date;
    available_until: Date;
    status: ListingStatus;
    created_at: Date;
    created_by: number;
    updated_at?: Date;
    updated_by?: number;
    address: string;
    city: string;
    country: string;
    property_type: PropertyType;
    area: number;
    capacity: number;
}