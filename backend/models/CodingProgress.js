const mongoose = require("mongoose");

const codingProgressSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    questionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "CodingQuestion",
      required: true,
    },
    status: {
      type: String,
      enum: ["Not Started", "Attempted", "Solved"],
      default: "Not Started",
    },
    attempts: { type: Number, default: 0 },
    lastAttemptedAt: Date,
    submittedCode: String,
    language: String,
  },
  { timestamps: true }
);

codingProgressSchema.index({ userId: 1, questionId: 1 }, { unique: true });

module.exports = mongoose.model("CodingProgress", codingProgressSchema);
