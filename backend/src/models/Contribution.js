const mongoose = require("mongoose");

const contributionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    language: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    totalAmount: {
      type: Number,
      default: 100,
    },
    initialPaid: {
      type: Number,
      default: 0,
    },
    finalPaid: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ["UNDER_REVIEW", "REVIEW_COMPLETE"],
      default: "UNDER_REVIEW",
    },
    reviewsCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Contribution", contributionSchema);
