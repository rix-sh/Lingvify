const calculateFinalPayment = (positiveCount) => {
  if (positiveCount === 5) return 50;
  if (positiveCount === 4) return 40;
  if (positiveCount === 3) return 25;
  if (positiveCount === 2) return 10;
  if (positiveCount === 1) return 10;
  return 0;
};

module.exports = calculateFinalPayment;
