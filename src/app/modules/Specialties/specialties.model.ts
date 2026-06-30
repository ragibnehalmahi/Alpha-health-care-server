import { Schema, model } from 'mongoose';
import { ISpecialties } from './specialties.interface';

const specialtiesSchema = new Schema<ISpecialties>({
    title: { type: String, required: true, unique: true },
    icon: { type: String, required: true }
}, {
    timestamps: true,
    toJSON: { virtuals: true }
});

export const Specialties = model<ISpecialties>('Specialties', specialtiesSchema);
