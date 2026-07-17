const mongoose = require("mongoose");

const userProgressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    resumeCompleted: { type: Boolean, default: false },
    interviewStats: {
      totalAttempted: { type: Number, default: 0 },
      avgScore: { type: Number, default: 0 },
    },
    codingStats: {
      totalSolved: { type: Number, default: 0 },
      byDifficulty: {
        easy: { type: Number, default: 0 },
        medium: { type: Number, default: 0 },
        hard: { type: Number, default: 0 },
      },
    },
    streak: { type: Number, default: 0 },
    lastActiveDate: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model("UserProgress", userProgressSchema);
