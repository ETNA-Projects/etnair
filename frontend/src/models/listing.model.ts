import { ListingStatus, PropertyType } from "../types/enums";

export class ListingModel {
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
        public updatedAt?: Date,
        public updatedBy?: number
    ) { }

    // Exemple d'une méthode enrichie
    formatPrice(): string {
        return `${this.price.toFixed(2)} €`;
    }

    isAvailableOn(date: Date): boolean {
        return date >= this.availableFrom && date <= this.availableUntil;
    }
}
