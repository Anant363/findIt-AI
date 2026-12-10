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
        moderationStatus: "approved"
    })
    .select("name description category type color location date status createdAt")
    .sort({ createdAt: -1 });

    return items;
}

export const getApprovedItemById = async (itemId) => {
    const item = await Item.findOne({
        _id: itemId,
        moderationStatus: "approved"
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