import axios from "axios";

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000/api",
    headers: {
        'Authorization': 'Bearer ' + validToken(), // En-tête Authorization pour les requêtes authentifiées
    },
});

// Intercepteur pour ajuster dynamiquement les en-têtes
api.interceptors.request.use((config) => {

    config.headers = config.headers || {};

    if (config.data instanceof FormData) {
        // Axios gère automatiquement le Content-Type pour FormData
        delete config.headers["Content-Type"];
    } else {
        // Fixer Content-Type pour les requêtes JSON
        config.headers["Content-Type"] = "application/json";
    }

    return config;
});

// Intercepteur pour gérer les erreurs
api.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error("Erreur API :", error.response || error.message);
        return Promise.reject(error);
    }
);

export default api;

function validToken() {
    if (typeof window !== "undefined") {
        return localStorage.getItem("token");
    }
}