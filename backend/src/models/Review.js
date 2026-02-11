const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    contributionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Contribution",
      required: true,
    },
    reviewerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    rating: {
      type: Boolean, // true = positive, false = negative
      required: true,
    },
  },
  { timestamps: true }
);

// Prevent duplicate review (same reviewer + same contribution)
reviewSchema.index({ contributionId: 1, reviewerId: 1 }, { unique: true });

module.exports = mongoose.model("Review", reviewSchema);
