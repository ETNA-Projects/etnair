import { IUser } from "@/interfaces/user.interface";

export class User implements IUser {
    constructor(
        public id: number,
        public name: string,
        public email: string,
        public password: string,
        public profilePicture: string,
        public createdAt: Date,
        public createdBy: number,
        public updatedAt?: Date,
        public updatedBy?: number
    ) { }

    static fromJson(data: any): User {
        return new User(
            data.id,
            data.name,
            data.email,
            data.password,
            data.profile_picture,
            new Date(data.created_at),
            data.created_by,
            data.updated_at ? new Date(data.updated_at) : undefined,
            data.updated_by
        );
    }
}