import { createItem, getApprovedItems } from "../services/item.service.js";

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