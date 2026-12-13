import mongoose from "mongoose";

const itemSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 100
        },

        description: {
            type: String,
            required: true,
            trim: true,
            minlength: 10,
            maxlength: 2000
        },

        category: {
            type: String,
            required: true,
            enum: [
                "electronics",
                "bags",
                "clothing",
                "accessories",
                "documents",
                "jewellery",
                "keys",
                "other"
            ]
        },

        type: {
            type: String,
            required: true,
            enum: ["lost", "found"]
        },

        color: {
            type: String,
            trim: true,
            maxlength: 50
        },

        location: {
            type: String,
            required: true,
            trim: true,
            maxlength: 200
        },

        date: {
            type: Date,
            required: true
        },

        images: {
            type: [String],
            default: []
        },

        reportedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        status: {
            type: String,
            enum: [
                "active",
                "potential_match",
                "under_verification",
                "recovered",
                "closed"
            ],
            default: "active"
        },

        moderationStatus: {
            type: String,
            enum: ["pending", "approved", "rejected"],
            default: "pending"
        },

        moderationNote: {
            type: String,
            trim: true,
            maxlength: 500,
            default: null
        }
    },
    {
        timestamps: true
    }
);

const Item = mongoose.model("Item", itemSchema);

export default Item;