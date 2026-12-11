import Item from "../models/item.model.js";

const escapeRegex = (value) => {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

export const createItem = async (itemData, userId) => {
    const item = await Item.create({
        ...itemData,
        reportedBy: userId
    });

    return item;
}

export const getApprovedItems = async (queryParams) => {
    const filters = {
        moderationStatus: "approved",
        status: "active"
    };

    const { type, category, color, location, search, sort, page=1, limit=10 } = queryParams;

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
            $regex: color,
            $options: "i"
        };
    }

    if (location) {
        filters.location = {
            $regex: location,
            $options: "i"
        };
    }

    if (search) {
        const searchRegex = new RegExp(escapeRegex(search), "i");

        filters.$or = [
            { name: searchRegex },
            { description: searchRegex }
        ];
    }

    const sortOrder = sort === "oldest" ? 1 : -1;

    const items = await Item.find(filters)
        .select("name description category type color location date status createdAt")
        .sort({ createdAt: sortOrder })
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
        "name description category type color location date status createdAt"
    );

    return item;
};

export const getMyItems = async (userId) => {
    const items = await Item.find({
        reportedBy: userId
    })
    .select("name description category type color location date status moderationStatus createdAt")
    .sort({ createdAt: -1 });

    return items;
};

export const updateItem = async (itemId, userId, updateData) => {
    const item = await Item.findOne({
        _id: itemId,
        reportedBy: userId
    });

    if (!item) {
        return null;
    }

    Object.assign(item, updateData);

    if (item.moderationStatus === "approved") {
        item.moderationStatus = "pending";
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