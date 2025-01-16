"use client"

import React, { useEffect } from 'react';
import { useDashboardData } from '../../hooks/useDashboardData';
import styles from './dashboard.module.css';
import GlobalStatsCard from './components/GlobalStatsCard';
import BookingsOverTimeChart from './components/BookingsOverTimeChart';
import BookingsByStatusChart from './components/BookingsByStatusChart';
import TopListingsTable from './components/TopListingsTable';
import RatingsOverTimeChart from './components/RatingsOverTimeChart';
import ListingsByTypeChart from './components/ListingsByTypeChart';
import UserStatsChart from './components/UserStatsChart';
import { BookingData } from '../../interfaces/dashboard/bookingData.interface';

const DashboardPage: React.FC = () => {
  const {
    data,
    isLoading,
    error,
    fetchData
  } = useDashboardData();


  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (isLoading) return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
    </div>
  );
  
  if (error) return (
    <div className="flex justify-center items-center min-h-screen text-red-500">
      Erreur: {error}
    </div>

    
  );

  return (
    <div className={styles.dashboardContainerFluid}>
      <div className={styles.dashboardRow}>
        <GlobalStatsCard globalStats={data?.globalStats} />
      </div>

      <div className={styles.dashboardRow}>
        <div className={styles.dashboardSection}>
          <h2>Historique des Réservations</h2>
          <BookingsOverTimeChart data={data?.bookingsOverTime as unknown as BookingData[]} />
        </div>
        <div className={styles.dashboardSection}>
          <h2>Répartition des Réservations</h2>
          <BookingsByStatusChart data={data?.bookingsByStatus} />
        </div>
        <div className={styles.dashboardSection}>
          <h2>Annonces par Type</h2>
          <ListingsByTypeChart data={data?.listingsByType} />
        </div>
      </div>
      <div className={styles.dashboardRow}>
          <div className={styles.dashboardSection}>
            <h2>Notes des prestations</h2>
            <RatingsOverTimeChart data={data?.ratings} />
          </div>
        <div className={styles.dashboardSection}>
          <h2>Statistiques des Utilisateurs</h2>
          <UserStatsChart data={data?.userStats} />
        </div>
      </div>
      <div className={styles.dashboardRow}>
        <div className={styles.dashboardSection}>
          <h2>Meilleurs Annonces</h2>
          <TopListingsTable listings={data?.topListings} />
        </div>
      </div>
    </div>
  );
}
export default DashboardPage;
