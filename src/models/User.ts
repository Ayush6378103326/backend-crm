import { Schema, model, Document } from 'mongoose';

const userSchema = new Schema(
  {
    _id: { type: String },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, default: '' },
    joinedAt: { type: Date, default: () => new Date() },
    createdLeadsToday: [{ type: String, ref: 'Lead' }]
  },
  { timestamps: true, _id: false }
);

export interface IUser extends Document {
  name: string;
  email: string;
  phone: string;
  joinedAt: Date;
}

export const User = model<IUser>('User', userSchema);
