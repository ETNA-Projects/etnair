import ImageBien from './bien.interface';
import Bien from './bien.interface';

export default interface Commentaire {
    id: number;
    contenu: string;
    note: number;
    utilisateur_id: number;
    annonce_id: number;
    date_creation: string;
    user_creation: number;
    date_modification?: string;
    user_modification?: number;
}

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
    ImagesBiens?: ImageBien[];
    Reservations?: any[];
}
