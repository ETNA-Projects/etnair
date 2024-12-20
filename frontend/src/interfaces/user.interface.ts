export interface IUser {
    id: number;
    name: string;
    email: string;
    password: string;
    profilePicture: string;
    createdAt: Date;
    createdBy: number;
    updatedAt?: Date;
    updatedBy?: number;
}