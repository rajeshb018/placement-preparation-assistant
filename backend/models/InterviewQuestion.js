const mongoose = require("mongoose");

const interviewQuestionSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["HR", "Technical", "Company-Specific"],
      required: true,
    },
    company: { type: String, default: null },
    topic: String,
    question: { type: String, required: true },
    sampleAnswer: String,
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      default: "Medium",
    },
    tags: [String],
  },
  { timestamps: true }
);

interviewQuestionSchema.index({ type: 1, company: 1, difficulty: 1 });

module.exports = mongoose.model("InterviewQuestion", interviewQuestionSchema);
