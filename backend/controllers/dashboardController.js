const UserProgress = require("../models/UserProgress");
const Resume = require("../models/Resume");
const asyncHandler = require("../utils/asyncHandler");

// @route  GET /api/dashboard
const getDashboard = asyncHandler(async (req, res) => {
  let progress = await UserProgress.findOne({ userId: req.user.id });

  if (!progress) {
    progress = await UserProgress.create({ userId: req.user.id });
  }

  const latestResume = await Resume.findOne({ userId: req.user.id })
    .sort({ createdAt: -1 })
    .select("atsScore version createdAt");

  res.json({
    resumeScore: latestResume?.atsScore ?? null,
    resumeVersion: latestResume?.version ?? null,
    interview: {
      attempted: progress.interviewStats.totalAttempted,
      average: progress.interviewStats.avgScore,
    },
    coding: {
      easy: progress.codingStats.byDifficulty.easy,
      medium: progress.codingStats.byDifficulty.medium,
      hard: progress.codingStats.byDifficulty.hard,
      totalSolved: progress.codingStats.totalSolved,
    },
    streak: progress.streak,
    lastActiveDate: progress.lastActiveDate,
  });
});

module.exports = { getDashboard };
