"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Lead = void 0;
const mongoose_1 = require("mongoose");
const leadSchema = new mongoose_1.Schema({
    lookingFor: { type: String, required: true },
    createdBy: { type: String, ref: 'User', required: true },
    createdAt: { type: Date, default: () => new Date() }
}, { versionKey: false });
exports.Lead = (0, mongoose_1.model)('Lead', leadSchema);
