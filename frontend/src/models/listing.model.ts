import { IListing } from "@/interfaces/listing.interface";
import { ListingStatus, PropertyType } from "../types/enums";
import { IAvailability } from "@/interfaces/availability.interface";
import { IListingImage } from "@/interfaces/listingImage.interface";

interface FormField {
    label: string;
    type: "text" | "textarea" | "number" | "select";
    name: string;
    placeholder?: string;
    options?: string[]; // Facultatif, pour les champs "select"
}

interface FormStepSchema {
    title: string;
    fields: FormField[];
}

export class Listing implements IListing {
    constructor(
        public id: number,
        public title: string,
        public description: string,
        public price: number,
        public status: ListingStatus,
        public address: string,
        public city: string,
        public country: string,
        public propertytype: PropertyType,
        public area: number,
        public capacity: number,
        public availabilities: IAvailability[] = [],
        public images: IListingImage[] = [],
        public createdAt?: Date,
        public createdBy?: number,
        public updatedAt?: Date, // à voir pour mettre --> updatedAt: Date | null = null,
        public updatedBy?: number
    ) { }

    // Exemple d'une méthode enrichie
    formatPrice(): string {
        return `${this.price} €`; // `this.price` doit être un `number`
    }

    isAvailableOn(date: Date = new Date()): boolean {
        return this.availabilities.some(availability => {
            return availability.startDate <= date && (availability.endDate ? availability.endDate : Date.now()) >= date;
        });
    }

    // Implémentation de la méthode fromJson
    static fromJson(data: IListing): Listing {
        return new Listing(
            data.id!,
            data.title,
            data.description,
            data.price,
            data.status,
            data.address,
            data.city,
            data.country,
            data.propertytype,
            data.area,
            data.capacity,
            data.availabilities || [] as IAvailability[],
            data.images as IListingImage[],
            data.createdAt ? new Date(data.createdAt) : undefined,
            data.createdBy,
            data.updatedAt ? new Date(data.updatedAt) : undefined,
            data.updatedBy
        );
    }

    toJson(): IListing {
        return {
            id: this.id,
            title: this.title,
            description: this.description,
            price: this.price,
            status: this.status,
            address: this.address,
            city: this.city,
            country: this.country,
            propertytype: this.propertytype,
            area: this.area,
            capacity: this.capacity,
            availabilities: this.availabilities,
            createdAt: this.createdAt,
            createdBy: this.createdBy,
            updatedAt: this.updatedAt,
            updatedBy: this.updatedBy,
        };
    }

    static getPropertyTypeOptions(): string[] {
        // Récupérer les valeurs possibles de PropertyType
        return ["apartment", "house", "studio"];
    }

    // Configuration des propriétés à afficher et leur label
    static DISPLAY_PROPERTIES_FR: Record<string, string> = {
        title: "Titre",
        description: "Description",
        price: "Prix",
        status: "Statut",
        address: "Adresse",
        city: "Ville",
        country: "Pays",
        area: "Superficie (m²)",
        capacity: "Capacité",
        availabilities: "Disponibilités",
    };

    // Configuration des étapes du formulaire de création d'une annonce
    static LISTING_STEPS_SCHEMA: FormStepSchema[] = [
        {
            title: "Informations générales",
            fields: [
                {
                    label: "Titre",
                    type: "text",
                    name: "title",
                    placeholder: "Entrez un titre accrocheur",
                },
                {
                    label: "Description",
                    type: "textarea",
                    name: "description",
                    placeholder: "Ajoutez une description détaillée",
                },
            ],
        },
        {
            title: "Localisation",
            fields: [
                {
                    label: "Adresse",
                    type: "text",
                    name: "address",
                    placeholder: "Rue et numéro",
                },
                {
                    label: "Ville",
                    type: "text",
                    name: "city",
                    placeholder: "Ville",
                },
                {
                    label: "Pays",
                    type: "text",
                    name: "country",
                    placeholder: "Pays",
                },
            ],
        },
        {
            title: "Détails de la propriété",
            fields: [
                {
                    label: "Type de propriété",
                    type: "select",
                    name: "propertytype",
                    options: Listing.getPropertyTypeOptions(),
                },
                {
                    label: "Surface (m²)",
                    type: "number",
                    name: "area",
                    placeholder: "Exemple : 100",
                },
                {
                    label: "Capacité (personnes)",
                    type: "number",
                    name: "capacity",
                    placeholder: "Exemple : 4",
                },
            ],
        },
        {
            title: "Images",
            fields: [],
        },
        {
            title: "Disponibilités et prix",
            fields: [
                {
                    label: "Prix (€)",
                    type: "number",
                    name: "price",
                    placeholder: "Exemple : 120",
                },
            ],
        },
    ];
}
