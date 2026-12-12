import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { getDashboardSummaryController } from "../controllers/dashboard.controller.js";

const router = express.Router();

router.get(
    "/summary",
    protect,
    getDashboardSummaryController
);

export default router;