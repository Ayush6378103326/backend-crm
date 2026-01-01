import { Schema, model, Document } from 'mongoose';

const jobPostSchema = new Schema(
  {
    _id: { type: String },
    title: { type: String, required: true },
    department: { type: String, default: 'General' },
    location: { type: String, default: 'Remote' },
    createdBy: { type: String, required: true },
    createdAt: { type: Date, default: () => new Date() }
  },
  { versionKey: false, _id: false }
);

export interface IJobPost extends Document {
  title: string;
  department: string;
  location: string;
  createdBy: string;
  createdAt: Date;
}

export const JobPost = model<IJobPost>('JobPost', jobPostSchema);
