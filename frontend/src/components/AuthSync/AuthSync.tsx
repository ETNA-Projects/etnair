"use client";

import { useEffect } from "react";
import { useAppDispatch } from "@/redux/hooks";
import { login } from "@/redux/slices/userSlice";
import { storageService } from "@/services/storage.service";

const AuthSync = () => {
    const dispatch = useAppDispatch();

    useEffect(() => {
        // Charger l'état utilisateur depuis localStorage au démarrage
        const userState = storageService.loadUserState();
        if (userState.isLoggedIn && userState.userInfo) {
            dispatch(login(userState.userInfo));
        }
    }, [dispatch]);

    return null;
};

export default AuthSync;