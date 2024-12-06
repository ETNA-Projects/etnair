import Reservation from './reservations.interface';

class ReservationModel implements Reservation {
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

    constructor(
        id: number,
        date_debut: string,
        date_fin: string,
        utilisateur_id: number,
        annonce_id: number,
        statut: string,
        date_reservation: string,
        date_creation: string,
        user_creation: number,
        date_modification?: string | null,
        user_modification?: number | null
    ) {
        this.id = id;
        this.date_debut = date_debut;
        this.date_fin = date_fin;
        this.utilisateur_id = utilisateur_id;
        this.annonce_id = annonce_id;
        this.statut = statut;
        this.date_reservation = date_reservation;
        this.date_creation = date_creation;
        this.user_creation = user_creation;
        this.date_modification = date_modification ?? null;
        this.user_modification = user_modification ?? null;
    }

    getFormattedDates() {
        return {
            date_debut: new Date(this.date_debut).toLocaleDateString(),
            date_fin: new Date(this.date_fin).toLocaleDateString(),
        };
    }
}

export default ReservationModel;
