export interface IUserLoginResponse {
    id: number;
    name: string;
    email: string;
    password: string;
    profile_picture: string | null;
    created_at: string;
    created_by: number | null;
    updated_at: string | null;
    updated_by: number | null;
    userRoles: Array<{ role: { name: string } }>;
}