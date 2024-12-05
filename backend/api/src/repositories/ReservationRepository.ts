import { PrismaClient } from '../models/index';

const prisma = new PrismaClient();

export class ReservationRepository {
    async getAll() {
        const reservations = await prisma.reservations.findMany({
            include: {
                Annonces: {
                    include: {
                        Biens: {
                            include: {
                                ImagesBiens: true,
                            }
                        }
                    }
                    
                }
            },
        });
        return JSON.stringify(reservations);
    }

    async getById(id: number) {
        const reservation = await prisma.reservations.findUnique({
            where: { id },
            include: {
                Annonces: true,
                Utilisateurs_Reservations_user_creationToUtilisateurs: true,
                Utilisateurs_Reservations_user_modificationToUtilisateurs: true,
                Utilisateurs_Reservations_utilisateur_idToUtilisateurs: true,
            },
        });
        return JSON.stringify(reservation);
    }

    async create(data: {
        annonce_id: number;
        utilisateur_id: number;
        date_debut: Date;
        date_fin: Date;
        statut: 'confirm_e' | 'annul_e';
        user_creation?: number;
    }) {
        const newReservation = await prisma.reservations.create({
            data,
        });
        return JSON.stringify(newReservation);
    }

    async update(id: number, data: {
        annonce_id?: number;
        utilisateur_id?: number;
        date_debut?: Date;
        date_fin?: Date;
        statut?: 'confirm_e' | 'annul_e';
        user_modification?: number;
        date_modification?: Date;
    }) {
        const updatedReservation = await prisma.reservations.update({
            where: { id },
            data: {
                ...data,
                statut: data.statut,
            },
        });
        return JSON.stringify(updatedReservation);
    }

    async delete(id: number) {
        const deletedReservation = await prisma.reservations.delete({
            where: { id },
        });
        return JSON.stringify(deletedReservation);
    }

    async getMyReservations(utilisateur_id: number) {
        const myReservations = await prisma.reservations.findMany({
            where: { utilisateur_id },
            include: {
                Annonces:{
                    include: {
                        Biens: {
                            include: {
                                ImagesBiens: true,
                            }
                        }
                    }
                }
            }
        });
        return JSON.stringify(myReservations);
    }

    async searchWithFilters(query: string, page: number, limit: number, sortBy: string, order: 'asc' | 'desc', filters: any) {
        const reservations = await prisma.reservations.findMany({
            where: {
                AND: [
                    {
                        OR: [
                            { Annonces: { titre: { contains: query } } },
                            { Utilisateurs_Reservations_utilisateur_idToUtilisateurs: { nom: { contains: query } } },
                        ],
                    },
                    filters,
                ],
            },
            orderBy: {
                [sortBy]: order,
            },
            skip: (page - 1) * limit,
            take: limit,
            include: {
                Annonces: true,
                Utilisateurs_Reservations_user_creationToUtilisateurs: true,
                Utilisateurs_Reservations_user_modificationToUtilisateurs: true,
                Utilisateurs_Reservations_utilisateur_idToUtilisateurs: true,
            },
        });
        return JSON.stringify(reservations);
    }
}