import api from '../services/api';
import { API_ROUTES } from '../constants/routes';
import { IRegisterResponse } from '@/interfaces/registerResponse.interface';
import { RegisterResponseDto } from '@/types/registerResponse.dto';
import { RegisterRequestDto } from '@/types/registerRequest.dto';
import { LoginRequestDto } from '@/types/loginRequest.dto';
import { ILoginResponse } from '@/interfaces/loginResponse.interface';
import { LoginResponseDto } from '@/types/loginResponse.dto';

class UserService {

    /**
     * Service pour s'inscrire.
     * @param userRequest Objet contenant les données nécessaires à l'inscription.
     * @returns Les données de la réponse, incluant le token et les informations utilisateur.
     */
    register = async (userRegister: RegisterRequestDto): Promise<RegisterResponseDto> => {
        try {
            const response = await api.post<IRegisterResponse>(API_ROUTES.REGISTER, userRegister);
            return RegisterResponseDto.fromJson(response.data);
        } catch (error: any) {
            console.error("Erreur dans le service register:", error.message);
            throw new Error(
                error.response?.data?.message || "Erreur lors de l'inscription"
            );
        }
    };

    /**
     * Service pour se connecter.
     * @param email Email de l'utilisateur.
     * @param password Mot de passe de l'utilisateur.
     * @returns Les données de la réponse, incluant le token et les informations utilisateur.
     */
    login = async (userLogin: LoginRequestDto): Promise<LoginResponseDto> => {
        try {
            const response = await api.post<ILoginResponse>(API_ROUTES.LOGIN, userLogin);
            return LoginResponseDto.fromJson(response.data);
        } catch (error: any) {
            console.error("Erreur dans le service login:", error.message);
            throw new Error(
                error.response?.data?.message || "Erreur lors de la connexion"
            );
        }
    };
}

export default new UserService();