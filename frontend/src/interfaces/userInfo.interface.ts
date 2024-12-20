export interface IUserInfo {
  name: string;
  email: string;
  roles: Array<{ role: { name: string } }>;
}