
import mongoose from "mongoose";

const recoveryRequestSchema = new mongoose.Schema(
  {
    match: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Match",
      required: true
    },

    requestedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    respondedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },

    status: {
      type: String,
      enum: [
        "pending",
        "accepted",
        "more_information_requested",
        "evidence_submitted",
        "ownership_confirmed",
        "handover_pending",
        "completed",
        "rejected",
        "cancelled",
        "expired"
      ],
      default: "pending"
    },

    requestMessage: {
      type: String,
      trim: true,
      maxlength: 1000
    },

    responseMessage: {
      type: String,
      trim: true,
      maxlength: 1000
    },

    evidence: {
      type: [String],
      default: []
    },

    respondedAt: {
      type: Date,
      default: null
    },

    completedAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);


recoveryRequestSchema.index({
  requestedBy: 1,
  status: 1,
  createdAt: -1
});

recoveryRequestSchema.index({
  respondedBy: 1,
  status: 1,
  createdAt: -1
});

const RecoveryRequest = mongoose.model(
  "RecoveryRequest",
  recoveryRequestSchema
);

export default RecoveryRequest;
