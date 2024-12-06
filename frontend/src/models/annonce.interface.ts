import Bien from './bien.interface';

export default interface Annonce {
    id: string;
    bien_id: string;
    titre: string;
    description: string;
    prix: string;
    date_disponible_start: string;
    date_disponible_end: string;
    statut: string;
    date_creation: string;
    user_creation: string;
    date_modification?: Date;
    user_modification?: string;
    Biens?: Bien;
}
