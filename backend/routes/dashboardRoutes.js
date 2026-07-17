const express = require("express");
const router = express.Router();
const { protect, adminOnly } = require("../middleware/authMiddleware");
const { getDashboard } = require("../controllers/dashboardController");
const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");

router.get("/", protect, getDashboard);

// Admin-only: view all users (basic admin analytics)
router.get(
  "/admin/users",
  protect,
  adminOnly,
  asyncHandler(async (req, res) => {
    const users = await User.find().select("-passwordHash");
    res.json(users);
  })
);

module.exports = router;
