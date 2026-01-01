"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const jobApplicationsController_1 = require("../controllers/jobApplicationsController");
const router = (0, express_1.Router)();
router.get('/', jobApplicationsController_1.getDailyApplications);
exports.default = router;
