import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { getMyNotificationsController } from "../controllers/notification.controller.js";

const router = express.Router();

router.get(
    "/",
    protect,
    getMyNotificationsController
);

export default router;