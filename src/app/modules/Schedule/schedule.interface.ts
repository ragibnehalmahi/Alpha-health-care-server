import { Document } from 'mongoose';

export type ISchedulePayload = {
    startDate: string;
    endDate: string;
    startTime: string;
    endTime: string;
}

export interface ISchedule extends Document {
  startDateTime: Date;
  endDateTime: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export type IFilterRequest = {
    startDate?: string | undefined;
    endDate?: string | undefined;
}