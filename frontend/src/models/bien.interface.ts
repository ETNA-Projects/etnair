import ImageBien from "./imageBien.interface";

export default interface Bien {
    id: number;
    utilisateur_id: number;
    nom: string;
    description: string;
    adresse: string;
    ville: string;
    pays: string;
    type_logement: string;
    surface: string;
    capacite: number;
    date_creation: string;
    user_creation: number;
    date_modification?: string;
    user_modification?: number;
    ImagesBiens?: ImageBien[];
}
