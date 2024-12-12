import { BookingRepository } from '../repositories/BookingRepository';


export class BookingService {
  private repository: BookingRepository;

  constructor(BookingsRepository: BookingRepository) {
    this.repository = BookingsRepository;
  }

  async getAllBookings() {
    return this.repository.getAll();
  }

  async getBookingById(id: number) : Promise<any> {
    return this.repository.getById(id);
  }

  async createReservation(listing_id: number, user_id: number, start_date: Date, end_date: Date, status: "confirmed" | "cancelled" | 'pending', created_by?: number) {
    return this.repository.create({
      listing_id,
      user_id,
      start_date,
      end_date,
      status,
      created_by,
    });
  }

  async updateBooking(id: number, data: any) {
    return this.repository.update(id, data);
  }

  async deleteBooking(id: number) : Promise<any> {
    return this.repository.delete(id);
  }

  async getMyBookings(user_id: number) {
    return this.repository.getMyBookings(user_id);
  }

    async searchBookingsWithFilters(query: string, page: number, limit: number, sortBy: string, order: 'asc' | 'desc', filters: any) {
        return this.repository.searchWithFilters(query, page, limit, sortBy, order, filters);
    }
}