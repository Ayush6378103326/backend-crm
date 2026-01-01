"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const morgan_1 = __importDefault(require("morgan"));
const readOnly_1 = __importDefault(require("./middleware/readOnly"));
const dashboard_1 = __importDefault(require("./routes/dashboard"));
const users_1 = __importDefault(require("./routes/users"));
const leads_1 = __importDefault(require("./routes/leads"));
const jobPosts_1 = __importDefault(require("./routes/jobPosts"));
const jobApplications_1 = __importDefault(require("./routes/jobApplications"));
const chats_1 = __importDefault(require("./routes/chats"));
const adminRoutes_1 = __importDefault(require("./routes/adminRoutes"));
const createApp = () => {
    const app = (0, express_1.default)();
    app.use((0, cors_1.default)({ origin: true }));
    app.use(express_1.default.json());
    app.use(readOnly_1.default);
    app.use((0, morgan_1.default)('tiny'));
    app.use('/api/dashboard', dashboard_1.default);
    app.use('/api/users', users_1.default);
    app.use('/api/leads', leads_1.default);
    app.use('/api/job-posts', jobPosts_1.default);
    app.use('/api/job-applications', jobApplications_1.default);
    app.use('/api/chats', chats_1.default);
    app.use('/api/admin', adminRoutes_1.default);
    app.use((req, res) => {
        res.status(404).json({ message: 'Route not found' });
    });
    app.use((err, _req, res, _next) => {
        console.error(err);
        res.status(500).json({ message: 'Internal server error' });
    });
    return app;
};
exports.default = createApp;
