const express = require("express");
const router = express.Router();
const { protect, adminOnly } = require("../middleware/authMiddleware");
const CodingQuestion = require("../models/CodingQuestion");
const {
  getQuestions,
  getQuestionById,
  submitCode,
  getMyProgress,
} = require("../controllers/codingController");
const asyncHandler = require("../utils/asyncHandler");

router.get("/questions", protect, getQuestions);
router.get("/questions/:id", protect, getQuestionById);
router.post("/submit", protect, submitCode);
router.get("/progress", protect, getMyProgress);

// Admin-only: add / delete coding questions
router.post(
  "/questions",
  protect,
  adminOnly,
  asyncHandler(async (req, res) => {
    const question = await CodingQuestion.create(req.body);
    res.status(201).json(question);
  })
);

router.delete(
  "/questions/:id",
  protect,
  adminOnly,
  asyncHandler(async (req, res) => {
    await CodingQuestion.findByIdAndDelete(req.params.id);
    res.json({ message: "Question deleted" });
  })
);

module.exports = router;
