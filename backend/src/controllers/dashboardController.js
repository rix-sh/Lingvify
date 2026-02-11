const Contribution = require("../models/Contribution");
const Transaction = require("../models/Transaction");
const Review = require("../models/Review");

exports.getDashboardData = async (req, res) => {
  try {
    const user = req.user;

    // Total earnings
    const transactions = await Transaction.find({ userId: user._id });
    const totalEarnings = transactions.reduce((sum, t) => sum + t.amount, 0);

    // Contributions
    const contributions = await Contribution.find({
      userId: user._id,
    });

    const totalContributions = contributions.length;

    const pendingContributions = contributions.filter(
      (c) => c.status === "UNDER_REVIEW"
    ).length;

    const completedContributions = contributions.filter(
      (c) => c.status === "REVIEW_COMPLETE"
    ).length;

    // Review stats
    const reviews = await Review.find({
      reviewerId: user._id,
    });

    const totalReviewsGiven = reviews.length;

    res.json({
      totalEarnings,
      totalContributions,
      pendingContributions,
      completedContributions,
      totalReviewsGiven,
      walletBalance: user.walletBalance,
      contributions,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
