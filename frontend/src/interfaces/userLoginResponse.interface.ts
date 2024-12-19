export interface IUserLoginResponse {
    id: number;
    name: string;
    email: string;
    password: string;
    profilePicture: string | null;
    createdAt: string;
    createdBy: number | null;
    updatedAt: string | null;
    updatedBy: number | null;
    userRoles: Array<{ role: { name: string } }>;
}