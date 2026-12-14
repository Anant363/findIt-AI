import express from "express";

import {
    protect,
    restrictTo
} from "../middleware/auth.middleware.js";

import {
    getAdminDashboardSummaryController,
    getAdminReportStatisticsController,
    getAdminUserStatisticsController,
    getRecentAdminActivityController
} from "../controllers/admin-dashboard.controller.js";

const router = express.Router();

router.use(protect, restrictTo("admin"));

router.get(
    "/summary",
    getAdminDashboardSummaryController
);

router.get(
    "/reports",
    getAdminReportStatisticsController
);

router.get(
    "/users",
    getAdminUserStatisticsController
);

router.get(
    "/recent-activity",
    getRecentAdminActivityController
);

export default router;