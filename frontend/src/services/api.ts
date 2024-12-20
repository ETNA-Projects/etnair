import axios from "axios";
import { storageService } from "./storage.service";
import { authService } from "./auth.service";

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000/api",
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
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;
            const newAccessToken = await authService.refreshAccessToken();
            if (newAccessToken) {
                originalRequest.headers = originalRequest.headers ?? {};
                originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;
                return api(originalRequest);
            }
        }

        return Promise.reject(error);
    }
);

export default api;