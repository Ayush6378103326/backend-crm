import { Schema, model, Document } from 'mongoose';

const jobApplicationSchema = new Schema(
  {
    jobId: { type: String, ref: 'JobPost', required: true },
    applicantId: { type: String, ref: 'User', required: true },
    appliedAt: { type: Date, default: () => new Date() },
    status: { type: String, default: 'pending' }
  },
  { timestamps: false }
);

export interface IJobApplication extends Document {
  applicantId: string;
  jobId: string;
  appliedAt: Date;
  status: string;
}

export const JobApplication = model<IJobApplication>('JobApplication', jobApplicationSchema);
