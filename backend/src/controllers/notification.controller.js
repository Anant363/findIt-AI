import { getMyNotifications } from "../services/notification.service.js";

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