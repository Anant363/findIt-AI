import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";
import { createItemSchema, updateItemSchema, itemQuerySchema } from "../validators/item.validator.js";
import { createItemController, getApprovedItemsController, getApprovedItemByIdController, getMyItemsController, updateItemController, withdrawItemController } from "../controllers/item.controller.js";
import validateQuery from "../middleware/validate-query.middleware.js";

const router = express.Router();

router.post(
    "/",
    protect,
    validate(createItemSchema),
    createItemController
);

router.get(
    "/",
    validateQuery(itemQuerySchema),
    getApprovedItemsController
);

router.get(
    "/my-items", protect, getMyItemsController
);

router.get(
    "/:id", 
    getApprovedItemByIdController
);

router.patch(
    "/:id",
    protect,
    validate(updateItemSchema),
    updateItemController
);

router.delete("/:id", protect, withdrawItemController);

export default router; 