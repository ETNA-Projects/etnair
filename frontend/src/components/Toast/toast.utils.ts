import { toast } from "react-toastify";
import { defaultToastConfig } from "./toast.config";

// Fonction pour afficher un toast de succès
export const showSuccessToast = (message: string) => {
    toast.success(message, defaultToastConfig);
};

// Fonction pour afficher un toast d'erreur
export const showErrorToast = (message: string) => {
    toast.error(message, defaultToastConfig);
};