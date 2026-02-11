const express = require("express");
const router = express.Router();

const { submitContribution } = require("../controllers/contributionController");
const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, submitContribution);

module.exports = router;
