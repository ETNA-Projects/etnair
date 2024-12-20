// Interface pour les statistiques utilisateurs
export interface UserStatistics {
    nombreTotalUtilisateurs: number;
    moyenneReservationsParUtilisateur: number;
    distributionReservations: {
        [key: string]: number;
    };
}
