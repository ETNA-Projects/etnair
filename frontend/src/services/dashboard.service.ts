import { DashboardData } from '../interfaces/dashboard/dashboardData.interface';
import { GlobalStatistics } from '../interfaces/dashboard/globalStatistics.interface';
import { BookingsByStatus } from '../interfaces/dashboard/bookingsByStatus.interface';
import { TopListing } from '../interfaces/dashboard/topListing.interface';
import { MonthlyRating } from '../interfaces/dashboard/monthlyRating.interface';
import { UserStatistics } from '../interfaces/dashboard/userStatistics.interface';

import { API_ROUTES } from '../constants/routes';

import api from '../services/api';

export class DashboardService {
  private getHeaders() {
    const token = localStorage.getItem('token');
    return {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };
  }

  async getAllDashboardData(): Promise<DashboardData> {
    const response = await api.get<DashboardData>(API_ROUTES.DASHBOARD.ALL, this.getHeaders());
    return response.data;
  }

  async getGlobalStatistics(): Promise<GlobalStatistics> {
    const response = await api.get<GlobalStatistics>(API_ROUTES.DASHBOARD.GLOBAL_STATISTICS, this.getHeaders());
    return response.data;
  }

  async getBookingsByStatus(): Promise<BookingsByStatus> {
    const response = await api.get<BookingsByStatus>(API_ROUTES.DASHBOARD.BOOKINGS_BY_STATUS, this.getHeaders());
    return response.data;
  }

  async getTopBookedListings(): Promise<TopListing[]> {
    const response = await api.get<TopListing[]>(API_ROUTES.DASHBOARD.TOP_LISTINGS, this.getHeaders());
    return response.data;
  }

  async getAverageRatingOverTime(): Promise<MonthlyRating[]> {
    const response = await api.get<MonthlyRating[]>(API_ROUTES.DASHBOARD.RATINGS_OVER_TIME, this.getHeaders());
    return response.data;
  }

  async getUserStatistics(): Promise<UserStatistics> {
    const response = await api.get<UserStatistics>(API_ROUTES.DASHBOARD.USER_STATISTICS, this.getHeaders());
    return response.data;
  }
}

export const dashboardService = new DashboardService();
