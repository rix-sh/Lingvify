const express = require("express");
const router = express.Router();

const {
  getPendingLinguists,
  verifyLinguist,
} = require("../controllers/adminController");

const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

// Only ADMIN can access these
router.get("/pending", protect, authorize("ADMIN"), getPendingLinguists);

router.put("/verify/:id", protect, authorize("ADMIN"), verifyLinguist);

module.exports = router;
