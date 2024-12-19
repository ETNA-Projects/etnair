import { useQuery } from '@tanstack/react-query';
import ListingService from '@/services/listing.service';

export const useListings = (searchParams, currentPage) => {
  return useQuery(
    ['listings', searchParams, currentPage],
    async () => {
      const response = await ListingService.searchListings(
        searchParams.location,
        searchParams.startDate ? searchParams.startDate.toISOString() : '',
        searchParams.endDate ? searchParams.endDate.toISOString() : '',
        currentPage
      );
      return response;
    },
    { keepPreviousData: true }
  );
};
