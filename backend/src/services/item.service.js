import Item from "../models/item.model.js";

export const createItem = async (itemData, userId) => {
    const item = await Item.create({
        ...itemData,
        reportedBy: userId
    });

    return item;
}