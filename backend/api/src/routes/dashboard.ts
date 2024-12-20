// dashboardRoutes.ts
import express from 'express';
import { DashboardController } from '../controllers/dashboardController';
import { authenticate } from '../middleware/auth';

const router = express.Router();
const dashboardController = new DashboardController();

/**
 * @swagger
 * /api/dashboard/all:
 *   get:
 *     tags:
 *       - Dashboard
 *     summary: Récupérer toutes les données du tableau de bord
 *     description: Retourne toutes les statistiques et données pour le tableau de bord
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Données du tableau de bord récupérées avec succès
 *       401:
 *         description: Non autorisé
 *       500:
 *         description: Erreur serveur
 */
router.get('/all', dashboardController.getAllDashboardData);

/**
 * @swagger
 * /api/dashboard/global-statistics:
 *   get:
 *     tags:
 *       - Dashboard
 *     summary: Récupérer les statistiques globales
 *     description: Retourne les statistiques globales de la plateforme
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Statistiques globales récupérées avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 totalUsers:
 *                   type: number
 *                 totalBookings:
 *                   type: number
 *                 totalListings:
 *                   type: number
 *                 totalReviews:
 *                   type: number
 *                 averageRating:
 *                   type: number
 *                 userGrowthRate:
 *                   type: number
 *                 bookingGrowthRate:
 *                   type: number
 *                 listingGrowthRate:
 *                   type: number
 *                 reviewGrowthRate:
 *                   type: number
 *       401:
 *         description: Non autorisé
 *       500:
 *         description: Erreur serveur
 */
router.get('/global-statistics', dashboardController.getGlobalStatistics);

/**
 * @swagger
 * /api/dashboard/bookings-over-time:
 *   get:
 *     tags:
 *       - Dashboard
 *     summary: Récupérer l'évolution des réservations
 *     description: Retourne les données des réservations des 6 derniers mois
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Données des réservations récupérées avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   moisAnnee:
 *                     type: string
 *                     example: "12/2023"
 *                   nombreDeReservations:
 *                     type: number
 *       401:
 *         description: Non autorisé
 *       500:
 *         description: Erreur serveur
 */
router.get('/bookings-over-time', dashboardController.getBookingsOverTime);

/**
 * @swagger
 * /api/dashboard/bookings-by-status:
 *   get:
 *     tags:
 *       - Dashboard
 *     summary: Récupérer les réservations par statut
 *     description: Retourne la répartition des réservations selon leur statut
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Répartition des réservations récupérée avec succès
 *       401:
 *         description: Non autorisé
 *       500:
 *         description: Erreur serveur
 */
router.get('/bookings-by-status', dashboardController.getBookingsByStatus);

/**
 * @swagger
 * /api/dashboard/top-listings:
 *   get:
 *     tags:
 *       - Dashboard
 *     summary: Récupérer le top 10 des listings
 *     description: Retourne les 10 listings les plus réservés
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Top listings récupérés avec succès
 *       401:
 *         description: Non autorisé
 *       500:
 *         description: Erreur serveur
 */
router.get('/top-listings', dashboardController.getTopBookedListings);

/**
 * @swagger
 * /api/dashboard/listings-by-type:
 *   get:
 *     tags:
 *       - Dashboard
 *     summary: Récupérer les listings par type
 *     description: Retourne la répartition des listings par type de propriété
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Répartition des listings récupérée avec succès
 *       401:
 *         description: Non autorisé
 *       500:
 *         description: Erreur serveur
 */
router.get('/listings-by-type', dashboardController.getListingsByPropertyType);

/**
 * @swagger
 * /api/dashboard/ratings-over-time:
 *   get:
 *     tags:
 *       - Dashboard
 *     summary: Récupérer l'évolution des notes
 *     description: Retourne l'évolution des notes moyennes dans le temps
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Évolution des notes récupérée avec succès
 *       401:
 *         description: Non autorisé
 *       500:
 *         description: Erreur serveur
 */
router.get('/ratings-over-time', dashboardController.getAverageRatingOverTime);

/**
 * @swagger
 * /api/dashboard/user-statistics:
 *   get:
 *     tags:
 *       - Dashboard
 *     summary: Récupérer les statistiques utilisateurs
 *     description: Retourne les statistiques détaillées des utilisateurs
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Statistiques utilisateurs récupérées avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 totalUsers:
 *                   type: number
 *                 averageBookingsPerUser:
 *                   type: number
 *                 bookingsDistribution:
 *                   type: object
 *                   additionalProperties:
 *                     type: number
 *                 userGrowthRate:
 *                   type: number
 *       401:
 *         description: Non autorisé
 *       500:
 *         description: Erreur serveur
 */
router.get('/user-statistics', dashboardController.getUserStatistics);

export default router;
