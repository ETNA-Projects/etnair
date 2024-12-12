import { IRegisterRequest } from "@/interfaces/registerRequest.interface";

export class RegisterRequestDto {
    constructor(
        public name: string,
        public email: string,
        public password: string
    ) { }

    static fromJson(data: IRegisterRequest): RegisterRequestDto {
        return new RegisterRequestDto(
            data.name,
            data.email,
            data.password
        );
    }
}