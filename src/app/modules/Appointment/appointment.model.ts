import { Schema, model, Types } from 'mongoose';
import { IAppointment, AppointmentStatus, PaymentStatus } from './appointment.interface';

const appointmentSchema = new Schema<IAppointment>({
    patientId: { type: Schema.Types.ObjectId, ref: 'Patient', required: true },
    doctorId: { type: Schema.Types.ObjectId, ref: 'Doctor', required: true },
    scheduleId: { type: Schema.Types.ObjectId, ref: 'Schedule', required: true },
    videoCallingId: { type: String, required: true },
    status: { type: String, enum: Object.values(AppointmentStatus), default: AppointmentStatus.SCHEDULED },
    paymentStatus: { type: String, enum: Object.values(PaymentStatus), default: PaymentStatus.UNPAID }
}, {
    timestamps: true,
    toJSON: { virtuals: true }
});

export const Appointment = model<IAppointment>('Appointment', appointmentSchema);
