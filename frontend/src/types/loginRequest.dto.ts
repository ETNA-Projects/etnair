import { ILoginRequest } from "@/interfaces/loginRequest.interface";

export class LoginRequestDto {
    constructor(
        public email: string,
        public password: string
    ) { }

    static fromJson(data: ILoginRequest): LoginRequestDto {
        return new LoginRequestDto(
            data.email,
            data.password
        );
    }
}