"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const leadsController_1 = require("../controllers/leadsController");
const router = (0, express_1.Router)();
router.get('/', leadsController_1.getDailyLeads);
exports.default = router;
