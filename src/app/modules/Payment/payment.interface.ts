import { Document, Types } from 'mongoose';
import { PaymentStatus } from '../Appointment/appointment.interface';

export interface IPayment extends Document {
    appointmentId: Types.ObjectId;
    amount: number;
    transactionId: string;
    status: PaymentStatus;
    paymentGatewayData?: any;
    createdAt?: Date;
    updatedAt?: Date;
}
