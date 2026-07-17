const InterviewQuestion = require("../models/InterviewQuestion");
const InterviewAttempt = require("../models/InterviewAttempt");
const UserProgress = require("../models/UserProgress");
const asyncHandler = require("../utils/asyncHandler");
const { getInterviewFeedback } = require("../services/geminiService");

// @route  GET /api/interview/questions
// Query params: type, company, difficulty, topic, limit
const getQuestions = asyncHandler(async (req, res) => {
  const { type, company, difficulty, topic, limit = 20 } = req.query;

  const filter = {};
  if (type) filter.type = type;
  if (company) filter.company = company;
  if (difficulty) filter.difficulty = difficulty;
  if (topic) filter.topic = topic;

  const questions = await InterviewQuestion.find(filter)
    .select("-sampleAnswer") // don't leak the answer up front
    .limit(Number(limit));

  res.json(questions);
});

// @route  GET /api/interview/questions/:id
const getQuestionById = asyncHandler(async (req, res) => {
  const question = await InterviewQuestion.findById(req.params.id);
  if (!question) {
    return res.status(404).json({ message: "Question not found" });
  }
  res.json(question);
});

// @route  POST /api/interview/answer
const submitAnswer = asyncHandler(async (req, res) => {
  const { questionId, answer } = req.body;

  if (!questionId || !answer) {
    return res.status(400).json({ message: "questionId and answer are required" });
  }

  const question = await InterviewQuestion.findById(questionId);
  if (!question) {
    return res.status(404).json({ message: "Question not found" });
  }

  const feedback = await getInterviewFeedback(question.question, answer);

  const attempt = await InterviewAttempt.create({
    userId: req.user.id,
    questionId,
    userAnswer: answer,
    aiFeedback: feedback,
  });

  // Update the rollup stats used by the dashboard
  const allAttempts = await InterviewAttempt.find({ userId: req.user.id }).select(
    "aiFeedback.score"
  );
  const avgScore =
    allAttempts.reduce((sum, a) => sum + (a.aiFeedback?.score || 0), 0) /
    allAttempts.length;

  await UserProgress.findOneAndUpdate(
    { userId: req.user.id },
    {
      "interviewStats.totalAttempted": allAttempts.length,
      "interviewStats.avgScore": Math.round(avgScore),
      lastActiveDate: new Date(),
    },
    { upsert: true }
  );

  res.status(201).json({
    attemptId: attempt._id,
    feedback,
  });
});

// @route  GET /api/interview/attempts
const getMyAttempts = asyncHandler(async (req, res) => {
  const attempts = await InterviewAttempt.find({ userId: req.user.id })
    .populate("questionId", "question type company difficulty")
    .sort({ createdAt: -1 });

  res.json(attempts);
});

module.exports = { getQuestions, getQuestionById, submitAnswer, getMyAttempts };
