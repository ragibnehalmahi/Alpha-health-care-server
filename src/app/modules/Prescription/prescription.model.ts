import { Schema, model } from 'mongoose';
import { IPrescription } from './prescription.interface';

const prescriptionSchema = new Schema<IPrescription>({
    patientId: { type: Schema.Types.ObjectId, ref: 'Patient', required: true },
    doctorId: { type: Schema.Types.ObjectId, ref: 'Doctor', required: true },
    appointmentId: { type: Schema.Types.ObjectId, ref: 'Appointment', required: true, unique: true },
    instructions: { type: String, required: true },
    followUpDate: { type: Date }
}, {
    timestamps: true,
    toJSON: { virtuals: true }
});

export const Prescription = model<IPrescription>('Prescription', prescriptionSchema);
