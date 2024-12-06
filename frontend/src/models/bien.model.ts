import Bien from './bien.interface';
import ImageBien from './imageBien.interface';

class BienImpl implements Bien {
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

    constructor(
        utilisateur_id: number,
        nom: string,
        description: string,
        adresse: string,
        ville: string,
        pays: string,
        type_logement: string,
        surface: string,
        capacite: number,
        date_creation: string,
        user_creation: number,
        id: number,
        date_modification?: string,
        user_modification?: number,
        ImagesBiens?: ImageBien[]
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
        this.ImagesBiens = ImagesBiens;
    }
}

export default BienImpl;
