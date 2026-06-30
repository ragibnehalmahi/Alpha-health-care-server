import { Document, Types } from 'mongoose';

export interface IPrescription extends Document {
    patientId: Types.ObjectId;
    doctorId: Types.ObjectId;
    appointmentId: Types.ObjectId;
    instructions: string;
    followUpDate?: Date;
    createdAt?: Date;
    updatedAt?: Date;
}
