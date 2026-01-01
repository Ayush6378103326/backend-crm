import { Schema, model, Document } from 'mongoose';

const boostPurchaseSchema = new Schema(
    {
        userId: { type: String, ref: 'User', required: true },
        jobPostId: { type: String, ref: 'JobPost' }, // Reference to the boosted post
        boostType: { type: String, required: true },
        cost: { type: Number, required: true },
        purchasedAt: { type: Date, default: () => new Date() }
    },
    { timestamps: true }
);

export interface IBoostPurchase extends Document {
    userId: string;
    jobPostId?: string;
    boostType: string;
    cost: number;
    purchasedAt: Date;
}

export const BoostPurchase = model<IBoostPurchase>('BoostPurchase', boostPurchaseSchema);
