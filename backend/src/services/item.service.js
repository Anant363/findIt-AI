import Item from "../models/item.model.js";

import {
    storeImages,
    deleteStoredImages
} from "../utils/image-storage.js";

const escapeRegex = (value) => {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

export const createItem = async (itemData, userId) => {
    const item = await Item.create({
        ...itemData,
        reportedBy: userId
    });

    return item;
};

export const getApprovedItems = async (queryParams) => {
    const filters = {
        moderationStatus: "approved",
        status: "active"
    };

    const {
        type,
        category,
        color,
        location,
        search,
        sort,
        page = 1,
        limit = 10
    } = queryParams;

    const currentPage = Number(page);
    const pageSize = Number(limit);

    const skip = (currentPage - 1) * pageSize;

    if (type) {
        filters.type = type;
    }

    if (category) {
        filters.category = category;
    }

    if (color) {
        filters.color = {
            $regex: escapeRegex(color),
            $options: "i"
        };
    }

    if (location) {
        filters.location = {
            $regex: escapeRegex(location),
            $options: "i"
        };
    }

    if (search) {
        const searchRegex = new RegExp(
            escapeRegex(search),
            "i"
        );

        filters.$or = [
            { name: searchRegex },
            { description: searchRegex }
        ];
    }

    const sortOrder = sort === "oldest" ? 1 : -1;

    const items = await Item.find(filters)
        .select(
            "name description category type color location date status images createdAt"
        )
        .sort({ createdAt: sortOrder, _id: sortOrder })
        .skip(skip)
        .limit(pageSize);

    const totalItems = await Item.countDocuments(filters);

    const totalPages = Math.ceil(totalItems / pageSize);

    return {
        items,
        pagination: {
            totalItems,
            totalPages,
            currentPage,
            pageSize
        }
    };
};

export const getApprovedItemById = async (itemId) => {
    const item = await Item.findOne({
        _id: itemId,
        moderationStatus: "approved",
        status: "active"
    }).select(
        "name description category type color location date status images createdAt"
    );

    return item;
};

export const getMyItems = async (userId) => {
    const items = await Item.find({
        reportedBy: userId
    })
        .select(
            "name description category type color location date status moderationStatus moderationNote images createdAt"
        )
        .sort({ createdAt: -1 });

    return items;
};

export const updateItem = async (
    itemId,
    userId,
    updateData
) => {
    const item = await Item.findOne({
        _id: itemId,
        reportedBy: userId
    });

    if (!item) {
        return null;
    }

    Object.assign(item, updateData);

    if (item.moderationStatus !== "pending") {
        item.moderationStatus = "pending";
        item.moderationNote = null;
    }

    await item.save();

    return item;
};

export const withdrawItem = async (itemId, userId) => {
    const item = await Item.findOne({
        _id: itemId,
        reportedBy: userId
    });

    if (!item) {
        return null;
    }

    item.status = "closed";

    await item.save();

    return item;
};

export const addItemImages = async (
    itemId,
    userId,
    files
) => {
    const item = await Item.findOne({
        _id: itemId,
        reportedBy: userId
    });

    if (!item) {
        return null;
    }

    if (item.images.length + files.length > 5) {
        const error = new Error(
            "A report can have a maximum of 5 images"
        );

        error.statusCode = 400;

        throw error;
    }

    const imagePaths = await storeImages(files);

    try {
        item.images.push(...imagePaths);

        if (item.moderationStatus !== "pending") {
            item.moderationStatus = "pending";
            item.moderationNote = null;
        }

        await item.save();

        return item;
    } catch (error) {
        await deleteStoredImages(imagePaths);
        throw error;
    }
};

export const removeItemImage = async (
    itemId,
    userId,
    filename
) => {
    const item = await Item.findOne({
        _id: itemId,
        reportedBy: userId
    });

    if (!item) {
        return null;
    }

    const imagePath = `/uploads/${filename}`;

    const imageIndex = item.images.indexOf(imagePath);

    if (imageIndex === -1) {
        return null;
    }

    item.images.splice(imageIndex, 1);

    if (item.moderationStatus !== "pending") {
        item.moderationStatus = "pending";
        item.moderationNote = null;
    }

    await item.save();

    await deleteStoredImages([imagePath]);

    return item;
};