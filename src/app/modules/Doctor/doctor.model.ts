import { Schema, model } from 'mongoose';
import { IDoctor, ISpecialties } from './doctor.interface';

const doctorSpecialtySchema = new Schema<ISpecialties>({
    specialtiesId: { type: String, required: true },
    isDeleted: { type: Boolean, default: false }
}, { _id: false });

const doctorSchema = new Schema<IDoctor>({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    profilePhoto: { type: String },
    contactNumber: { type: String, required: true },
    address: { type: String },
    registrationNumber: { type: String, required: true },
    experience: { type: Number, default: 0 },
    gender: { type: String, enum: ['MALE', 'FEMALE'], required: true },
    appointmentFee: { type: Number, required: true },
    qualification: { type: String, required: true },
    currentWorkingPlace: { type: String, required: true },
    designation: { type: String, required: true },
    isDeleted: { type: Boolean, default: false },
    averageRating: { type: Number, default: 0.0 },
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    doctorSpecialties: [doctorSpecialtySchema]
}, {
    timestamps: true,
    toJSON: { virtuals: true }
});

export const Doctor = model<IDoctor>('Doctor', doctorSchema);
