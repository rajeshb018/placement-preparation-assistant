const mongoose = require("mongoose");

const testCaseSchema = new mongoose.Schema(
  {
    input: String,
    expectedOutput: String,
    isHidden: { type: Boolean, default: false },
  },
  { _id: false }
);

const codingQuestionSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      required: true,
    },
    topic: String,
    constraints: String,
    testCases: [testCaseSchema],
    companyTags: [String],
  },
  { timestamps: true }
);

codingQuestionSchema.index({ difficulty: 1, topic: 1 });

module.exports = mongoose.model("CodingQuestion", codingQuestionSchema);
