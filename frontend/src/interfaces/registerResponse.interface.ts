import { IUserRegisterResponse } from './userRegisterResponse.interface';

export interface IRegisterResponse {
    message: string;
    accessToken: string;
    refreshToken: string;
    user: IUserRegisterResponse;
}