const express = require("express");
const router = express.Router();
const { protect, adminOnly } = require("../middleware/authMiddleware");
const InterviewQuestion = require("../models/InterviewQuestion");
const {
  getQuestions,
  getQuestionById,
  submitAnswer,
  getMyAttempts,
} = require("../controllers/interviewController");
const asyncHandler = require("../utils/asyncHandler");

router.get("/questions", protect, getQuestions);
router.get("/questions/:id", protect, getQuestionById);
router.post("/answer", protect, submitAnswer);
router.get("/attempts", protect, getMyAttempts);

// Admin-only: add / delete interview questions
router.post(
  "/questions",
  protect,
  adminOnly,
  asyncHandler(async (req, res) => {
    const question = await InterviewQuestion.create(req.body);
    res.status(201).json(question);
  })
);

router.delete(
  "/questions/:id",
  protect,
  adminOnly,
  asyncHandler(async (req, res) => {
    await InterviewQuestion.findByIdAndDelete(req.params.id);
    res.json({ message: "Question deleted" });
  })
);

module.exports = router;
