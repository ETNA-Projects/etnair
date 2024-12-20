import { toast } from "react-toastify";
import { defaultToastConfig } from "./toast.config";

export const showSuccessToast = (message: string) => {
    const toastId = toast.success(message, defaultToastConfig);
    setTimeout(() => {
        toast.dismiss(toastId);
    }, 3000);
};

export const showErrorToast = (message: string) => {
    const toastId = toast.error(message, defaultToastConfig);
    setTimeout(() => {
        toast.dismiss(toastId);
    }, 3000);
};
