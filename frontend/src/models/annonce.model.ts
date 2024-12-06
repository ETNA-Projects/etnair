import BienImpl from './bien.model';
import Annonce from './annonce.interface';
import Bien from './bien.interface';

class AnnonceImpl implements Annonce {
    id: string;
    bien_id: string;
    titre: string;
    description: string;
    prix: string;
    date_disponible_start: string;
    date_disponible_end: string;
    statut: string = '';
    date_creation: string;
    user_creation: string;
    date_modification?: Date;
    user_modification?: string;
    Biens?: Bien;

    constructor(
        id: string,
        bien_id: string,
        titre: string,
        description: string,
        prix: string,
        date_disponible_start: string,
        date_disponible_end: string,
        statut: string,
        date_creation: string,
        user_creation: string,
        Biens?: BienImpl
    ) {
        this.id = id;
        this.bien_id = bien_id;
        this.titre = titre;
        this.description = description;
        this.prix = prix;
        this.date_disponible_start = date_disponible_start;
        this.date_disponible_end = date_disponible_end;
        this.date_creation = date_creation;
        this.user_creation = user_creation;
        this.Biens = Biens;
        this.statut = statut;

    }
    
  getFormattedStatut(): string {
    return this.statut === 'publi_e' ? 'Publiée' : 'Non publiée';
  }
}

export default AnnonceImpl;
