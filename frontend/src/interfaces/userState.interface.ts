import { IUserInfo } from "./userInfo.interface";

export interface IUserState {
  isLoggedIn: boolean;
  userInfo: IUserInfo | null;
}