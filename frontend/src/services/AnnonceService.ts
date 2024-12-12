import axios from 'axios';
import Annonce from '../models/annonce.interface'; 
import API_ROUTES from '../api/routes';

class AnnonceService {

    private getAuthHeaders() {
        const token = localStorage.getItem("token");
        if (!token) {
            throw new Error("Token non trouvé. Veuillez vous connecter.");
        }
        return { Authorization: `Bearer ${token}` };
    }

    getAnnonces = async (): Promise<Annonce[]> => {
        try {
            const response = await axios.get(API_ROUTES.ANNONCES.BASE, {
                headers: this.getAuthHeaders(),
            });
            return response.data as Annonce[];
        } catch (error: any) {
            console.error('Erreur dans le service getAnnonces:', error.message);
            throw new Error(error.response?.data?.message || 'Erreur lors de la récupération des annonces');
        }
    };

    getAnnonceById = async (id: string): Promise<Annonce> => {
        try {
            const response = await axios.get(API_ROUTES.ANNONCES.DETAILS(id), {
                headers: this.getAuthHeaders(),
            });
            return response.data;
        } catch (error: any) {
            console.error('Erreur dans le service getAnnonceById:', error.message);
            throw new Error(error.response?.data?.message || 'Erreur lors de la récupération de l\'annonce');
        }
    };

    createAnnonce = async (annonce: Annonce): Promise<void> => {
        try {
            await axios.post(API_ROUTES.ANNONCES.BASE, annonce, {
                headers: this.getAuthHeaders(),
            });
        } catch (error: any) {
            console.error('Erreur dans le service createAnnonce:', error.message);
            throw new Error(error.response?.data?.message || 'Erreur lors de la création de l\'annonce');
        }
    };

    updateAnnonce = async (id: string, annonce: Annonce): Promise<void> => {
        try {
            await axios.put(API_ROUTES.ANNONCES.DETAILS(id), annonce, {
                headers: this.getAuthHeaders(),
            });
        } catch (error: any) {
            console.error('Erreur dans le service updateAnnonce:', error.message);
            throw new Error(error.response?.data?.message || 'Erreur lors de la mise à jour de l\'annonce');
        }
    };

    deleteAnnonce = async (id: string): Promise<void> => {
        try {
            await axios.delete(API_ROUTES.ANNONCES.DETAILS(id), {
                headers: this.getAuthHeaders(),
            });
        } catch (error: any) {
            console.error('Erreur dans le service deleteAnnonce:', error.message);
            throw new Error(error.response?.data?.message || 'Erreur lors de la suppression de l\'annonce');
        }
    };

    searchAnnonces = async (query: string): Promise<Annonce[]> => {
        try {
            const response = await axios.get(API_ROUTES.ANNONCES.SEARCH, {
                params: { query },
                headers: this.getAuthHeaders(),
            });
            return response.data;
        } catch (error: any) {
            console.error('Erreur dans le service searchAnnonces:', error.message);
            throw new Error(error.response?.data?.message || 'Erreur lors de la recherche d\'annonces');
        }
    };
}

export default new AnnonceService();
