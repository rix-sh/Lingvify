const User = require("../models/User");
const Transaction = require("../models/Transaction");

const allocateInitialPayment = async (userId, contributionId) => {
  const user = await User.findById(userId);

  user.walletBalance += 50;
  await user.save();

  await Transaction.create({
    userId,
    contributionId,
    amount: 50,
    type: "INITIAL",
  });
};

const allocateFinalPayment = async (userId, contributionId, amount) => {
  const user = await User.findById(userId);

  user.walletBalance += amount;
  await user.save();

  await Transaction.create({
    userId,
    contributionId,
    amount,
    type: "FINAL",
  });
};

module.exports = {
  allocateInitialPayment,
  allocateFinalPayment,
};
