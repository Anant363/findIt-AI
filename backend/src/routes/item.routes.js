import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";
import { createItemSchema } from "../validators/item.validator.js";
import { createItemController, getApprovedItemsController, getApprovedItemByIdController } from "../controllers/item.controller.js";

const router = express.Router();

router.post(
    "/",
    protect,
    validate(createItemSchema),
    createItemController
);

router.get(
    "/",
    getApprovedItemsController
);

router.get(
    "/:id", 
    getApprovedItemByIdController
);

export default router; 