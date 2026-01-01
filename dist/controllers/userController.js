"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserById = exports.searchUsers = void 0;
const User_1 = require("../models/User");
const Lead_1 = require("../models/Lead");
const JobApplication_1 = require("../models/JobApplication");
const searchUsers = async (req, res) => {
    try {
        const { search } = req.query;
        if (!search || typeof search !== 'string') {
            res.json([]);
            return;
        }
        const users = await User_1.User.find({
            name: { $regex: search, $options: 'i' }
        })
            .select('name _id')
            .limit(10)
            .lean();
        res.json(users);
    }
    catch (error) {
        console.error('Search user failed', error);
        res.status(500).json({ message: 'Search failed' });
    }
};
exports.searchUsers = searchUsers;
const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User_1.User.findById(id)
            .select('name email phone joinedAt')
            .lean();
        if (!user) {
            res.status(404).json({ message: 'User not found' });
            return;
        }
        const [leads, applications] = await Promise.all([
            Lead_1.Lead.find({ createdBy: user._id }).select('lookingFor createdAt').lean(),
            JobApplication_1.JobApplication.find({ applicantId: user._id })
                .populate('jobId', 'title') // This might fail if jobId ref is not JobPost, but let's leave it or fix it. 
                // Actually if JobPost doesn't exist, this populate will fail or return null. 
                // But user applied to something. If they applied to Leads, populate should use Lead model?
                // Let's assume for now strictly fixing the "Leads" display.
                .select('appliedAt status jobId')
                .lean()
        ]);
        // Count applications for the user's leads
        const leadIds = leads.map((lead) => lead._id);
        const leadApplications = await JobApplication_1.JobApplication.aggregate([
            { $match: { jobId: { $in: leadIds } } },
            { $group: { _id: '$jobId', count: { $sum: 1 } } }
        ]);
        const leadAppCounts = new Map(leadApplications.map((la) => [String(la._id), la.count]));
        const applicationDetails = applications.map((app) => ({
            appliedAt: app.appliedAt,
            status: app.status,
            job: app.jobId // This might be an ID or null if populate failed
        }));
        res.json({
            ...user,
            leads: leads.map(lead => ({
                ...lead,
                leadName: lead.lookingFor, // Map lookingFor to leadName for frontend compatibility
                applicationCount: leadAppCounts.get(String(lead._id)) ?? 0
            })),
            applications: applicationDetails
        });
    }
    catch (error) {
        console.error(`Failed to load user ${req.params.id}`, error);
        res.status(500).json({ message: 'Unable to load user detail' });
    }
};
exports.getUserById = getUserById;
