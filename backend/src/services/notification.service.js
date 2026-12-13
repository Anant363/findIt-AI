import Notification from "../models/notification.model.js";

export const getMyNotifications = async (userId) => {
    const notifications = await Notification.find({
        recipient: userId
    })
        .sort({ createdAt: -1 })
        .limit(20);

    return notifications;
};

export const getUnreadNotificationCount = async (userId) => {
    const unreadCount = await Notification.countDocuments({
        recipient: userId,
        isRead: false
    });

    return unreadCount;
};

export const markNotificationAsRead = async (notificationId, userId) => {
    const notification = await Notification.findOne({
        _id: notificationId,
        recipient: userId
    });

    if (!notification) {
        return null;
    }

    if (!notification.isRead) {
        notification.isRead = true;
        notification.readAt = new Date();

        await notification.save();
    }

    return notification;
};

export const markAllNotificationsAsRead = async (userId) => {
    const result = await Notification.updateMany(
        {
            recipient: userId,
            isRead: false
        },
        {
            $set: {
                isRead: true,
                readAt: new Date()
            }
        }
    );

    return result.modifiedCount;
};