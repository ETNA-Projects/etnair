import { BookingRepository } from '../repositories/BookingRepository';


export class BookingService {
  private repository: BookingRepository;

  constructor(bookingsRepository: BookingRepository) {
    this.repository = bookingsRepository;
  }

  async getAllBookings() {
    return this.repository.getAll();
  }

  async getBookingById(id: number) : Promise<any> {
    return this.repository.getById(id);
  }

  async createReservation(listingId: number, userId: number, startDate: Date, endDate: Date, status: "confirmed" | "cancelled" | 'pending', createdBy?: number) {
    return this.repository.create({
      listingId,
      userId,
      startDate,
      endDate,
      status,
      createdBy,
    });
  }

  async updateBooking(id: number, data: any) {
    return this.repository.update(id, data);
  }

  async deleteBooking(id: number) : Promise<any> {
    return this.repository.delete(id);
  }

  async getMyBookings(userId: number) {
    return this.repository.getMyBookings(userId);
  }

    async searchBookingsWithFilters(query: string, page: number, limit: number, sortBy: string, order: 'asc' | 'desc', filters: any) {
        return this.repository.searchWithFilters(query, page, limit, sortBy, order, filters);
    }
}