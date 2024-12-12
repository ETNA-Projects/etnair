import { IUserRegisterResponse } from './userRegisterResponse.interface';

export interface IRegisterResponse {
    message: string;
    token: string;
    user: IUserRegisterResponse;
}