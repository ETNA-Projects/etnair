import { PrismaClient } from '../models/index';

const prisma = new PrismaClient();

export class BookingRepository {
    async getAll() {
        const reservations = await prisma.bookings.findMany({
            include: {
                listing: {
                    include: {
                        listingImages: true,
                    }
                    
                }
            },
        });
        return JSON.stringify(reservations);
    }

    async getById(id: number) {
        const reservation = await prisma.bookings.findUnique({
            where: { id },
            include: {
                listing: true,
                user: true,
            },
        });
        return JSON.stringify(reservation);
    }

    async create(data: {
        listingId: number;
        userId: number;
        startDate: Date;
        endDate: Date;
        status: 'confirmed' | 'cancelled' | 'pending';
        createdBy?: number;
    }) {
        const newReservation = await prisma.bookings.create({
            data,
        });
        return JSON.stringify(newReservation);
    }

    async update(id: number, data: {
        listingId?: number;
        startDate?: Date;
        endDate?: Date;
        status?: 'confirmed' | 'cancelled' | 'pending';
        updatedBy?: number;
        updatedAt?: Date;
    }) {

        console.log(data);
        const updatedBooking = await prisma.bookings.update({
            where: { id },
            data: {
                listingId: data.listingId,
                startDate: data.startDate,
                endDate: data.endDate,
                status: data.status,
                updatedBy: data.updatedBy,
                updatedAt: data.updatedAt,

            },
        });
        return JSON.stringify(updatedBooking);
    }

    async delete(id: number) {
        const deletedBooking = await prisma.bookings.delete({
            where: { id },
        });
        return JSON.stringify(deletedBooking);
    }

    async getMyBookings(userId: number) {
        const bookings = await prisma.bookings.findMany({
            where: { userId },
            include: {
                listing:{
                    include: {
                        listingImages: true,
                    }
                }
            }
        });
        return JSON.stringify(bookings);
    }

    async searchWithFilters2(query: string, page: number, limit: number, sortBy: string, order: 'asc' | 'desc', filters: any) {
        const reservations = await prisma.bookings.findMany({
            where: {
                AND: [
                    {
                        OR: [
                            { listings: { title: { contains: query } } },
                            { bookings_Bookings_userIdToUsers: { name: { contains: query } } },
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
                listing: true,
                user: true,
            },
        });
        return JSON.stringify(reservations);
    }

    async searchWithFilters(query: string, page: number, limit: number, sortBy: string, order: 'asc' | 'desc', filters: any) {
        const reservations = await prisma.bookings.findMany({
            where: {
                AND: [
                    {
                        OR: [
                            { listings: { title: { contains: query } } },
                            { users_Bookings_userIdToUsers: { name: { contains: query } } },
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
                listing: true,
                user: true
            }
        });
        return JSON.stringify(reservations);
    }
}