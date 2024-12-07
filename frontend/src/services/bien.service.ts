import axios from 'axios';
import Bien from '../models/bien.interface';

// Base URL de l'API
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://127.0.0.1:3000/api';

class BienService {

    // Service pour récupérer tous les biens
    getBiens = async (): Promise<Bien[]> => {
        try {
            const response = await axios.get(`${API_BASE_URL}/biens`);
            return response.data;
        } catch (error: any) {
            console.error('Erreur dans le service getBiens:', error.message);
            throw new Error(error.response?.data?.message || 'Erreur lors de la récupération des biens');
        }
    };

    // Service pour récupérer un bien par son ID
    getBienById = async (id: string): Promise<Bien> => {
        try {
            const response = await axios.get(`${API_BASE_URL}/biens/${id}`);
            return response.data;
        } catch (error: any) {
            console.error('Erreur dans le service getBienById:', error.message);
            throw new Error(error.response?.data?.message || 'Erreur lors de la récupération du bien');
        }
    }

    // Service pour créer un bien
    createBien = async (bien: Bien): Promise<void> => {
        try {
            await axios.post(`${API_BASE_URL}/biens`, bien);
        } catch (error: any) {
            console.error('Erreur dans le service createBien:', error.message);
            throw new Error(error.response?.data?.message || 'Erreur lors de la création du bien');
        }
    };

    // Service pour mettre à jour un bien
    updateBien = async (id: string, bien: Bien): Promise<void> => {
        try {
            await axios.put(`${API_BASE_URL}/biens/${id}`, bien);
        } catch (error: any) {
            console.error('Erreur dans le service updateBien:', error.message);
            throw new Error(error.response?.data?.message || 'Erreur lors de la mise à jour du bien');
        }
    };

    // Service pour supprimer un bien
    deleteBien = async (id: string): Promise<void> => {
        try {
            await axios.delete(`${API_BASE_URL}/biens/${id}`);
        } catch (error: any) {
            console.error('Erreur dans le service deleteBien:', error.message);
            throw new Error(error.response?.data?.message || 'Erreur lors de la suppression du bien');
        }
    };
}

export default new BienService();
