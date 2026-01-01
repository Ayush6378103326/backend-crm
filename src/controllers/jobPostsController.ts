import { Request, Response } from 'express';
import { JobPost } from '../models/JobPost';

const startOfToday = (): Date => {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return date;
};

export const getDailyJobPosts = async (_req: Request, res: Response): Promise<void> => {
  try {
    const jobPosts = await JobPost.find({ createdAt: { $gte: startOfToday() } })
      .sort({ createdAt: -1 })
      .lean();

    res.json(
      jobPosts.map((post) => ({
        title: post.title,
        department: post.department,
        location: post.location,
        createdBy: post.createdBy,
        createdAt: post.createdAt
      }))
    );
  } catch (error) {
    res.status(500).json({ message: 'Unable to load job posts' });
  }
};
