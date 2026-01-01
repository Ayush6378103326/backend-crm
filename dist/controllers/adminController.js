"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminLogin = exports.createTicketPurchase = exports.createBoostPurchase = exports.getJobApplicants = exports.getTicketPurchases = exports.getBoostPurchases = void 0;
const BoostPurchase_1 = require("../models/BoostPurchase");
const TicketPurchase_1 = require("../models/TicketPurchase");
const getBoostPurchases = async (req, res) => {
    try {
        const boosts = await BoostPurchase_1.BoostPurchase.find()
            .populate('userId', 'name email') // Populate user details
            .populate('jobPostId', 'title location') // Populate Job Post details
            .sort({ purchasedAt: -1 });
        res.json(boosts);
    }
    catch (error) {
        console.error('Error fetching boost purchases:', error);
        res.status(500).json({ message: 'Error fetching boost purchases' });
    }
};
exports.getBoostPurchases = getBoostPurchases;
const getTicketPurchases = async (req, res) => {
    try {
        const tickets = await TicketPurchase_1.TicketPurchase.find()
            .populate('userId', 'name email') // Populate user details
            .sort({ purchasedAt: -1 });
        res.json(tickets);
    }
    catch (error) {
        console.error('Error fetching ticket purchases:', error);
        res.status(500).json({ message: 'Error fetching ticket purchases' });
    }
};
exports.getTicketPurchases = getTicketPurchases;
const getJobApplicants = async (req, res) => {
    try {
        const { jobId } = req.params;
        const { JobApplication } = require('../models/JobApplication'); // Dynamic import to avoid circular dep issues if any
        const applications = await JobApplication.find({ jobId })
            .populate('applicantId', 'name email phone')
            .sort({ appliedAt: -1 });
        res.json(applications);
    }
    catch (error) {
        console.error('Error fetching job applicants:', error);
        res.status(500).json({ message: 'Error fetching job applicants' });
    }
};
exports.getJobApplicants = getJobApplicants;
// Optional: for testing purposes to create dummy data
const createBoostPurchase = async (req, res) => {
    try {
        const { userId, boostType, cost } = req.body;
        const newBoost = new BoostPurchase_1.BoostPurchase({ userId, boostType, cost });
        await newBoost.save();
        res.status(201).json(newBoost);
    }
    catch (error) {
        res.status(500).json({ message: 'Error creating boost purchase', error });
    }
};
exports.createBoostPurchase = createBoostPurchase;
const createTicketPurchase = async (req, res) => {
    try {
        const { userId, eventName, ticketType } = req.body;
        const newTicket = new TicketPurchase_1.TicketPurchase({ userId, eventName, ticketType });
        await newTicket.save();
        res.status(201).json(newTicket);
    }
    catch (error) {
        res.status(500).json({ message: 'Error creating ticket purchase', error });
    }
};
exports.createTicketPurchase = createTicketPurchase;
const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        const adminEmail = process.env.ADMIN_EMAIL;
        const adminPassword = process.env.ADMIN_PASSWORD;
        // Robust comparison: trim inputs and case-insensitive email check
        if (email?.trim().toLowerCase() === adminEmail?.trim().toLowerCase() &&
            password?.trim() === adminPassword?.trim()) {
            // Simple token for single-user auth
            res.json({ success: true, token: 'admin-access-token-v1' });
        }
        else {
            res.status(401).json({ message: 'Invalid credentials' });
        }
    }
    catch (error) {
        res.status(500).json({ message: 'Login failed' });
    }
};
exports.adminLogin = adminLogin;
