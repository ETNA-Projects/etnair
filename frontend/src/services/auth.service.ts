import { ILoginResponse } from "@/interfaces/loginResponse.interface";
import api from "./api";
import { isAxiosError, AxiosError } from "axios";
import { storageService } from "./storage.service";
import { API_ROUTES } from "../constants/routes";
import { ILoginRequest } from "@/interfaces/loginRequest.interface";
import { IRegisterRequest } from "@/interfaces/registerRequest.interface";
import { IRegisterResponse } from "@/interfaces/registerResponse.interface";
import { IUserInfo } from "@/interfaces/userInfo.interface";

// Interface pour typer la réponse attendue
interface RefreshTokenResponse {
  accessToken: string;
  refreshToken?: string;
}

export const authService = {
    async refreshAccessToken(): Promise<string | null> {
      const refreshToken = storageService.getRefreshToken();
      if (!refreshToken) {
        console.warn("Aucun refresh token disponible.");
        return null;
      }
  
      try {
        const response = await api.post<RefreshTokenResponse>(API_ROUTES.REFRESH, {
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
        return null;
      }
    },

  async login(credentials: ILoginRequest): Promise<IUserInfo> {
    try {
      const response = await api.post<ILoginResponse>(
        API_ROUTES.LOGIN,
        credentials
      );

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

  async logout() {
    try {
      await api.post(API_ROUTES.LOGOUT);
      storageService.clearAllTokens();
      window.location.href = API_ROUTES.LOGIN;
    } catch (error: unknown) {
      console.error("Erreur lors de la déconnexion :", error);
      storageService.clearAllTokens();
      window.location.href = API_ROUTES.LOGIN;
    }
  },

  async register(credentials: IRegisterRequest): Promise<IUserInfo> {
    try {
      const response = await api.post<IRegisterResponse>(
        API_ROUTES.REGISTER,
        credentials
      );

      const { accessToken, refreshToken, user } = response.data;

      storageService.setAccessToken(accessToken);
      storageService.setRefreshToken(refreshToken);

      return { name: user.name, email: user.email, roles: [] };
    } catch (error: unknown) {
      if (isAxiosError(error as AxiosError) && (error as AxiosError).response) {
        const axiosError = error as AxiosError;
        console.error("Erreur API (Register) :", axiosError.response?.data);
        throw new Error(axiosError.response?.data.error || "Erreur d'inscription");
      } else {
        console.error("Erreur inattendue (Register) :", (error as Error).message);
        throw new Error("Une erreur inattendue est survenue");
      }
    }
  },
  // service pour l'email de réinitialisation du mot de passe'
  async ForgotPassword(email: string): Promise<void> {
    try {
      const response = await api.post<{ message: string }>(
        API_ROUTES.FORGOT_PASSWORD,
        { email }
      );
  
      if (response.data.message) {
        const data = response.data as { message: string };
        console.log(data.message);
      }
    } catch (error: unknown) {
      if (isAxiosError(error as AxiosError) && (error as AxiosError).response) {
        const axiosError = error as AxiosError;
        console.error("Erreur API (Forgot Password) :", axiosError.response?.data);
        throw new Error(
          axiosError.response?.data.error || "Erreur de réinitialisation du mot de passe"
        );
      } else {
        console.error("Erreur inattendue (Forgot Password) :", (error as Error).message);
        throw new Error("Une erreur inattendue est survenue lors de la réinitialisation du mot de passe");
      }
    }
  },
  // service pour réinitialiser le mot de passe
  async resetPassword(token: string | null, newPassword: string): Promise<void> {
    if (!token) {
      throw new Error("Token manquant.");
    }
  
    try {
      console.log("Payload envoyé :", { token, newPassword });
  
      const response = await api.post(API_ROUTES.RESET_PASSWORD, {
        token,
        newPassword, // Mettre newPassword ici au lieu de password
      });
      const data = response.data as { message: string };
      console.log(data.message);
    } catch (error: unknown) {
      if (isAxiosError(error as AxiosError) && (error as AxiosError).response) {
        const axiosError = error as AxiosError;
        throw new Error(axiosError.response?.data.error || "Erreur lors de la réinitialisation du mot de passe");
      }
      throw new Error("Une erreur inattendue est survenue.");
    }
  }  
  
};
