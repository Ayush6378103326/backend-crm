"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
const mongoose_1 = require("mongoose");
const userSchema = new mongoose_1.Schema({
    _id: { type: String },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, default: '' },
    joinedAt: { type: Date, default: () => new Date() },
    createdLeadsToday: [{ type: String, ref: 'Lead' }]
}, { timestamps: true, _id: false });
exports.User = (0, mongoose_1.model)('User', userSchema);
