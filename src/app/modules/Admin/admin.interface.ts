import { Document } from 'mongoose';

export type IAdminFilterRequest = {
    name?: string | undefined;
    email?: string | undefined;
    contactNumber?: string | undefined;
    searchTerm?: string | undefined;
}

export interface IAdmin extends Document {
  name: string;
  email: string;
  profilePhoto?: string;
  contactNumber: string;
  isDeleted: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}