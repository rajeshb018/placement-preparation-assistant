const CodingQuestion = require("../models/CodingQuestion");
const CodingProgress = require("../models/CodingProgress");
const UserProgress = require("../models/UserProgress");
const asyncHandler = require("../utils/asyncHandler");

// @route  GET /api/coding/questions
// Query params: difficulty, topic, company, limit
const getQuestions = asyncHandler(async (req, res) => {
  const { difficulty, topic, company, limit = 20 } = req.query;

  const filter = {};
  if (difficulty) filter.difficulty = difficulty;
  if (topic) filter.topic = topic;
  if (company) filter.companyTags = company;

  const questions = await CodingQuestion.find(filter)
    .select("-testCases.expectedOutput") // hide expected outputs, keep sample I/O visible
    .limit(Number(limit));

  res.json(questions);
});

// @route  GET /api/coding/questions/:id
const getQuestionById = asyncHandler(async (req, res) => {
  const question = await CodingQuestion.findById(req.params.id);
  if (!question) {
    return res.status(404).json({ message: "Question not found" });
  }
  // Only expose non-hidden test cases to the client
  const visibleTestCases = question.testCases.filter((tc) => !tc.isHidden);
  res.json({ ...question.toObject(), testCases: visibleTestCases });
});

/**
 * NOTE: This does NOT execute code. Running untrusted user code safely
 * requires a sandboxed judge (e.g. Docker containers, Judge0, or a
 * serverless execution service) — that's a separate infrastructure
 * component to build/integrate before this can auto-grade submissions.
 * For now this records the submission and lets the status be set
 * manually or via a future judge integration.
 *
 * @route  POST /api/coding/submit
 */
const submitCode = asyncHandler(async (req, res) => {
  const { questionId, code, language, status } = req.body;

  if (!questionId || !code || !language) {
    return res.status(400).json({ message: "questionId, code and language are required" });
  }

  const question = await CodingQuestion.findById(questionId);
  if (!question) {
    return res.status(404).json({ message: "Question not found" });
  }

  const resolvedStatus = ["Attempted", "Solved"].includes(status) ? status : "Attempted";

  const progress = await CodingProgress.findOneAndUpdate(
    { userId: req.user.id, questionId },
    {
      $set: {
        submittedCode: code,
        language,
        status: resolvedStatus,
        lastAttemptedAt: new Date(),
      },
      $inc: { attempts: 1 },
    },
    { upsert: true, new: true }
  );

  // Recalculate dashboard rollup stats for coding
  const solved = await CodingProgress.find({
    userId: req.user.id,
    status: "Solved",
  }).populate("questionId", "difficulty");

  const byDifficulty = { easy: 0, medium: 0, hard: 0 };
  solved.forEach((p) => {
    const diff = p.questionId?.difficulty?.toLowerCase();
    if (diff && byDifficulty[diff] !== undefined) byDifficulty[diff] += 1;
  });

  await UserProgress.findOneAndUpdate(
    { userId: req.user.id },
    {
      "codingStats.totalSolved": solved.length,
      "codingStats.byDifficulty": byDifficulty,
      lastActiveDate: new Date(),
    },
    { upsert: true }
  );

  res.status(201).json(progress);
});

// @route  GET /api/coding/progress
const getMyProgress = asyncHandler(async (req, res) => {
  const progress = await CodingProgress.find({ userId: req.user.id }).populate(
    "questionId",
    "title difficulty topic"
  );
  res.json(progress);
});

module.exports = { getQuestions, getQuestionById, submitCode, getMyProgress };
