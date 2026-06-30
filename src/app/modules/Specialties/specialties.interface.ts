import { Document } from 'mongoose';

export interface ISpecialties extends Document {
    title: string;
    icon: string;
    createdAt?: Date;
    updatedAt?: Date;
}
