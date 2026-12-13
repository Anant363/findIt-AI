import { getMyNotifications, getUnreadNotificationCount, markNotificationAsRead, markAllNotificationsAsRead } from "../services/notification.service.js";

export const getMyNotificationsController = async (req, res, next) => {
    try {
        const notifications = await getMyNotifications(req.user._id);

        res.status(200).json({
            success: true,
            count: notifications.length,
            data: notifications
        });
    } catch (error) {
        next(error);
    }
};

export const getUnreadNotificationCountController = async (req, res, next) => {
    try {
        const unreadCount = await getUnreadNotificationCount(req.user._id);

        res.status(200).json({
            success: true,
            data: {
                unreadCount
            }
        });
    } catch (error) {
        next(error);
    }
};

export const markNotificationAsReadController = async (req, res, next) => {
    try {
        const notification = await markNotificationAsRead(
            req.params.id,
            req.user._id
        );

        if (!notification) {
            const error = new Error("Notification not found");
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({
            success: true,
            message: "Notification marked as read",
            data: notification
        });
    } catch (error) {
        next(error);
    }
};

export const markAllNotificationsAsReadController = async (req, res, next) => {
    try {
        const modifiedCount = await markAllNotificationsAsRead(req.user._id);

        res.status(200).json({
            success: true,
            message: "All notifications marked as read",
            data: {
                modifiedCount
            }
        });
    } catch (error) {
        next(error);
    }
};