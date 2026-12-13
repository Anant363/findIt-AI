import {
    getDashboardSummary,
    getRecentReports
} from "../services/dashboard.service.js";

export const getDashboardSummaryController = async (req, res, next) => {
    try {
        const summary = await getDashboardSummary(req.user._id);

        res.status(200).json({
            success: true,
            data: summary
        });
    } catch (error) {
        next(error);
    }
};

export const getRecentReportsController = async (req, res, next) => {
    try {
        const reports = await getRecentReports(req.user._id);

        res.status(200).json({
            success: true,
            count: reports.length,
            data: reports
        });
    } catch (error) {
        next(error);
    }
};