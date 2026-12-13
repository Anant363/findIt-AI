import Item from "../models/item.model.js";

export const getDashboardSummary = async (userId) => {
    const [
        totalReports,
        lostReports,
        foundReports,
        pendingReports,
        approvedReports,
        rejectedReports,
        closedReports
    ] = await Promise.all([
        Item.countDocuments({ reportedBy: userId }),

        Item.countDocuments({
            reportedBy: userId,
            type: "lost"
        }),

        Item.countDocuments({
            reportedBy: userId,
            type: "found"
        }),

        Item.countDocuments({
            reportedBy: userId,
            moderationStatus: "pending"
        }),

        Item.countDocuments({
            reportedBy: userId,
            moderationStatus: "approved"
        }),

        Item.countDocuments({
            reportedBy: userId,
            moderationStatus: "rejected"
        }),

        Item.countDocuments({
            reportedBy: userId,
            status: "closed"
        })
    ]);

    return {
        totalReports,
        lostReports,
        foundReports,
        pendingReports,
        approvedReports,
        rejectedReports,
        closedReports
    };
};

export const getRecentReports = async (userId) => {
    const reports = await Item.find({
        reportedBy: userId
    })
        .select("name category type status moderationStatus images createdAt")
        .sort({ createdAt: -1 })
        .limit(5);

    return reports;
};