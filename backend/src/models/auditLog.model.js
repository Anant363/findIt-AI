import mongoose from "mongoose";

const auditLogSchema = new mongoose.Schema(
  {
    actor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },

    action: {
      type: String,
      required: true,
      enum: [
        "user_registered",
        "item_created",
        "item_updated",
        "item_approved",
        "item_rejected",
        "match_generated",
        "recovery_requested",
        "recovery_completed",
        "user_role_updated"
      ]
    },

    targetType: {
      type: String,
      required: true,
      enum: [
        "user",
        "item",
        "match",
        "recovery_request"
      ]
    },

    targetId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true
    },

    metadata: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    }
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: false
    }
  }
);


auditLogSchema.index({
  actor: 1,
  createdAt: -1
});

auditLogSchema.index({
  targetType: 1,
  targetId: 1,
  createdAt: -1
});

const AuditLog = mongoose.model("AuditLog", auditLogSchema);

export default AuditLog;
