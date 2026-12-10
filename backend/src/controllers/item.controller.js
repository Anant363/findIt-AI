import { createItem, getApprovedItems, getApprovedItemById, getMyItems } from "../services/item.service.js";

export const createItemController = async (req, res, next) => {
    try {
        const item = await createItem(req.body, req.user._id);

        res.status(201).json({
            success: true,
            message: "Item reported successfully",
            data: item
        });
    } catch (error) {
        next(error);
    }
};

export const getApprovedItemsController = async (req, res, next) => {
    try {
        const items = await getApprovedItems();

        res.status(200).json({
            success: true,
            count: items.length,
            data: items
        });
    } catch (error) {
        next(error);
    }
};

export const getApprovedItemByIdController = async (req, res, next) => {
    try {
        const item = await getApprovedItemById(req.params.id);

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

export const getMyItemsController = async (req, res, next) => {
    try {
        const items = await getMyItems(req.user._id);

        res.status(200).json({
            success: true,
            count: items.length,
            data: items
        });
    } catch (error) {
        next(error);
    }
};