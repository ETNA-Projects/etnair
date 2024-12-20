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
    var today = new Date();
    var lastDayOfMonth = new Date(today.getFullYear(), today.getMonth()+1, 0);
    const sixMonthsAgo = new Date(lastDayOfMonth.getFullYear(), lastDayOfMonth.getMonth() - 6, lastDayOfMonth.getDate());

    bookings.forEach((booking: any) => {
      const date = new Date(booking.startDate);
      if (date >= sixMonthsAgo && date <= lastDayOfMonth) {
        const monthYear = `${date.getMonth() + 1}/${date.getFullYear()}`;
        bookingsByMonth[monthYear] = (bookingsByMonth[monthYear] || 0) + 1;
      }
    });

    // Trier les réservations par date (année puis mois)
    const sortedBookingsByMonth = Object.entries(bookingsByMonth)
      .sort(([a], [b]) => {
        const [monthA, yearA] = a.split('/').map(Number);
        const [monthB, yearB] = b.split('/').map(Number);
        return yearA - yearB || monthA - monthB;
      })
      .map(([monthYear, count]) => ({ moisAnnee: monthYear, nombreDeReservations: count }));

    return sortedBookingsByMonth;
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

    // Assurez-vous que les identifiants de listing sont des nombres valides
    const validListings = Object.entries(listingCount).filter(([listingId]) => !isNaN(Number(listingId)));

    const sortedListings = validListings
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([listingId]) => listingId);

    const topListings = await Promise.all(
      sortedListings.map(async (listingId) => {
        const listing = await this.listingRepository.getById(Number(listingId));
        return listing;
      })
    );

    return topListings.filter(listing => listing !== null);
  }
  async getListingsByPropertyType() {
    const listings = await this.listingRepository.getAll();
    const propertyTypeCountByMonth: { [key: string]: { [key: string]: number } } = {};

    listings.forEach((listing: any) => {
      const date = new Date(listing.createdAt);
      const monthYear = `${date.getMonth() + 1}/${date.getFullYear()}`;

      if (!propertyTypeCountByMonth[monthYear]) {
        propertyTypeCountByMonth[monthYear] = {};
      }

      propertyTypeCountByMonth[monthYear][listing.propertytype] = 
        (propertyTypeCountByMonth[monthYear][listing.propertytype] || 0) + 1;
    });

    // Trier par date année puis mois
    const sortedPropertyTypeCountByMonth = Object.entries(propertyTypeCountByMonth)
      .sort(([a], [b]) => {
        const [monthA, yearA] = a.split('/').map(Number);
        const [monthB, yearB] = b.split('/').map(Number);
        return yearA - yearB || monthA - monthB;
      })
      .slice(-6) // Prendre les 6 derniers mois
      .reduce((acc: { [key: string]: { [key: string]: number } }, [monthYear, count]) => {
        acc[monthYear] = count;
        return acc;
      }, {} as { [key: string]: { [key: string]: number } });

    return sortedPropertyTypeCountByMonth;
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

    //Trier par date année puis mois
    const sortedAverageRatings = Object.entries(averageRatings)
      .sort(([a], [b]) => {
        const [monthA, yearA] = a.split('/').map(Number);
        const [monthB, yearB] = b.split('/').map(Number);
        return yearA - yearB || monthA - monthB;
      })
      .map(([monthYear, rating]) => ({ monthYear, rating }));


    return sortedAverageRatings;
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

    // Calculer le pourcentage d'évolution du nombre d'utilisateurs par rapport au mois précédent
    const currentMonth = new Date().getMonth() + 1;
    const currentYear = new Date().getFullYear();
    const previousMonth = currentMonth === 1 ? 12 : currentMonth - 1;
    const previousMonthYear = currentMonth === 1 ? currentYear - 1 : currentYear;

    const usersPreviousMonth = users.filter((user: any) => {
      const userDate = new Date(user.createdAt);
      return userDate.getMonth() + 1 === previousMonth && userDate.getFullYear() === previousMonthYear;
    });

    const usersCurrentMonth = users.filter((user: any) => {
      const userDate = new Date(user.createdAt);
      return userDate.getMonth() + 1 === currentMonth && userDate.getFullYear() === currentYear;
    });

    const userGrowthRate = usersPreviousMonth.length > 0 
      ? ((usersCurrentMonth.length - usersPreviousMonth.length) / usersPreviousMonth.length) * 100 
      : 0; // Si le mois précédent n'a pas d'utilisateurs, éviter la division par zéro

    return {
      totalUsers: users.length,
      averageBookingsPerUser,
      bookingsDistribution: bookingsPerUser,
      userGrowthRate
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

    const currentMonth = new Date().getMonth()+1;
    console.log(currentMonth);
    const currentYear = new Date().getFullYear();
    const previousMonth = currentMonth === 1 ? 12 : currentMonth - 1;
    console.log(previousMonth);

    const previousMonthYear = currentMonth === 1 ? currentYear - 1 : currentYear;


    const bookingsCurrentMonth = bookings.filter((booking: any) => {
      const bookingDate = new Date(booking.startDate);
      return bookingDate.getMonth() + 1 === currentMonth && bookingDate.getFullYear() === currentYear;
    });

    console.log(currentMonth, currentYear);
    console.log(previousMonth, previousMonthYear);
    
    console.log("Current month bookings");
    bookings.forEach((booking: any) => {
      const bookingDate = new Date(booking.startDate);
      if(bookingDate.getMonth() + 1 === currentMonth && bookingDate.getFullYear() === currentYear){
        console.log(booking.startDate);
      }
    });

    console.log("Previous month bookings");
    bookings.forEach((booking: any) => {
      const bookingDate = new Date(booking.startDate);
      if(bookingDate.getMonth() + 1 === previousMonth && bookingDate.getFullYear() === previousMonthYear){
        console.log(booking.startDate);
      }
    });

    const totalUsers = users.length;
    const totalBookings = bookings.length;
    const totalListings = listings.length;
    const totalReviews = reviews.length;
    const averageRating = reviews.reduce((acc: number, review: any) => acc + review.rating, 0) / reviews.length;

    const currentMonthUsers = users.filter((user: any) => {
      const userDate = new Date(user.createdAt);
      return userDate.getMonth() + 1 === currentMonth && userDate.getFullYear() === currentYear;
    }).length;


    const currentMonthListings = listings.filter((listing: any) => {
      const listingDate = new Date(listing.createdAt);
      return listingDate.getMonth() + 1 === currentMonth && listingDate.getFullYear() === currentYear;
    }).length;


    const currentMonthReviews = reviews.filter((review: any) => {
      const reviewDate = new Date(review.createdAt);
      return reviewDate.getMonth() + 1 === currentMonth && reviewDate.getFullYear() === currentYear;
    }).length;

    const userGrowthRate = currentMonthUsers;

    console.log(bookingsCurrentMonth.length);
    const bookingGrowthRate = (bookingsCurrentMonth.length + bookings.length) / bookings.length;
    const listingGrowthRate = (currentMonthListings + listings.length) / listings.length;
    const reviewGrowthRate = (currentMonthReviews + reviews.length) / reviews.length;
   

    return {
      totalUsers,
      totalBookings,
      totalListings,
      totalReviews,
      averageRating,
      userGrowthRate,
      bookingGrowthRate,
      listingGrowthRate,
      reviewGrowthRate,
    };
  }
}