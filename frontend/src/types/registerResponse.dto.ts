import { IRegisterResponse } from "@/interfaces/registerResponse.interface";
import { IRegisterRequest } from "@/interfaces/registerRequest.interface";

export class RegisterResponseDto {
    constructor(
        public message: string,
        public token: string,
        public user: IRegisterRequest
    ) { }

    static fromJson(data: IRegisterResponse): RegisterResponseDto {
        return new RegisterResponseDto(
            data.message,
            data.token,
            data.user
        );
    }
}