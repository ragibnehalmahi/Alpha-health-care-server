import { Schema, model } from 'mongoose';
import { ISchedule } from './schedule.interface';

const scheduleSchema = new Schema<ISchedule>({
    startDateTime: { type: Date, required: true },
    endDateTime: { type: Date, required: true }
}, {
    timestamps: true,
    toJSON: { virtuals: true }
});

export const Schedule = model<ISchedule>('Schedule', scheduleSchema);
