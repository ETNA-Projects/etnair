import { Request, Response } from 'express';

import {ReservationService} from '../services/ReservationService';

const reservationService = new ReservationService();
export const getReservations = async (req: Request, res: Response): Promise<void> => {
    try {
        const reservations = await reservationService.getAllReservations();
        res.status(200).json(JSON.parse(reservations));
    } catch (error: any) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la récupération des réservations.',
            error: error.message,
        });
    }
};

export const getReservationById = async (req: Request, res: Response): Promise<void> => {
    try {
        const id = parseInt(req.params.id, 10);
        if (isNaN(id)) {
            res.status(400).json({ message: 'ID de réservation invalide.' });
            return;
        }
        const reservation = await reservationService.getReservationById(id);
        if (!reservation) {
            res.status(404).json({ message: 'Réservation non trouvée.' });
            return;
        }
        res.status(200).json(JSON.parse(reservation));
    } catch (error: any) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la récupération de la réservation.',
            error: error.message,
        });
    }
};

export const createReservation = async (req: Request, res: Response): Promise<void> => {
    try {
        const { annonce_id, utilisateur_id, date_debut, date_fin, statut } = req.body;

        // Vérification des champs obligatoires
        if (!annonce_id || !utilisateur_id || !date_debut || !date_fin || !statut) {
            res.status(400).json({
                message:
                    'Les champs annonce_id, utilisateur_id, date_debut, date_fin et statut sont obligatoires.',
            });
            return;
        }

        const user = (req as any).user; // Récupérer l'utilisateur ajouté par le middleware
        const user_creation = user.id;

        const newReservation = await reservationService.createReservation(
            annonce_id,
            utilisateur_id,
            date_debut,
            date_fin,
            statut,
            user_creation
        );
        res.status(201).json(JSON.parse(newReservation));
    } catch (error: any) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la création de la réservation.',
            error: error.message,
        });
    }
};

export const updateReservation = async (req: Request, res: Response): Promise<void> => {
    try {
        const id = parseInt(req.params.id, 10);
        if (isNaN(id)) {
            res.status(400).json({ message: 'ID de réservation invalide.' });
            return;
        }
        const data = req.body;
        if (!data) {
            res.status(400).json({ message: 'Les données de mise à jour sont manquantes.' });
            return;
        }

        // Vérification du statut de réservation
        const validStatuses = ['confirm_e', 'en attente', 'annul_e'];
        if (data.statut && !validStatuses.includes(data.statut)) {
            res.status(400).json({ message: `Statut de réservation invalide. Les statuts valides sont: ${validStatuses.join(', ')}.` });
            return;
        }

        const user = (req as any).user; // Récupérer l'utilisateur ajouté par le middleware
        data.user_modification = user.id;
        data.date_modification = new Date();
        const updatedReservation = await reservationService.updateReservation(id, {
            ...data,
            statut: data.statut,
        });
        
        res.status(200).json(JSON.parse(updatedReservation));
    } catch (error: any) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la mise à jour de la réservation.',
            error: error.message,
        });
    }
};

export const deleteReservation = async (req: Request, res: Response): Promise<void> => {
    try {
        const id = parseInt(req.params.id, 10);
        if (isNaN(id)) {
            res.status(400).json({ message: 'ID de réservation invalide.' });
            return;
        }
        await reservationService.deleteReservation(id);
        res.status(204).json({ message: 'Réservation supprimée avec succès.' });
    } catch (error: any) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la suppression de la réservation.',
            error: error.message,
        });
    }
};

export const getMyReservations = async (req: Request, res: Response): Promise<void> => {
    try {
        const utilisateur_id = (req as any).user.id;
        if (!utilisateur_id) {
            res.status(400).json({ message: 'ID utilisateur manquant.' });
            return;
        }
        const reservations = await reservationService.getMyReservations(utilisateur_id);
        res.status(200).json(JSON.parse(reservations));
    } catch (error: any) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la récupération de vos réservations.',
            error: error.message,
        });
    }
};
export const searchReservations = async (req: Request, res: Response): Promise<void> => {
    try {
        const { query, page = 1, limit = 10, sortBy = 'date_debut', order = 'asc', filters } = req.query;

        

        const pageNumber = parseInt(page as string, 10);
        const limitNumber = parseInt(limit as string, 10);
        const sortOrder = order === 'desc' ? 'desc' : 'asc';

        const filterOptions = filters ? JSON.parse(filters as string) : {};

        const reservations = await reservationService.searchReservationsWithFilters(
            query as string,
            pageNumber,
            limitNumber,
            sortBy as string,
            sortOrder,
            filterOptions
        );

        res.status(200).json(JSON.parse(reservations));
    } catch (error: any) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la recherche des réservations.',
            error: error.message,
        });
    }
};
