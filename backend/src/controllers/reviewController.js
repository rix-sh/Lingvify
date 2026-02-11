const Review = require("../models/Review");
const Contribution = require("../models/Contribution");
const calculateFinalPayment = require("../utils/calculatePayment");
const { allocateFinalPayment } = require("../services/paymentService");

exports.submitReview = async (req, res) => {
  try {
    const reviewer = req.user;
    const { contributionId, rating } = req.body;

    const contribution = await Contribution.findById(contributionId);

    if (!contribution) {
      return res.status(404).json({ message: "Contribution not found" });
    }

    // Prevent self review
    if (contribution.userId.toString() === reviewer._id.toString()) {
      return res
        .status(400)
        .json({ message: "Cannot review your own contribution" });
    }

    // Stop if already completed
    if (contribution.status === "REVIEW_COMPLETE") {
      return res.status(400).json({ message: "Review phase completed" });
    }

    // Create review
    await Review.create({
      contributionId,
      reviewerId: reviewer._id,
      rating,
    });

    contribution.reviewsCount += 1;
    await contribution.save();

    // If 5 reviews reached → calculate final payment
    if (contribution.reviewsCount === 5) {
      const reviews = await Review.find({ contributionId });

      const positiveCount = reviews.filter((r) => r.rating === true).length;

      const finalAmount = calculateFinalPayment(positiveCount);

      contribution.finalPaid = finalAmount;
      contribution.status = "REVIEW_COMPLETE";
      await contribution.save();

      // Allocate remaining payment
      await allocateFinalPayment(
        contribution.userId,
        contribution._id,
        finalAmount
      );
    }

    res.json({ message: "Review submitted successfully" });
  } catch (error) {
    if (error.code === 11000) {
      return res
        .status(400)
        .json({ message: "You already reviewed this contribution" });
    }
    res.status(500).json({ message: error.message });
  }
};
