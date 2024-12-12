import axios from "axios";

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000/api",
    headers: {
        "Content-Type": "application/json",
        'Authorization': 'Bearer ' + validToken()
    },
});

// Intercepteurs pour gérer les erreurs ou les tokens
api.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error("Erreur API :", error.response || error.message);
        return Promise.reject(error);
    }
);

export default api;

function validToken() {
    if (typeof window !== 'undefined') {
        return localStorage.getItem('token');
    }
}

