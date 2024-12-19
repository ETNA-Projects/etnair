// Interface pour les statistiques utilisateurs
export interface UserStatistics {
    totalUsers: number;
    averageBookingsPerUser: number;
    bookingsDistribution: {
      [userId: number]: number;
    };
}
