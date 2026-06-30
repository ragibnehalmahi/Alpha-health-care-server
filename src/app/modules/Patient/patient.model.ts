import { Schema, model } from 'mongoose';
import { IPatient, IPatientHealthData, IMedicalReport, Gender, BloodGroup, MaritalStatus } from './patient.interface';

const patientHealthDataSchema = new Schema<IPatientHealthData>({
    gender: { type: String, enum: Object.values(Gender), required: true },
    dateOfBirth: { type: String, required: true },
    bloodGroup: { type: String, enum: Object.values(BloodGroup), required: true },
    hasAllergies: { type: Boolean, default: false },
    hasDiabetes: { type: Boolean, default: false },
    height: { type: String, required: true },
    weight: { type: String, required: true },
    smokingStatus: { type: Boolean, default: false },
    dietaryPreferences: { type: String },
    pregnancyStatus: { type: Boolean, default: false },
    mentalHealthHistory: { type: String },
    immunizationStatus: { type: String },
    hasPastSurgeries: { type: Boolean, default: false },
    recentAnxiety: { type: Boolean, default: false },
    recentDepression: { type: Boolean, default: false },
    maritalStatus: { type: String, enum: Object.values(MaritalStatus) }
}, { _id: false });

const medicalReportSchema = new Schema<IMedicalReport>({
    reportName: { type: String, required: true },
    reportLink: { type: String, required: true }
});

const patientSchema = new Schema<IPatient>({
    email: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    profilePhoto: { type: String },
    contactNumber: { type: String },
    address: { type: String },
    isDeleted: { type: Boolean, default: false },
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    patientHealthData: { type: patientHealthDataSchema },
    medicalReport: [medicalReportSchema]
}, {
    timestamps: true,
    toJSON: { virtuals: true }
});

export const Patient = model<IPatient>('Patient', patientSchema);
