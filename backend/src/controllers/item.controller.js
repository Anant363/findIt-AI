import {
    createItem,
    getApprovedItems,
    getApprovedItemById,
    getMyItems,
    updateItem,
    withdrawItem,
    addItemImages,
    removeItemImage
} from "../services/item.service.js";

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
        const result = await getApprovedItems(req.validatedQuery);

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

export const updateItemController = async (req, res, next) => {
    try {
        const item = await updateItem(
            req.params.id,
            req.user._id,
            req.body
        );

        if (!item) {
            const error = new Error("Item not found");
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({
            success: true,
            message: "Item updated successfully",
            data: item
        });
    } catch (error) {
        next(error);
    }
};

export const withdrawItemController = async (req, res, next) => {
    try {
        const item = await withdrawItem(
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
            message: "Item withdrawn successfully",
            data: item
        });
    } catch (error) {
        next(error);
    }
};

export const addItemImagesController = async (req, res, next) => {
    try {
        const item = await addItemImages(
            req.params.id,
            req.user._id,
            req.files
        );

        if (!item) {
            const error = new Error("Item not found");
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({
            success: true,
            message: "Images uploaded successfully",
            data: item
        });
    } catch (error) {
        next(error);
    }
};

export const removeItemImageController = async (req, res, next) => {
    try {
        const item = await removeItemImage(
            req.params.id,
            req.user._id,
            req.params.filename
        );

        if (!item) {
            const error = new Error(
                "Item or image not found"
            );

            error.statusCode = 404;

            throw error;
        }

        res.status(200).json({
            success: true,
            message: "Image removed successfully",
            data: item
        });
    } catch (error) {
        next(error);
    }
};
