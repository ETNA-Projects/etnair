import { IUserLoginResponse } from './userLoginResponse.interface';

export interface ILoginResponse {
    message: string;
    user: IUserLoginResponse;
    accessToken: string;
    refreshToken: string;
}