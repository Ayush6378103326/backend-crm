"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const readOnlyMiddleware = (req, res, next) => {
    // Allow login
    if (req.path === '/api/admin/login' && req.method === 'POST') {
        next();
        return;
    }
    if (req.method !== 'GET' && req.method !== 'OPTIONS') {
        res.status(405).json({ message: 'Write operations are not permitted on the Crewbella CRM API' });
        return;
    }
    next();
};
exports.default = readOnlyMiddleware;
