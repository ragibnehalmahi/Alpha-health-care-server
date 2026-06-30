import { Document } from 'mongoose';

export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  DOCTOR = 'DOCTOR',
  PATIENT = 'PATIENT'
}

export enum UserStatus {
  ACTIVE = 'ACTIVE',
  BLOCKED = 'BLOCKED',
  DELETED = 'DELETED'
}

export interface IUser extends Document {
  email: string;
  password?: string;
  role: UserRole;
  needPasswordChange: boolean;
  status: UserStatus;
  createdAt?: Date;
  updatedAt?: Date;
}
