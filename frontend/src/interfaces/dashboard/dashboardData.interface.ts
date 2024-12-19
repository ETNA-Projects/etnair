import { GlobalStatistics } from './globalStatistics.interface';
import { BookingsByStatus } from './bookingsByStatus.interface';
import { MonthlyRating } from './monthlyRating.interface';
import { UserStatistics } from './userStatistics.interface';
import { ListingsByPropertyType } from './listingsByPropertyType.interface';
import { TopListing } from './topListing.interface';

export interface DashboardData {
  globalStats: GlobalStatistics;
  bookingsOverTime: string[];
  bookingsByStatus: BookingsByStatus;
  topListings: TopListing[];
  listingsByType: ListingsByPropertyType;
  ratings: MonthlyRating[];
  userStats: UserStatistics;
} 