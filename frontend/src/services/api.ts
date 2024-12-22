import axios, { AxiosRequestConfig } from "axios";
import { storageService } from "./storage.service";
import { authService } from "./auth.service";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://85.31.237.14/api"; // "http://localhost:3000/api";
const api = axios.create({
    baseURL: BASE_URL,
});

api.interceptors.request.use((config) => {
    config.headers = config.headers ?? {};

    const accessToken = storageService.getAccessToken();

    if (accessToken) {
        config.headers["Authorization"] = `Bearer ${accessToken}`;
    }

    // Gestion du Content-Type
    if (config.data instanceof FormData) {
        delete config.headers["Content-Type"];
    } else {
        config.headers["Content-Type"] = "application/json";
    }

    return config;
});

// Intercepteur pour gérer les erreurs et rafraîchir le token si nécessaire
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };

        // Access token expiré
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;
            const newAccessToken = await authService.refreshAccessToken();
            if (newAccessToken) {
                originalRequest.headers = originalRequest.headers ?? {};
                originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;
                return api(originalRequest); // Relancer la requête
            }
        }

        // Refresh token expiré (403)
        if (error.response?.status === 403) {
            console.error("Refresh token invalide ou expiré. Déconnexion de l'utilisateur.");
            authService.logout();
        }

        return Promise.reject(error); // Rejeter l'erreur si non gérée
    }
);

// Logs des requêtes/réponses en mode développement
if (process.env.NODE_ENV === "development") {
    api.interceptors.request.use((config) => {
        console.log("Request:", config);
        return config;
    });

    api.interceptors.response.use((response) => {
        console.log("Response:", response);
        return response;
    });
}

export default api;
