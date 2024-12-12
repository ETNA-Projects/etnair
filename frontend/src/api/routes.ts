const API_BASE_URL = "http://localhost:3000/api";

const API_ROUTES = {
    ANNONCES: {
        BASE: `${API_BASE_URL}/annonces`,
        DETAILS: (id: number | string) => `${API_BASE_URL}/annonces/${id}`,
        SEARCH: `${API_BASE_URL}/annonces/search`,
        CREATE: `${API_BASE_URL}/annonces`,
        UPDATE: (id: number | string) => `${API_BASE_URL}/annonces/${id}`,
        DELETE: (id: number | string) => `${API_BASE_URL}/annonces/${id}`,
    },
    BIENS: {
        BASE: `${API_BASE_URL}/biens`,
        DETAILS: (id: number | string) => `${API_BASE_URL}/biens/${id}`,
    },
    AUTH: {
        LOGIN: `${API_BASE_URL}/auth/login`,
        REGISTER: `${API_BASE_URL}/auth/register`,
    },
    USERS: {
        BASE: `${API_BASE_URL}/users`,
        DETAILS: (id: number | string) => `${API_BASE_URL}/users/${id}`,
    },
};

export default API_ROUTES;
