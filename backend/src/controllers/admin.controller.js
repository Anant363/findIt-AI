import {
    getPendingItems,
    getModerationItemById,
    approveItem,
    rejectItem
} from "../services/admin.service.js";

export const getPendingItemsController = async (req, res, next) => {
    try {
        const result = await getPendingItems(req.validatedQuery);

        res.status(200).json({
            success: true,
            count: result.items.length,
            pagination: result.pagination,
            data: result.items
        });
    } catch (error) {
        next(error);
    }
};

export const getModerationItemController = async (req, res, next) => {
    try {
        const item = await getModerationItemById(req.params.id);

        if (!item) {
            const error = new Error("Item not found");
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({
            success: true,
            data: item
        });
    } catch (error) {
        next(error);
    }
};

export const approveItemController = async (req, res, next) => {
    try {
        const item = await approveItem(
            req.params.id,
            req.user._id
        );

        if (!item) {
            const error = new Error("Item not found");
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({
            success: true,
            message: "Item approved successfully",
            data: item
        });
    } catch (error) {
        next(error);
    }
};

export const rejectItemController = async (req, res, next) => {
    try {
        const item = await rejectItem(
            req.params.id,
            req.user._id,
            req.body.reason
        );

        if (!item) {
            const error = new Error("Item not found");
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({
            success: true,
            message: "Item rejected successfully",
            data: item
        });
    } catch (error) {
        next(error);
    }
};