"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDailyJobPosts = void 0;
const JobPost_1 = require("../models/JobPost");
const startOfToday = () => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    return date;
};
const getDailyJobPosts = async (_req, res) => {
    try {
        const jobPosts = await JobPost_1.JobPost.find({ createdAt: { $gte: startOfToday() } })
            .sort({ createdAt: -1 })
            .lean();
        res.json(jobPosts.map((post) => ({
            title: post.title,
            department: post.department,
            location: post.location,
            createdBy: post.createdBy,
            createdAt: post.createdAt
        })));
    }
    catch (error) {
        res.status(500).json({ message: 'Unable to load job posts' });
    }
};
exports.getDailyJobPosts = getDailyJobPosts;
