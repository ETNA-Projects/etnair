import { ListingStatus, PropertyType } from "../types/enums";

export class Listing {
    constructor(
        public id: number,
        public title: string,
        public description: string,
        public price: number,
        public availableFrom: Date,
        public availableUntil: Date,
        public status: ListingStatus,
        public address: string,
        public city: string,
        public country: string,
        public propertyType: PropertyType,
        public area: number,
        public capacity: number,
        public createdAt: Date,
        public createdBy: number,
        public updatedAt?: Date, // à voir pour mettre --> updatedAt: Date | null = null,
        public updatedBy?: number
    ) { }

    // Exemple d'une méthode enrichie
    formatPrice(): string {
        return `${this.price} €`; // `this.price` doit être un `number`
    }

    isAvailableOn(date: Date): boolean {
        return date >= this.availableFrom && date <= this.availableUntil;
    }

    // Méthode statique pour mapper un objet JSON en instance de ListingImpl
    static fromJson(data: any): Listing {
        return new Listing(
            data.id,
            data.title,
            data.description,
            data.price,
            new Date(data.availableFrom),
            new Date(data.availableUntil),
            data.status,
            data.address,
            data.city,
            data.country,
            data.propertyType,
            data.area,
            data.capacity,
            new Date(data.createdAt),
            data.createdBy,
            data.updatedAt ? new Date(data.updatedAt) : undefined,
            data.updatedBy
        );
    }
}
