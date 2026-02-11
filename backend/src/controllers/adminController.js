const User = require("../models/User");

// Get all unverified linguists
exports.getPendingLinguists = async (req, res) => {
  try {
    const users = await User.find({
      role: "LINGUIST",
      verified: false,
    }).select("-password");

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Approve linguist
exports.verifyLinguist = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);

    if (!user || user.role !== "LINGUIST") {
      return res.status(404).json({ message: "Linguist not found" });
    }

    user.verified = true;
    await user.save();

    res.json({ message: "Linguist verified successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
