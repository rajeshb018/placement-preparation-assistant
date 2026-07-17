const mongoose = require("mongoose");

const interviewAttemptSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    questionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "InterviewQuestion",
      required: true,
    },
    userAnswer: { type: String, required: true },
    aiFeedback: {
      score: Number,
      strengths: [String],
      improvements: [String],
    },
    attemptedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

interviewAttemptSchema.index({ userId: 1, questionId: 1 });

module.exports = mongoose.model("InterviewAttempt", interviewAttemptSchema);
