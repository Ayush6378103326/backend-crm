import { Request, Response } from 'express';
import { Lead } from '../models/Lead';
import { User } from '../models/User';

const startOfToday = (): Date => {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return date;
};

export const getDailyLeads = async (req: Request, res: Response): Promise<void> => {
  try {
    const leads = await Lead.find({ createdAt: { $gte: startOfToday() } })
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 })
      .lean();

    res.json(
      leads.map((lead) => ({
        leadName: lead.lookingFor,
        createdAt: lead.createdAt,
        createdBy: lead.createdBy || 'Unknown'
      }))
    );
  } catch (error) {
    res.status(500).json({ message: 'Unable to load leads' });
  }
};
