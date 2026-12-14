import {
    getAdminDashboardSummary,
    getAdminReportStatistics,
    getAdminUserStatistics,
    getRecentAdminActivity
} from "../services/admin-dashboard.service.js";

export const getAdminDashboardSummaryController = async (
    req,
    res,
    next
) => {
    try {
        const summary = await getAdminDashboardSummary();

        res.status(200).json({
            success: true,
            data: summary
        });
    } catch (error) {
        next(error);
    }
};

export const getAdminReportStatisticsController = async (
    req,
    res,
    next
) => {
    try {
        const statistics = await getAdminReportStatistics();

        res.status(200).json({
            success: true,
            data: statistics
        });
    } catch (error) {
        next(error);
    }
};

export const getAdminUserStatisticsController = async (
    req,
    res,
    next
) => {
    try {
        const statistics = await getAdminUserStatistics();

        res.status(200).json({
            success: true,
            data: statistics
        });
    } catch (error) {
        next(error);
    }
};

export const getRecentAdminActivityController = async (
    req,
    res,
    next
) => {
    try {
        const activities = await getRecentAdminActivity();

        res.status(200).json({
            success: true,
            count: activities.length,
            data: activities
        });
    } catch (error) {
        next(error);
    }
};