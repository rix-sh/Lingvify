const Contribution = require("../models/Contribution");
const { allocateInitialPayment } = require("../services/paymentService");

exports.submitContribution = async (req, res) => {
  try {
    const user = req.user;

    if (user.role !== "LINGUIST") {
      return res.status(403).json({ message: "Only linguists can submit" });
    }

    const { content } = req.body;

    const contribution = await Contribution.create({
      userId: user._id,
      language: user.language,
      content,
      initialPaid: 50,
    });

    // Allocate 50% instantly
    await allocateInitialPayment(user._id, contribution._id);

    res.status(201).json({
      message: "Contribution submitted. 50% payment allocated.",
      contribution,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
