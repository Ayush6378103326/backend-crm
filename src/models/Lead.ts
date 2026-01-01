import { Schema, model, Document } from 'mongoose';

const leadSchema = new Schema(
  {
    lookingFor: { type: String, required: true },
    createdBy: { type: String, ref: 'User', required: true },
    createdAt: { type: Date, default: () => new Date() }
  },
  { versionKey: false }
);

export interface ILead extends Document {
  lookingFor: string;
  createdBy: string;
  createdAt: Date;
}

export const Lead = model<ILead>('Lead', leadSchema);
