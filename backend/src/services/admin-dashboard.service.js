import User from "../models/user.model.js";
import Item from "../models/item.model.js";
import Match from "../models/match.model.js";
import AuditLog from "../models/auditLog.model.js";

export const getAdminDashboardSummary = async () => {
    const [
        totalUsers,
        totalReports,
        pendingReports,
        totalMatches,
        pendingMatches
    ] = await Promise.all([
        User.countDocuments(),
        Item.countDocuments(),
        Item.countDocuments({
            moderationStatus: "pending",
            status: "active"
        }),
        Match.countDocuments(),
        Match.countDocuments({
            status: "pending"
        })
    ]);

    return {
        totalUsers,
        totalReports,
        pendingReports,
        totalMatches,
        pendingMatches
    };
};

export const getAdminReportStatistics = async () => {
    const [
        totalReports,
        lostReports,
        foundReports,
        pendingReports,
        approvedReports,
        rejectedReports,
        activeReports,
        closedReports,
        recoveredReports
    ] = await Promise.all([
        Item.countDocuments(),
        Item.countDocuments({ type: "lost" }),
        Item.countDocuments({ type: "found" }),
        Item.countDocuments({ moderationStatus: "pending" }),
        Item.countDocuments({ moderationStatus: "approved" }),
        Item.countDocuments({ moderationStatus: "rejected" }),
        Item.countDocuments({ status: "active" }),
        Item.countDocuments({ status: "closed" }),
        Item.countDocuments({ status: "recovered" })
    ]);

    return {
        totalReports,
        byType: {
            lost: lostReports,
            found: foundReports
        },
        byModerationStatus: {
            pending: pendingReports,
            approved: approvedReports,
            rejected: rejectedReports
        },
        byStatus: {
            active: activeReports,
            closed: closedReports,
            recovered: recoveredReports
        }
    };
};

export const getAdminUserStatistics = async () => {
    const [
        totalUsers,
        activeUsers,
        inactiveUsers,
        regularUsers,
        administrators
    ] = await Promise.all([
        User.countDocuments(),
        User.countDocuments({ isActive: true }),
        User.countDocuments({ isActive: false }),
        User.countDocuments({ role: "user" }),
        User.countDocuments({ role: "admin" })
    ]);

    return {
        totalUsers,
        activeUsers,
        inactiveUsers,
        regularUsers,
        administrators
    };
};

export const getRecentAdminActivity = async () => {
    const activities = await AuditLog.find()
        .select("actor action targetType targetId metadata createdAt")
        .populate("actor", "name email")
        .sort({ createdAt: -1, _id: -1 })
        .limit(10);

    return activities;
};