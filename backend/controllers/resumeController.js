const fs = require("fs");
const pdfParse = require("pdf-parse");
const Resume = require("../models/Resume");
const UserProgress = require("../models/UserProgress");
const asyncHandler = require("../utils/asyncHandler");
const { calculateAtsScore } = require("../services/atsService");
const { getResumeSuggestions } = require("../services/geminiService");

// @route  POST /api/resume/upload
const uploadResume = asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No PDF file uploaded" });
  }

  const targetRole = req.body.targetRole || "Software Engineer";

  // Extract text from the uploaded PDF
  const fileBuffer = fs.readFileSync(req.file.path);
  const parsed = await pdfParse(fileBuffer);
  const parsedText = parsed.text;

  // Deterministic ATS scoring (explainable, not LLM-based)
  const { atsScore, atsBreakdown } = calculateAtsScore(parsedText, targetRole);

  // AI-generated qualitative suggestions
  let aiSuggestions = [];
  try {
    aiSuggestions = await getResumeSuggestions(parsedText, targetRole);
  } catch (err) {
    console.error("Gemini suggestion generation failed:", err.message);
    // Continue without suggestions rather than failing the whole upload
  }

  // Support resume version history per user
  const previousCount = await Resume.countDocuments({ userId: req.user.id });

  const resume = await Resume.create({
    userId: req.user.id,
    fileUrl: `/uploads/${req.file.filename}`,
    parsedText,
    atsScore,
    atsBreakdown,
    aiSuggestions,
    targetRole,
    version: previousCount + 1,
  });

  await UserProgress.findOneAndUpdate(
    { userId: req.user.id },
    { resumeCompleted: true, lastActiveDate: new Date() },
    { upsert: true }
  );

  res.status(201).json({
    id: resume._id,
    score: resume.atsScore,
    breakdown: resume.atsBreakdown,
    suggestions: resume.aiSuggestions,
    version: resume.version,
  });
});

// @route  GET /api/resume/history
const getResumeHistory = asyncHandler(async (req, res) => {
  const resumes = await Resume.find({ userId: req.user.id })
    .sort({ createdAt: -1 })
    .select("-parsedText");

  res.json(resumes);
});

module.exports = { uploadResume, getResumeHistory };
