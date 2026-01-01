"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserOverview = exports.getMetrics = void 0;
const User_1 = require("../models/User");
const JobPost_1 = require("../models/JobPost");
const JobApplication_1 = require("../models/JobApplication");
const Lead_1 = require("../models/Lead");
const startOfToday = () => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    return date;
};
const collectValidIds = (values) => {
    const ids = new Set();
    values.forEach((value) => {
        if (!value)
            return;
        const asString = typeof value === 'string' ? value : value.toString?.();
        if (asString) {
            ids.add(asString);
        }
    });
    return Array.from(ids);
};
const getMetrics = async (req, res) => {
    try {
        const today = startOfToday();
        const [totalUsers, newUsersToday, totalJobPosts, jobPostsToday, totalApplications, jobApplicationsToday] = await Promise.all([
            User_1.User.countDocuments(),
            User_1.User.countDocuments({ createdAt: { $gte: today } }),
            JobPost_1.JobPost.countDocuments(),
            JobPost_1.JobPost.countDocuments({ createdAt: { $gte: today } }),
            JobApplication_1.JobApplication.countDocuments(),
            JobApplication_1.JobApplication.countDocuments({ appliedAt: { $gte: today } })
        ]);
        res.json({
            totalUsers,
            newUsersToday,
            totalJobPosts,
            jobPostsToday,
            totalApplications,
            jobApplicationsToday
        });
    }
    catch (error) {
        res.status(500).json({ message: 'Unable to load dashboard metrics' });
    }
};
exports.getMetrics = getMetrics;
const getUserOverview = async (req, res) => {
    try {
        const { search } = req.query;
        const filters = {};
        if (search) {
            filters.name = { $regex: search, $options: 'i' };
        }
        const [users, leads, applications] = await Promise.all([
            User_1.User.find(filters)
                .sort({ joinedAt: -1 })
                .limit(100)
                .select('name email phone joinedAt')
                .lean(),
            Lead_1.Lead.find()
                .sort({ createdAt: -1 })
                .limit(100)
                .lean(),
            JobApplication_1.JobApplication.find()
                .sort({ appliedAt: -1 })
                .limit(100)
                .lean()
        ]);
        const leadCreatorIds = collectValidIds(leads.map((lead) => lead.createdBy));
        const applicantIds = collectValidIds(applications.map((app) => app.applicantId));
        const jobIds = collectValidIds(applications.map((app) => app.jobId));
        const [leadCreators, jobApplicants, jobPosts] = await Promise.all([
            leadCreatorIds.length
                ? User_1.User.find({ _id: { $in: leadCreatorIds } }).select('name email').lean()
                : Promise.resolve([]),
            applicantIds.length
                ? User_1.User.find({ _id: { $in: applicantIds } }).select('name email').lean()
                : Promise.resolve([]),
            jobIds.length
                ? JobPost_1.JobPost.find({ _id: { $in: jobIds } }).select('title').lean()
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
    }
    catch (error) {
        console.error('Failed to load user overview', error);
        res.status(500).json({ message: 'Unable to load user overview' });
    }
};
exports.getUserOverview = getUserOverview;
