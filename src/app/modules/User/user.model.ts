import { Schema, model } from 'mongoose';
import { IUser, UserRole, UserStatus } from './user.interface';

const userSchema = new Schema<IUser>({
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        select: false
    },
    role: {
        type: String,
        enum: Object.values(UserRole),
        required: true
    },
    needPasswordChange: {
        type: Boolean,
        default: true
    },
    status: {
        type: String,
        enum: Object.values(UserStatus),
        default: UserStatus.ACTIVE
    }
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
    }
});

export const User = model<IUser>('User', userSchema);
