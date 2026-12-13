import express from "express";

import { protect, restrictTo } from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";
import validateQuery from "../middleware/validate-query.middleware.js";

import {
    rejectItemSchema,
    pendingItemsQuerySchema
} from "../validators/admin.validator.js";

import {
    getPendingItemsController,
    getModerationItemController,
    approveItemController,
    rejectItemController
} from "../controllers/admin.controller.js";

const router = express.Router();

// All routes in this router require an administrator.
router.use(protect, restrictTo("admin"));

router.get(
    "/items/pending",
    validateQuery(pendingItemsQuerySchema),
    getPendingItemsController
);

router.get(
    "/items/:id",
    getModerationItemController
);

router.patch(
    "/items/:id/approve",
    approveItemController
);

router.patch(
    "/items/:id/reject",
    validate(rejectItemSchema),
    rejectItemController
);

export default router;