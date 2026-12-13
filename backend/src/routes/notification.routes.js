import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import {
    getMyNotificationsController,
    getUnreadNotificationCountController,
    markNotificationAsReadController,
    markAllNotificationsAsReadController
} from "../controllers/notification.controller.js";

const router = express.Router();

router.get(
    "/unread-count",
    protect,
    getUnreadNotificationCountController
);

router.patch(
    "/read-all",
    protect,
    markAllNotificationsAsReadController
);

router.patch(
    "/:id/read",
    protect,
    markNotificationAsReadController
);

router.get(
    "/",
    protect,
    getMyNotificationsController
);


export default router;