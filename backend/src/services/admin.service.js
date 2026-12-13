import Item from "../models/item.model.js";
import AuditLog from "../models/auditLog.model.js";

export const getPendingItems = async (queryParams) => {
    const currentPage = Number(queryParams.page);
    const pageSize = Number(queryParams.limit);

    const skip = (currentPage - 1) * pageSize;

    const filters = {
        moderationStatus: "pending",
        status: "active"
    };

    const [items, totalItems] = await Promise.all([
        Item.find(filters)
            .select(
                "name description category type color location date images reportedBy status moderationStatus createdAt"
            )
            .populate("reportedBy", "name email")
            .sort({ createdAt: 1, _id: 1 })
            .skip(skip)
            .limit(pageSize),

        Item.countDocuments(filters)
    ]);

    return {
        items,
        pagination: {
            totalItems,
            totalPages: Math.ceil(totalItems / pageSize),
            currentPage,
            pageSize
        }
    };
};

export const getModerationItemById = async (itemId) => {
    const item = await Item.findById(itemId)
        .select(
            "name description category type color location date images reportedBy status moderationStatus moderationNote createdAt updatedAt"
        )
        .populate("reportedBy", "name email");

    return item;
};

export const approveItem = async (itemId, adminId) => {
    const item = await Item.findById(itemId);

    if (!item) {
        return null;
    }

    if (item.moderationStatus !== "pending") {
        const error = new Error(
            "Only pending reports can be approved"
        );

        error.statusCode = 409;
        throw error;
    }

    if (item.status !== "active") {
        const error = new Error(
            "Closed reports cannot be approved"
        );

        error.statusCode = 409;
        throw error;
    }

    item.moderationStatus = "approved";
    item.moderationNote = null;

    await item.save();

    await AuditLog.create({
        actor: adminId,
        action: "item_approved",
        targetType: "item",
        targetId: item._id,
        metadata: {
            previousModerationStatus: "pending",
            newModerationStatus: "approved"
        }
    });

    return item;
};

export const rejectItem = async (
    itemId,
    adminId,
    reason
) => {
    const item = await Item.findById(itemId);

    if (!item) {
        return null;
    }

    if (item.moderationStatus !== "pending") {
        const error = new Error(
            "Only pending reports can be rejected"
        );

        error.statusCode = 409;
        throw error;
    }

    if (item.status !== "active") {
        const error = new Error(
            "Closed reports cannot be rejected"
        );

        error.statusCode = 409;
        throw error;
    }

    item.moderationStatus = "rejected";
    item.moderationNote = reason;

    await item.save();

    await AuditLog.create({
        actor: adminId,
        action: "item_rejected",
        targetType: "item",
        targetId: item._id,
        metadata: {
            previousModerationStatus: "pending",
            newModerationStatus: "rejected",
            reason
        }
    });

    return item;
};