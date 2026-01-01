import { Schema, model, Document } from 'mongoose';

const ticketPurchaseSchema = new Schema(
    {
        userId: { type: String, ref: 'User', required: true }, // Using String ID as per User model
        eventName: { type: String, required: true },
        location: { type: String, default: 'Online' },
        ticketType: { type: String, required: true }, // e.g., "VIP", "General", "Early Bird"
        cost: { type: Number, required: true },
        purchasedAt: { type: Date, default: () => new Date() }
    },
    { timestamps: true }
);

export interface ITicketPurchase extends Document {
    userId: string;
    eventName: string;
    location: string;
    ticketType: string;
    cost: number;
    purchasedAt: Date;
}

export const TicketPurchase = model<ITicketPurchase>('TicketPurchase', ticketPurchaseSchema);
