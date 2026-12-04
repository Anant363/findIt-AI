import mongoose from "mongoose";

const matchSchema = new mongoose.Schema(
  {
    lostItem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Item",
      required: true
    },

    foundItem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Item",
      required: true
    },

    score: {
      type: Number,
      required: true,
      min: 0,
      max: 100
    },

    status: {
      type: String,
      enum: [
        "pending",
        "notified",
        "verification_requested",
        "confirmed",
        "rejected",
        "expired"
      ],
      default: "pending"
    },

    matchReasons: {
      type: [String],
      default: []
    },

    reviewedAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

matchSchema.index(
  { lostItem: 1, foundItem: 1 },
  { unique: true }
);

const Match = mongoose.model("Match", matchSchema);

export default Match;
