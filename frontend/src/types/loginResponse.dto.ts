import { ILoginResponse } from "@/interfaces/loginResponse.interface";
import { IUserLoginResponse } from "@/interfaces/userLoginResponse.interface";

export class LoginResponseDto {
    constructor(
        public message: string,
        public accessToken: string,
        public user: IUserLoginResponse
    ) { }

    static fromJson(data: ILoginResponse): LoginResponseDto {
        return new LoginResponseDto(
            data.message,
            data.accessToken,
            data.user
        );
    }
}