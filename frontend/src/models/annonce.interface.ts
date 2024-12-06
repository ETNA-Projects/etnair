import Bien from './bien.interface';
import Commentaire from './commentaire.interface';
import Reservation from './reservations.interface';

export default interface Annonce {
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
}
