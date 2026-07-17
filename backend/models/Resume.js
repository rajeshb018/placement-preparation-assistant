const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    fileUrl: { type: String, required: true },
    parsedText: String,
    atsScore: { type: Number, min: 0, max: 100 },
    atsBreakdown: {
      keywordMatch: Number,
      sectionCompleteness: Number,
      formatting: Number,
    },
    aiSuggestions: [String],
    targetRole: String,
    version: { type: Number, default: 1 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Resume", resumeSchema);
