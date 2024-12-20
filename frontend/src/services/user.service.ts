import api from "./api";
import { API_ROUTES } from "../constants/routes";
import { IUserLoginResponse } from "@/interfaces/userLoginResponse.interface";
import { IPictureRequest } from "@/interfaces/userProfilePicture.interface";

class UserService {
  async getCurrentUser(accessToken: string): Promise<IUserLoginResponse> {
    try {
      const response = await api.get<IUserLoginResponse>(
        API_ROUTES.CURRENT_USER,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );
      return response.data;
    } catch (error: any) {
      console.error(
        "Erreur lors de la récupération des données utilisateur :",
        error.message
      );
      throw new Error(
        error.response?.data?.message ||
          "Erreur lors de la récupération des données utilisateur"
      );
    }
  }

  async updateProfilePicture(
    file: File,
    token: string
  ): Promise<IPictureRequest> {
    const formData = new FormData();
    formData.append("image", file);

    try {
      const response = await api.put<IPictureRequest>(
        API_ROUTES.UPDATE_PROFILE_PICTURE,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data;
    } catch (error: any) {
      console.error("Erreur lors de l'upload de l'image :", error.message);
      throw new Error(
        error.response?.data?.message || "Erreur lors de l'upload de l'image"
      );
    }
  }

  async updateUserField(
    field: "name" | "email",
    value: string,
    token: string
  ): Promise<IUserInfo> {
    try {
      const response = await api.put<IUserInfo>(
        API_ROUTES.UPDATE_USER,
        { [field]: value },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data;
    } catch (error: any) {
      console.error("Erreur lors de la mise à jour :", error.message);
      throw new Error(
        error.response?.data?.message || "Erreur lors de la mise à jour"
      );
    }
  }
}

export default new UserService();
