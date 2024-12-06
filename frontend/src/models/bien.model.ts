import Bien from './bien.interface';

class BienImpl implements Bien {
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
    ImageBiens :Array<
    constructor(
        utilisateur_id: string,
        nom: string,
        description: string,
        adresse: string,
        ville: string,
        pays: string,
        type_logement: string,
        surface: number,
        capacite: number,
        date_creation: Date,
        user_creation: string,
        id?: string,
        date_modification?: Date,
        user_modification?: string
    ) {
        this.id = id;
        this.utilisateur_id = utilisateur_id;
        this.nom = nom;
        this.description = description;
        this.adresse = adresse;
        this.ville = ville;
        this.pays = pays;
        this.type_logement = type_logement;
        this.surface = surface;
        this.capacite = capacite;
        this.date_creation = date_creation;
        this.user_creation = user_creation;
        this.date_modification = date_modification;
        this.user_modification = user_modification;
    }
}

export default BienImpl;