import { Request, Response } from 'express';
import { JobApplication } from '../models/JobApplication';

const startOfToday = (): Date => {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return date;
};

export const getDailyApplications = async (_req: Request, res: Response): Promise<void> => {
  try {
    const applications = await JobApplication.find({ appliedAt: { $gte: startOfToday() } })
      .populate('applicantId', 'name email')
      .populate('jobId', 'title')
      .sort({ appliedAt: -1 })
      .lean();

    res.json(
      applications.map((app) => ({
        applicant: app.applicantId,
        job: app.jobId,
        appliedAt: app.appliedAt,
        status: app.status
      }))
    );
  } catch (error) {
    res.status(500).json({ message: 'Unable to load applications' });
  }
};
