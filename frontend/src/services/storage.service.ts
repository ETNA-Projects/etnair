export const storageService = {
    getAccessToken(): string | null {
        return localStorage.getItem("accessToken");
    },

    getRefreshToken(): string | null {
        return localStorage.getItem("refreshToken");
    },

    setAccessToken(token: string): void {
        localStorage.setItem("accessToken", token);
    },

    setRefreshToken(token: string): void {
        localStorage.setItem("refreshToken", token);
    },

    clearAllTokens(): void {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
    },

    removeAccessToken(): void {
        localStorage.removeItem("accessToken");
    },

    removeRefreshToken(): void {
        localStorage.removeItem("refreshToken");
    },

    isLoggedIn(): boolean {
        return !!this.getAccessToken();
    },

    saveUserState: (state: { isLoggedIn: boolean; userInfo: { name: string; email: string } | null }) => {
        localStorage.setItem("userState", JSON.stringify(state));
    },
    loadUserState: (): { isLoggedIn: boolean; userInfo: { name: string; email: string } | null } => {
        try {
            const serializedState = localStorage.getItem("userState");
            if (!serializedState) return { isLoggedIn: false, userInfo: null };
            return JSON.parse(serializedState);
        } catch (error) {
            console.error("Erreur lors du chargement de l'état utilisateur :", error);
            return { isLoggedIn: false, userInfo: null };
        }
    },
    clearUserState: () => {
        localStorage.removeItem("userState");
    },
};