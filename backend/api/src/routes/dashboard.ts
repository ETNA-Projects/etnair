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
 *     responses:
 *       200:
 *         description: Données du tableau de bord récupérées avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 globalStats:
 *                   type: object
 *                   properties:
 *                     totalUsers:
 *                       type: integer
 *                     totalBookings:
 *                       type: integer
 *                     totalListings:
 *                       type: integer
 *                     totalReviews:
 *                       type: integer
 *                     averageRating:
 *                       type: number
 *                 bookingsOverTime:
 *                   type: array
 *                   items:
 *                     type: string
 *                     example: "1/2024"
 *                 bookingsByStatus:
 *                   type: object
 *                   properties:
 *                     confirmed:
 *                       type: integer
 *                     pending:
 *                       type: integer
 *                     cancelled:
 *                       type: integer
 *                 topListings:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                       title:
 *                         type: string
 *                       description:
 *                         type: string
 *                 listingsByType:
 *                   type: object
 *                   properties:
 *                     apartment:
 *                       type: integer
 *                     house:
 *                       type: integer
 *                     studio:
 *                       type: integer
 *                 ratings:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       monthYear:
 *                         type: string
 *                         example: "1/2024"
 *                       rating:
 *                         type: number
 *                         example: 4.5
 *                 userStats:
 *                   type: object
 *                   properties:
 *                     totalUsers:
 *                       type: integer
 *                     averageBookingsPerUser:
 *                       type: number
 *                     bookingsDistribution:
 *                       type: object
 *                       additionalProperties:
 *                         type: integer
 *       500:
 *         description: Erreur serveur
 */
router.get('/all', dashboardController.getAllDashboardData);

/**
 * @swagger
 * /api/dashboard/bookings-over-time:
 *   get:
 *     tags:
 *       - Dashboard
 *     summary: Récupérer l'évolution des réservations
 *     description: Retourne les données des réservations dans le temps
 *     responses:
 *       200:
 *         description: Données des réservations récupérées avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: string
 *                 example: "1/2024"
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
 *     responses:
 *       200:
 *         description: Répartition des réservations récupérée avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 confirmed:
 *                   type: integer
 *                 pending:
 *                   type: integer
 *                 cancelled:
 *                   type: integer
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
 *     responses:
 *       200:
 *         description: Top listings récupérés avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   title:
 *                     type: string
 *                   description:
 *                     type: string
 *       500:
 *         description: Erreur serveur
 */
router.get('/top-listings', dashboardController.getTopBookedListings);

/**
 * @swagger
 * /api/dashboard/ratings-over-time:
 *   get:
 *     tags:
 *       - Dashboard
 *     summary: Récupérer l'évolution des notes
 *     description: Retourne l'évolution des notes moyennes dans le temps
 *     responses:
 *       200:
 *         description: Évolution des notes récupérée avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   monthYear:
 *                     type: string
 *                     example: "1/2024"
 *                   rating:
 *                     type: number
 *                     example: 4.5
 *       500:
 *         description: Erreur serveur
 */
router.get('/ratings-over-time', dashboardController.getAverageRatingOverTime);

export default router;
