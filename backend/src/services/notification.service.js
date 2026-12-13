import Notification from "../models/notification.model.js";

export const getMyNotifications = async (userId) => {
    const notifications = await Notification.find({
        recipient: userId
    })
        .sort({ createdAt: -1 })
        .limit(20);

    return notifications;
};