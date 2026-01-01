"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TicketPurchase = void 0;
const mongoose_1 = require("mongoose");
const ticketPurchaseSchema = new mongoose_1.Schema({
    userId: { type: String, ref: 'User', required: true }, // Using String ID as per User model
    eventName: { type: String, required: true },
    location: { type: String, default: 'Online' },
    ticketType: { type: String, required: true }, // e.g., "VIP", "General", "Early Bird"
    cost: { type: Number, required: true },
    purchasedAt: { type: Date, default: () => new Date() }
}, { timestamps: true });
exports.TicketPurchase = (0, mongoose_1.model)('TicketPurchase', ticketPurchaseSchema);
