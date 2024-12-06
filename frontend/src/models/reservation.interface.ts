export default interface Reservation {
    id: number;
    date_debut: string;
    date_fin: string;
    utilisateur_id: number;
    annonce_id: number;
    statut: string;
    date_reservation: string;
    date_creation: string;
    user_creation: number;
    date_modification?: string | null;
    user_modification?: number | null;
}
