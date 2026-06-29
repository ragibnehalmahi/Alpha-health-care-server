import { Document, Types } from 'mongoose';

export type IDoctorScheduleFilterRequest = {
    searchTerm?: string | undefined;
    isBooked?: boolean | undefined;
};

export interface IDoctorSchedule extends Document {
  doctorId: Types.ObjectId;
  scheduleId: Types.ObjectId;
  isBooked: boolean;
  appointmentId?: Types.ObjectId;
}