import { BookingRepository } from '../repositories/BookingRepository';
import { ListingRepository } from '../repositories/listingRepository';
import { ReviewRepository } from '../repositories/reviewRepository';
import { UsersRepository } from '../repositories/UsersRepository';

export class DashboardService {
  private bookingRepository: BookingRepository;
  private listingRepository: ListingRepository;
  private reviewRepository: ReviewRepository;
  private usersRepository: UsersRepository;

  constructor() {
    this.bookingRepository = new BookingRepository();
    this.listingRepository = new ListingRepository();
    this.reviewRepository = new ReviewRepository();
    this.usersRepository = new UsersRepository();
  }

  // Analyse des réservations
  async getBookingsOverTime() {
    const bookings = JSON.parse(await this.bookingRepository.getAll());
    const bookingsByMonth: { [key: string]: number } = {};

    bookings.forEach((booking: any) => {
      const date = new Date(booking.createdAt);
      const monthYear = `${date.getMonth() + 1}/${date.getFullYear()}`;
      bookingsByMonth[monthYear] = (bookingsByMonth[monthYear] || 0) + 1;
    });

    return bookingsByMonth;
  }

  async getBookingsByStatus() {
    const bookings = JSON.parse(await this.bookingRepository.getAll());
    const statusCount: { [key: string]: number } = {
      confirmed: 0,
      pending: 0,
      cancelled: 0,
    };

    bookings.forEach((booking: any) => {
      statusCount[booking.status]++;
    });

    return statusCount;
  }

  // Analyse des listings
  async getTopBookedListings() {
    const bookings = JSON.parse(await this.bookingRepository.getAll());
    const listingCount: { [key: number]: number } = {};

    bookings.forEach((booking: any) => {
      listingCount[booking.listingId] = (listingCount[booking.listingId] || 0) + 1;
    });

    const sortedListings = Object.entries(listingCount)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 10)
      .map(([listingId]) => listingId);

    const topListings = await Promise.all(
      sortedListings.map(async (listingId) => {
        const listing = await this.listingRepository.getById(Number(listingId));
        return listing;
      })
    );

    return topListings;
  }

  async getListingsByPropertyType() {
    const listings = await this.listingRepository.getAll();
    const propertyTypeCount: { [key: string]: number } = {};

    listings.forEach((listing: any) => {
      propertyTypeCount[listing.propertytype] = (propertyTypeCount[listing.propertytype] || 0) + 1;
    });

    return propertyTypeCount;
  }

  // Analyse des avis
  async getAverageRatingOverTime() {
    const reviews = await this.reviewRepository.getAll();
    const ratingsByMonth: { [key: string]: { total: number; count: number } } = {};

    reviews.forEach((review: any) => {
      const date = new Date(review.createdAt);
      const monthYear = `${date.getMonth() + 1}/${date.getFullYear()}`;
      
      if (!ratingsByMonth[monthYear]) {
        ratingsByMonth[monthYear] = { total: 0, count: 0 };
      }
      ratingsByMonth[monthYear].total += review.rating;
      ratingsByMonth[monthYear].count++;
    });

    // Calculer la moyenne pour chaque mois
    const averageRatings: { [key: string]: number } = {};
    for (const [month, data] of Object.entries(ratingsByMonth)) {
      averageRatings[month] = data.total / data.count;
    }

    return averageRatings;
  }

  // Analyse des utilisateurs
  async getUserStatistics() {
    const users = await this.usersRepository.getAllUsers();
    const bookings = JSON.parse(await this.bookingRepository.getAll());

    const bookingsPerUser: { [key: number]: number } = {};
    bookings.forEach((booking: any) => {
      bookingsPerUser[booking.userId] = (bookingsPerUser[booking.userId] || 0) + 1;
    });

    const averageBookingsPerUser = Object.values(bookingsPerUser).reduce((a, b) => a + b, 0) / users.length;

    return {
      totalUsers: users.length,
      averageBookingsPerUser,
      bookingsDistribution: bookingsPerUser
    };
  }

  // Statistiques globales
  async getGlobalStatistics() {
    const [users, bookings, listings, reviews] = await Promise.all([
      this.usersRepository.getAllUsers(),
      JSON.parse(await this.bookingRepository.getAll()),
      await this.listingRepository.getAll(),
      await this.reviewRepository.getAll()
    ]);

    return {
      totalUsers: users.length,
      totalBookings: bookings.length,
      totalListings: listings.length,
      totalReviews: reviews.length,
      averageRating: reviews.reduce((acc: number, review: any) => acc + review.rating, 0) / reviews.length
    };
  }
}
