import { Schema, model } from 'mongoose';
import { IDoctorSchedule } from './doctorSchedule.interface';

const doctorScheduleSchema = new Schema<IDoctorSchedule>({
    doctorId: { type: Schema.Types.ObjectId, ref: 'Doctor', required: true },
    scheduleId: { type: Schema.Types.ObjectId, ref: 'Schedule', required: true },
    isBooked: { type: Boolean, default: false },
    appointmentId: { type: Schema.Types.ObjectId, ref: 'Appointment' }
}, {
    timestamps: true,
    toJSON: { virtuals: true }
});

// Since the DB uses a combination of properties as a unique constraint often in Many-to-Many
doctorScheduleSchema.index({ doctorId: 1, scheduleId: 1 }, { unique: true });

export const DoctorSchedule = model<IDoctorSchedule>('DoctorSchedule', doctorScheduleSchema);
