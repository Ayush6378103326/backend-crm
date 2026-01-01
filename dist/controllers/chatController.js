"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getChatHistory = void 0;
const ChatMessage_1 = require("../models/ChatMessage");
const getChatHistory = async (req, res) => {
    try {
        const { userA, userB } = req.query;
        if (!userA || !userB) {
            res.status(400).json({ message: 'Two usernames are required to fetch chat history' });
            return;
        }
        const regexA = new RegExp(String(userA), 'i');
        const regexB = new RegExp(String(userB), 'i');
        const chat = await ChatMessage_1.ChatMessage.find({
            $or: [
                { senderName: { $regex: regexA }, receiverName: { $regex: regexB } },
                { senderName: { $regex: regexB }, receiverName: { $regex: regexA } }
            ]
        })
            .sort({ _id: 1 }) // Use natural order since time is a string
            .lean();
        if (!chat.length) {
            res.json({ found: false, messages: [] });
            return;
        }
        res.json({
            found: true,
            messages: chat.map((message) => ({
                sender: message.senderName,
                receiver: message.receiverName,
                message: message.message,
                sentAt: message.time // Map time string to sentAt for frontend compatibility
            }))
        });
    }
    catch (error) {
        res.status(500).json({ message: 'Unable to load chat history' });
    }
};
exports.getChatHistory = getChatHistory;
