import { UserRole } from "../modules/User/user.interface";

export type IAuthUser = {
    email: string;
    role: UserRole
} | null;