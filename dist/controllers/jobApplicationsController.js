"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDailyApplications = void 0;
const JobApplication_1 = require("../models/JobApplication");
const startOfToday = () => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    return date;
};
const getDailyApplications = async (_req, res) => {
    try {
        const applications = await JobApplication_1.JobApplication.find({ appliedAt: { $gte: startOfToday() } })
            .populate('applicantId', 'name email')
            .populate('jobId', 'title')
            .sort({ appliedAt: -1 })
            .lean();
        res.json(applications.map((app) => ({
            applicant: app.applicantId,
            job: app.jobId,
            appliedAt: app.appliedAt,
            status: app.status
        })));
    }
    catch (error) {
        res.status(500).json({ message: 'Unable to load applications' });
    }
};
exports.getDailyApplications = getDailyApplications;
