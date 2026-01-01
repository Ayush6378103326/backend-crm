"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobPost = void 0;
const mongoose_1 = require("mongoose");
const jobPostSchema = new mongoose_1.Schema({
    _id: { type: String },
    title: { type: String, required: true },
    department: { type: String, default: 'General' },
    location: { type: String, default: 'Remote' },
    createdBy: { type: String, required: true },
    createdAt: { type: Date, default: () => new Date() }
}, { versionKey: false, _id: false });
exports.JobPost = (0, mongoose_1.model)('JobPost', jobPostSchema);
