import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },

    type: {
      type: String,
      required: true,
      enum: [
        "potential_match",
        "recovery_request",
        "recovery_response",
        "item_recovered",
        "item_approved",
        "item_rejected"
      ]
    },

    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100
    },

    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500
    },

    relatedItem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Item",
      default: null
    },

    relatedMatch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Match",
      default: null
    },

    isRead: {
      type: Boolean,
      default: false
    },

    readAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

notificationSchema.index({
  recipient: 1,
  isRead: 1,
  createdAt: -1
});

const Notification = mongoose.model(
  "Notification",
  notificationSchema
);

export default Notification;
