import { IUserLoginResponse } from './userLoginResponse.interface';

export interface ILoginResponse {
    message: string;
    token: string;
    user: IUserLoginResponse;
}