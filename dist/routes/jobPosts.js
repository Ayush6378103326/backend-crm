"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const jobPostsController_1 = require("../controllers/jobPostsController");
const router = (0, express_1.Router)();
router.get('/', jobPostsController_1.getDailyJobPosts);
exports.default = router;
