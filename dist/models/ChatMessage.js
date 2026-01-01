"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatMessage = void 0;
const mongoose_1 = require("mongoose");
const chatMessageSchema = new mongoose_1.Schema({
    senderName: { type: String, required: true },
    receiverName: { type: String, required: true },
    message: { type: String, required: true },
    time: { type: String }, // Assuming this holds the date/time string
    status: { type: String }
}, { versionKey: false, collection: 'chat explorer' });
exports.ChatMessage = (0, mongoose_1.model)('ChatMessage', chatMessageSchema);
