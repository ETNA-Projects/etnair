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
			const response = await api.post<IListing>(API_ROUTES.CREATE_LISTING, formData);
			console.log("Réponse de la création de l'annonce:", response.data);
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
}

export default new ListingService();