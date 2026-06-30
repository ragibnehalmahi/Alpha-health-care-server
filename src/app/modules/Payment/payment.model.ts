import { Schema, model } from 'mongoose';
import { IPayment } from './payment.interface';
import { PaymentStatus } from '../Appointment/appointment.interface';

const paymentSchema = new Schema<IPayment>({
    appointmentId: { type: Schema.Types.ObjectId, ref: 'Appointment', required: true, unique: true },
    amount: { type: Number, required: true },
    transactionId: { type: String, required: true, unique: true },
    status: { type: String, enum: Object.values(PaymentStatus), default: PaymentStatus.UNPAID },
    paymentGatewayData: { type: Schema.Types.Mixed }
}, {
    timestamps: true,
    toJSON: { virtuals: true }
});

export const Payment = model<IPayment>('Payment', paymentSchema);
