export interface IUser {
    id: number;
    name: string;
    email: string;
    password: string;
    profile_picture: string;
    created_at: Date;
    created_by: number;
    updated_at?: Date;
    updated_by?: number;
}