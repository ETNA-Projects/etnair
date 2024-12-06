import Annonce from './annonce.interface';
import Bien from './bien.interface';
import Commentaire from './commentaire.interface';
import Reservation from './reservations.interface';

class AnnonceImpl implements Annonce {
    id: number;
    bien_id: number;
    titre: string;
    description: string;
    prix: string;
    date_disponible_start: string;
    date_disponible_end: string;
    statut: string;
    date_creation: string;
    user_creation: number;
    date_modification?: string;
    user_modification?: number;
    Biens?: Bien;
    Commentaires?: Commentaire[];
    Reservations?: Reservation[];

    constructor(
        id: number,
        bien_id: number,
        titre: string,
        description: string,
        prix: string,
        date_disponible_start: string,
        date_disponible_end: string,
        statut: string,
        date_creation: string,
        user_creation: number,
        date_modification?: string,
        user_modification?: number,
        Biens?: Bien,
        Commentaires?: Commentaire[],
        Reservations?: Reservation[]
    ) {
        this.id = id;
        this.bien_id = bien_id;
        this.titre = titre;
        this.description = description;
        this.prix = prix;
        this.date_disponible_start = date_disponible_start;
        this.date_disponible_end = date_disponible_end;
        this.statut = statut;
        this.date_creation = date_creation;
        this.user_creation = user_creation;
        this.date_modification = date_modification;
        this.user_modification = user_modification;
        this.Biens = Biens;
        this.Commentaires = Commentaires;
        this.Reservations = Reservations;
    }
    
    getFormattedStatut(): string {
        return this.statut === 'publi_e' ? 'Publiée' : 'Non publiée';
    }
}

export default AnnonceImpl;
