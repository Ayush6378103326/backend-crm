import { Request, Response } from 'express';
import { Types } from 'mongoose';
import { User } from '../models/User';
import { JobPost } from '../models/JobPost';
import { JobApplication } from '../models/JobApplication';
import { Lead } from '../models/Lead';

const startOfToday = (): Date => {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return date;
};

const collectValidIds = (values: Array<any>): string[] => {
  const ids = new Set<string>();
  values.forEach((value) => {
    if (!value) return;
    const asString = typeof value === 'string' ? value : value.toString?.();
    if (asString) {
      ids.add(asString);
    }
  });
  return Array.from(ids);
};

export const getMetrics = async (req: Request, res: Response): Promise<void> => {
  try {
    const today = startOfToday();
    const [totalUsers, newUsersToday, totalJobPosts, jobPostsToday, totalApplications, jobApplicationsToday] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ createdAt: { $gte: today } }),
      JobPost.countDocuments(),
      JobPost.countDocuments({ createdAt: { $gte: today } }),
      JobApplication.countDocuments(),
      JobApplication.countDocuments({ appliedAt: { $gte: today } })
    ]);

    res.json({
      totalUsers,
      newUsersToday,
      totalJobPosts,
      jobPostsToday,
      totalApplications,
      jobApplicationsToday
    });
  } catch (error) {
    res.status(500).json({ message: 'Unable to load dashboard metrics' });
  }
};

export const getUserOverview = async (req: Request, res: Response): Promise<void> => {
  try {
    const { search } = req.query;
    const filters: Record<string, unknown> = {};

    if (search) {
      filters.name = { $regex: search as string, $options: 'i' };
    }

    const [users, leads, applications] = await Promise.all([
      User.find(filters)
        .sort({ joinedAt: -1 })
        .limit(100)
        .select('name email phone joinedAt')
        .lean(),
      Lead.find()
        .sort({ createdAt: -1 })
        .limit(100)
        .lean(),
      JobApplication.find()
        .sort({ appliedAt: -1 })
        .limit(100)
        .lean()
    ]);

    const leadCreatorIds = collectValidIds(leads.map((lead) => lead.createdBy));
    const applicantIds = collectValidIds(applications.map((app) => app.applicantId));
    const jobIds = collectValidIds(applications.map((app) => app.jobId));

    const [leadCreators, jobApplicants, jobPosts] = await Promise.all([
      leadCreatorIds.length
        ? User.find({ _id: { $in: leadCreatorIds } }).select('name email').lean()
        : Promise.resolve([]),
      applicantIds.length
        ? User.find({ _id: { $in: applicantIds } }).select('name email').lean()
        : Promise.resolve([]),
      jobIds.length
        ? JobPost.find({ _id: { $in: jobIds } }).select('title').lean()
        : Promise.resolve([])
    ]);

    const leadCreatorsById = new Map(leadCreators.map((creator) => [String(creator._id), creator]));
    const applicantsById = new Map(jobApplicants.map((applicant) => [String(applicant._id), applicant]));
    const jobPostsById = new Map(jobPosts.map((post) => [String(post._id), post]));

    res.json({
      users,
      leadCreators: leads.map((lead) => ({
        id: lead._id,
        leadName: lead.lookingFor,
        createdBy: leadCreatorsById.get(String(lead.createdBy)) ?? null,
        createdAt: lead.createdAt
      })),
      applications: applications.map((app) => ({
        id: app._id,
        applicant: applicantsById.get(String(app.applicantId)) ?? null,
        job: jobPostsById.get(String(app.jobId)) ?? null,
        appliedAt: app.appliedAt
      }))
    });
  } catch (error) {
    console.error('Failed to load user overview', error);
    res.status(500).json({ message: 'Unable to load user overview' });
  }
};
