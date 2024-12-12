import { PrismaClient } from '../models/index';

const prisma = new PrismaClient();

export class BookingRepository {
    async getAll() {
        const reservations = await prisma.bookings.findMany({
            include: {
                listings: {
                    include: {
                        ListingImages: true,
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
                listings: true,
                Users_Bookings_user_idToUsers:true,
            },
        });
        return JSON.stringify(reservation);
    }

    async create(data: {
        listing_id: number;
        user_id: number;
        start_date: Date;
        end_date: Date;
        status: 'confirmed' | 'cancelled' | 'pending';
        created_by?: number;
    }) {
        const newReservation = await prisma.bookings.create({
            data,
        });
        return JSON.stringify(newReservation);
    }

    async update(id: number, data: {
        listing_id?: number;
        start_date?: Date;
        end_date?: Date;
        status?: 'confirmed' | 'cancelled' | 'pending';
        updated_by?: number;
        updated_at?: Date;
    }) {

        console.log(data);
        const updatedBooking = await prisma.bookings.update({
            where: { id },
            data: {
                listing_id: data.listing_id,
                start_date: data.start_date,
                end_date: data.end_date,
                status: data.status,
                updated_by: data.updated_by,
                updated_at: data.updated_at,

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

    async getMyBookings(user_id: number) {
        const bookings = await prisma.bookings.findMany({
            where: { user_id },
            include: {
                listings:{
                    include: {
                        ListingImages: true,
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
                            { Bookings_Bookings_user_idToUsers: { name: { contains: query } } },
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
                listings: true,
                Users_Bookings_user_idToUsers: true,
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
                            { Users_Bookings_user_idToUsers: { name: { contains: query } } },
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
                listings: true,
                Users_Bookings_user_idToUsers: true
            }
        });
        console.log(reservations);
        return JSON.stringify(reservations);
    }
}