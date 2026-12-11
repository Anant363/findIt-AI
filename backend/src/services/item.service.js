import Item from "../models/item.model.js";

export const createItem = async (itemData, userId) => {
    const item = await Item.create({
        ...itemData,
        reportedBy: userId
    });

    return item;
}

export const getApprovedItems = async ()=> {
    const items = await Item.find({
        moderationStatus: "approved",
        status: "active"
    })
    .select("name description category type color location date status createdAt")
    .sort({ createdAt: -1 });

    return items;
}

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