interface Bien {
    id?: string;
    utilisateur_id: string;
    nom: string;
    description: string;
    adresse: string;
    ville: string;
    pays: string;
    type_logement: string;
    surface: number;
    capacite: number;
    date_creation: Date;
    user_creation: string;
    date_modification?: Date;
    user_modification?: string;
}

export default Bien;