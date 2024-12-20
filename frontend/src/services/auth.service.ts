import { ILoginResponse } from "@/interfaces/loginResponse.interface";
import api from "./api";
import { isAxiosError, AxiosError } from "axios";
import { storageService } from "./storage.service";
import { API_ROUTES } from '../constants/routes';
import { ILoginRequest } from "@/interfaces/loginRequest.interface";
import { IRegisterRequest } from "@/interfaces/registerRequest.interface";
import { IRegisterResponse } from "@/interfaces/registerResponse.interface";
import { IUserInfo } from "@/interfaces/userInfo.interface";
// Interface pour typer la réponse attendue
interface RefreshTokenResponse { // TODO A revoir (utiliser le type ILoginResponse)
    accessToken: string;
    refreshToken?: string;
}

export const authService = {
    // Rafraîchir le token avec le refresh token
    async refreshAccessToken(): Promise<string | null> { // TODO A Refaire correctement
        const refreshToken = storageService.getRefreshToken();
        if (!refreshToken) return null;

        try {
            // Utilisation de l'instance Axios configurée
            const response = await api.post<RefreshTokenResponse>("/refresh", {
                refreshToken,
            });

            const { accessToken, refreshToken: newRefreshToken } = response.data;

            storageService.setAccessToken(accessToken);
            if (newRefreshToken) {
                storageService.setRefreshToken(newRefreshToken);
            }

            return accessToken;
        } catch (error) {
            console.error("Échec du rafraîchissement du token :", error);
            authService.logout();
            return null;
        }
    },

    async login(credentials: ILoginRequest): Promise<IUserInfo> {
        try {            
            const response = await api.post<ILoginResponse>(API_ROUTES.LOGIN, credentials);
        
            const { accessToken, refreshToken, user } = response.data;
    
            storageService.setAccessToken(accessToken);
            storageService.setRefreshToken(refreshToken);
    
            return { name: user.name, email: user.email, roles: user.userRoles };
        } catch (error: unknown) {
            if (isAxiosError(error as AxiosError) && (error as AxiosError).response) {
                const axiosError = error as AxiosError;
                console.error("Erreur API :", axiosError.response?.data);
                throw new Error(axiosError.response?.data.error || "Erreur de connexion");
            } else {
                const unexpectedError = error as Error;
                console.error("Erreur inattendue :", unexpectedError.message);
                throw new Error("Une erreur inattendue est survenue");
            }
        }
    },
    

    logout() {
        storageService.clearAllTokens();
        window.location.href = "/login";
    },

    async register(credentials: IRegisterRequest): Promise<IUserInfo> {
        try {            
            const response = await api.post<IRegisterResponse>(API_ROUTES.REGISTER, credentials);
        
            const { accessToken, refreshToken, user } = response.data;
    
            storageService.setAccessToken(accessToken);
            storageService.setRefreshToken(refreshToken);
    
            return { name: user.name, email: user.email, roles: [] };
        } catch (error: unknown) {
            if (isAxiosError(error as AxiosError) && (error as AxiosError).response) {
                const axiosError = error as AxiosError;
                console.error("Erreur API (Register) :", axiosError.response?.data);
                throw new Error(axiosError.response.data.error || "Erreur d'inscription");
            } else {
                console.error("Erreur inattendue (Register) :", (error as Error).message);
                throw new Error("Une erreur inattendue est survenue");
            }
        }
    }
    
};