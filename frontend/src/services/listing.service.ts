import { IListing } from '../interfaces/listing.interface';
import api from '../services/api';
import { API_ROUTES } from '../constants/routes';
import { Listing } from '@/models/listing.model';
import { ListingCreationRequestDto } from '@/types/listingCreationRequest.dto';
import { Utils } from '@/utils/utils';

class ListingService {
  // Service pour récupérer toutes les annonces
  getListings = async (): Promise<Listing[]> => {
    try {
      const response = await api.get<IListing[]>(API_ROUTES.LISTINGS);
      // Utilisation de la méthode fromJson pour transformer les données
      return response.data.map(Listing.fromJson);
    } catch (error: any) {
      console.error("Erreur dans le service getListings:", error.message);
      throw new Error(
        error.response?.data?.message ||
        "Error during the retrieval of the listings"
      );
    }
  };

  // Service pour récupérer une annonce par son ID
  getListingById = async (id: string): Promise<Listing> => {
    try {
      const response = await api.get<IListing>(API_ROUTES.LISTING_BY_ID(id));
      return Listing.fromJson(response.data);
    } catch (error: any) {
      console.error("Erreur dans le service getListingById:", error.message);
      throw new Error(
        error.response?.data?.message ||
        "Error during the retrieval of the listing"
      );
    }
  };

  async createListing(listing: ListingCreationRequestDto): Promise<Listing> {
    try {
      // Convertir en FormData
      const formData = Utils.objectToFormData(listing);
      console.log('formData', formData);
      const response = await api.post<IListing>(API_ROUTES.CREATE_LISTING, formData);
      return Listing.fromJson(response.data);
    } catch (error: any) {
      console.error("Erreur lors de la création de l'annonce:", error.message);
      throw new Error(
        error.response?.data?.message || "Erreur lors de la création de l'annonce"
      );
    }
  }

  // Service pour mettre à jour une annonce
  updateListing = async (id: string, listing: Listing): Promise<Listing> => {
    try {
      const response = await api.put<IListing>(API_ROUTES.UPDATE_LISTING(id), listing);
      return Listing.fromJson(response.data);
    } catch (error: any) {
      console.error("Erreur dans le service updateListing:", error.message);
      throw new Error(
        error.response?.data?.message ||
        "Error during the update of the listing"
      );
    }
  };

  // Service pour supprimer une annonce
  deleteListing = async (id: string): Promise<Listing> => {
    try {
      const response = await api.delete<IListing>(API_ROUTES.DELETE_LISTING(id));
      return Listing.fromJson(response.data);
    } catch (error: any) {
      console.error("Erreur dans le service deleteListing:", error.message);
      throw new Error(
        error.response?.data?.message ||
        "Error during the deletion of the listing"
      );
    }
  };

  // Service pour récupérer toutes les annonces
  getMyListings = async (): Promise<Listing[]> => {
    try {
      const response = await api.get<IListing[]>(API_ROUTES.MY_LISTINGS);
      // Utilisation de la méthode fromJson pour transformer les données
      return response.data.map(Listing.fromJson);
    } catch (error: any) {
      console.error("Erreur dans le service getListings:", error.message);
      throw new Error(
        error.response?.data?.message ||
        "Error during the retrieval of the listings"
      );
    }
  };

  //service pour rechercher des annonces
  searchListings = async (
    location: string = '',
    startDate: string = '',
    endDate: string = '',
    page: number = 1,
    limit: number = 12,
    orderBy: string = 'createdAt',
    order: 'asc' | 'desc' = 'desc'
  ): Promise<{ data: Listing[]; pagination: { total: number; totalPages: number; page: number } }> => {
    try {
      const response = await api.get(API_ROUTES.LISTING_SEARCH, {
        params: { location, startDate, endDate, page, limit, orderBy, order },
      });

      const { data, pagination } = response.data;
      if (Array.isArray(data)) {
        return {
          data: data.map(Listing.fromJson),
          pagination,
        };
      } else {
        throw new Error('Les données des annonces ne sont pas un tableau');
      }
    } catch (error: any) {
      console.error('Erreur dans le service searchListings:', error.message);
      throw new Error(
        error.response?.data?.message || 'Erreur pendant la recherche des annonces'
      );
    }
  };


}
export default new ListingService();
