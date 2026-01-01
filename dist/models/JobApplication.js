"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobApplication = void 0;
const mongoose_1 = require("mongoose");
const jobApplicationSchema = new mongoose_1.Schema({
    jobId: { type: String, ref: 'JobPost', required: true },
    applicantId: { type: String, ref: 'User', required: true },
    appliedAt: { type: Date, default: () => new Date() },
    status: { type: String, default: 'pending' }
}, { timestamps: false });
exports.JobApplication = (0, mongoose_1.model)('JobApplication', jobApplicationSchema);
