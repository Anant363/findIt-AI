import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import {
    getDashboardSummaryController,
    getRecentReportsController
} from "../controllers/dashboard.controller.js";

const router = express.Router();

router.get(
    "/summary",
    protect,
    getDashboardSummaryController
);

router.get(
    "/recent-reports",
    protect,
    getRecentReportsController
);

export default router;