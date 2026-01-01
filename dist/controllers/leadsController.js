"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDailyLeads = void 0;
const Lead_1 = require("../models/Lead");
const startOfToday = () => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    return date;
};
const getDailyLeads = async (req, res) => {
    try {
        const leads = await Lead_1.Lead.find({ createdAt: { $gte: startOfToday() } })
            .populate('createdBy', 'name email')
            .sort({ createdAt: -1 })
            .lean();
        res.json(leads.map((lead) => ({
            leadName: lead.lookingFor,
            createdAt: lead.createdAt,
            createdBy: lead.createdBy || 'Unknown'
        })));
    }
    catch (error) {
        res.status(500).json({ message: 'Unable to load leads' });
    }
};
exports.getDailyLeads = getDailyLeads;
