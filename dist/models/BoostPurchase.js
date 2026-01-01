"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BoostPurchase = void 0;
const mongoose_1 = require("mongoose");
const boostPurchaseSchema = new mongoose_1.Schema({
    userId: { type: String, ref: 'User', required: true },
    jobPostId: { type: String, ref: 'JobPost' }, // Reference to the boosted post
    boostType: { type: String, required: true },
    cost: { type: Number, required: true },
    purchasedAt: { type: Date, default: () => new Date() }
}, { timestamps: true });
exports.BoostPurchase = (0, mongoose_1.model)('BoostPurchase', boostPurchaseSchema);
