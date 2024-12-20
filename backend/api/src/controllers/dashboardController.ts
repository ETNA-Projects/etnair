import { Request, Response } from 'express';
import { DashboardService } from '../services/DashBoardService';

export class DashboardController {
  private dashboardService: DashboardService;

  constructor() {
    this.dashboardService = new DashboardService();
  }

  // Récupérer toutes les statistiques globales
  getGlobalStatistics = async (req: Request, res: Response) => {
    try {
      const statistics = await this.dashboardService.getGlobalStatistics();
      res.status(200).json(statistics);
    } catch (error) {
      console.error('Erreur lors de la récupération des statistiques globales:', error);
      res.status(500).json({ message: 'Erreur serveur lors de la récupération des statistiques globales' });
    }
  };

  // Récupérer les statistiques des réservations dans le temps
  getBookingsOverTime = async (req: Request, res: Response) => {
    try {
      const bookingsOverTime = await this.dashboardService.getBookingsOverTime();
      res.status(200).json(bookingsOverTime);
    } catch (error) {
      console.error('Erreur lors de la récupération des réservations dans le temps:', error);
      res.status(500).json({ message: 'Erreur serveur lors de la récupération des réservations dans le temps' });
    }
  };

  // Récupérer les statistiques des réservations par statut
  getBookingsByStatus = async (req: Request, res: Response) => {
    try {
      const bookingsByStatus = await this.dashboardService.getBookingsByStatus();
      res.status(200).json(bookingsByStatus);
    } catch (error) {
      console.error('Erreur lors de la récupération des réservations par statut:', error);
      res.status(500).json({ message: 'Erreur serveur lors de la récupération des réservations par statut' });
    }
  };

  // Récupérer le top 10 des listings les plus réservés
  getTopBookedListings = async (req: Request, res: Response) => {
    try {
      const topListings = await this.dashboardService.getTopBookedListings();
      res.status(200).json(topListings);
    } catch (error) {
      console.error('Erreur lors de la récupération du top des listings:', error);
      res.status(500).json({ message: 'Erreur serveur lors de la récupération du top des listings' });
    }
  };

  // Récupérer la répartition des listings par type de propriété
  getListingsByPropertyType = async (req: Request, res: Response) => {
    try {
      const listingsByType = await this.dashboardService.getListingsByPropertyType();
      res.status(200).json(listingsByType);
    } catch (error) {
      console.error('Erreur lors de la récupération des listings par type:', error);
      res.status(500).json({ message: 'Erreur serveur lors de la récupération des listings par type' });
    }
  };

  // Récupérer l'évolution des notes moyennes dans le temps
  getAverageRatingOverTime = async (req: Request, res: Response) => {
    try {
      const ratings = await this.dashboardService.getAverageRatingOverTime();
      res.status(200).json(ratings);
    } catch (error) {
      console.error('Erreur lors de la récupération des notes moyennes:', error);
      res.status(500).json({ message: 'Erreur serveur lors de la récupération des notes moyennes' });
    }
  };

  // Récupérer les statistiques des utilisateurs
  getUserStatistics = async (req: Request, res: Response) => {
    try {
      const userStats = await this.dashboardService.getUserStatistics();
      res.status(200).json(userStats);
    } catch (error) {
      console.error('Erreur lors de la récupération des statistiques utilisateurs:', error);
      res.status(500).json({ message: 'Erreur serveur lors de la récupération des statistiques utilisateurs' });
    }
  };

  // Récupérer toutes les statistiques en une seule requête
  getAllDashboardData = async (req: Request, res: Response) => {
    try {
      const [
        globalStats,
        bookingsOverTime,
        bookingsByStatus,
        topListings,
        listingsByType,
        ratings,
        userStats
      ] = await Promise.all([
        this.dashboardService.getGlobalStatistics(),
        this.dashboardService.getBookingsOverTime(),
        this.dashboardService.getBookingsByStatus(),
        this.dashboardService.getTopBookedListings(),
        this.dashboardService.getListingsByPropertyType(),
        this.dashboardService.getAverageRatingOverTime(),
        this.dashboardService.getUserStatistics()
      ]);

      res.status(200).json({
        globalStats,
        bookingsOverTime,
        bookingsByStatus,
        topListings,
        listingsByType,
        ratings,
        userStats
      });
    } catch (error) {
      console.error('Erreur lors de la récupération des données du tableau de bord:', error);
      res.status(500).json({ message: 'Erreur serveur lors de la récupération des données du tableau de bord' + error  });
    }
  };
}

export default new DashboardController();
