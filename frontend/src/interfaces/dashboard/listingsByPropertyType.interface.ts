// Interface pour les listings par type de propriété
export interface ListingsByPropertyType {
    [date: string]: {
        [propertyType: string]: number;
    };
}