import { IRegisterResponse } from "@/interfaces/registerResponse.interface";
import { IUserRegisterResponse } from "@/interfaces/userRegisterResponse.interface";

export class RegisterResponseDto {
    constructor(
        public message: string,
        public token: string,
        public user: IUserRegisterResponse
    ) { }

    static fromJson(data: IRegisterResponse): RegisterResponseDto {
        return new RegisterResponseDto(
            data.message,
            data.token,
            data.user
        );
    }
}