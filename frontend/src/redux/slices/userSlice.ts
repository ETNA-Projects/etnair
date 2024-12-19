import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Interface pour les informations utilisateur
interface UserInfo {
	name: string;
	email: string;
	roles: Array<{ role: { name: string } }>;
}

// Interface pour l'état utilisateur
interface UserState {
	isLoggedIn: boolean;
	userInfo: UserInfo | null;
}

// Charger l'état initial depuis localStorage
const loadUserStateFromLocalStorage = (): UserState => {
	if (typeof window === "undefined") {
		// Si côté serveur, retourne l'état par défaut
		return { isLoggedIn: false, userInfo: null };
	}
	try {
		const serializedState = localStorage.getItem("userState");
		if (serializedState === null) {
			return { isLoggedIn: false, userInfo: null }; // État par défaut
		}
		return JSON.parse(serializedState) as UserState;
	} catch (error) {
		console.error("Erreur lors du chargement de l'état utilisateur :", error);
		return { isLoggedIn: false, userInfo: null };
	}
};

const initialState: UserState = loadUserStateFromLocalStorage();

// Définir le slice Redux
export const userSlice = createSlice({
	name: "user",
	initialState,
	reducers: {
		login: (state, action: PayloadAction<UserInfo>) => {
			state.isLoggedIn = true;
			state.userInfo = action.payload;
			// Sauvegarder dans localStorage
			localStorage.setItem("userState", JSON.stringify(state));
		},
		logout(state) {
			state.isLoggedIn = false;
			state.userInfo = null;

			// Supprimer de localStorage
			localStorage.removeItem("userState");
		},
		register(state, action: PayloadAction<UserInfo>) {
			state.isLoggedIn = true;
			state.userInfo = action.payload;

			// Sauvegarder dans localStorage
			localStorage.setItem("userState", JSON.stringify(state));
		}
	},
});

export const { login, logout, register } = userSlice.actions;
export default userSlice.reducer;