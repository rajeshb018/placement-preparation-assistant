// Deterministic ATS scoring so the number shown to students is explainable
// and reproducible — this is intentionally NOT delegated to Gemini.
// Score = weighted average of keyword match, section completeness, formatting.

const EXPECTED_SECTIONS = [
  "education",
  "experience",
  "projects",
  "skills",
  "certifications",
];

const COMMON_ROLE_KEYWORDS = {
  "software engineer": [
    "javascript", "python", "java", "react", "node", "sql", "git",
    "api", "data structures", "algorithms", "system design", "testing",
  ],
  "data analyst": [
    "sql", "excel", "python", "tableau", "power bi", "statistics",
    "data cleaning", "visualization", "pandas",
  ],
  "default": [
    "communication", "leadership", "project", "team", "problem solving",
  ],
};

const scoreSectionCompleteness = (text) => {
  const lowerText = text.toLowerCase();
  const found = EXPECTED_SECTIONS.filter((s) => lowerText.includes(s));
  return Math.round((found.length / EXPECTED_SECTIONS.length) * 100);
};

const scoreKeywordMatch = (text, targetRole) => {
  const lowerText = text.toLowerCase();
  const roleKey = Object.keys(COMMON_ROLE_KEYWORDS).find((key) =>
    targetRole.toLowerCase().includes(key)
  ) || "default";

  const keywords = COMMON_ROLE_KEYWORDS[roleKey];
  const matched = keywords.filter((kw) => lowerText.includes(kw));
  return Math.round((matched.length / keywords.length) * 100);
};

const scoreFormatting = (text) => {
  let score = 100;

  // Penalize resumes that are suspiciously short (likely missing content
  // due to bad PDF extraction or a sparse resume)
  if (text.length < 500) score -= 30;

  // Penalize excessive special characters, often a sign of broken PDF parsing
  const specialCharRatio =
    (text.match(/[^a-zA-Z0-9\s.,;:()\-]/g) || []).length / text.length;
  if (specialCharRatio > 0.05) score -= 20;

  // Reward presence of bullet-style formatting
  if (/[•\-*]\s/.test(text)) score += 0;

  return Math.max(0, Math.min(100, score));
};

const calculateAtsScore = (resumeText, targetRole = "Software Engineer") => {
  const keywordMatch = scoreKeywordMatch(resumeText, targetRole);
  const sectionCompleteness = scoreSectionCompleteness(resumeText);
  const formatting = scoreFormatting(resumeText);

  // Weighted average: keyword match matters most for ATS pass-through,
  // followed by section completeness, then raw formatting quality.
  const overall = Math.round(
    keywordMatch * 0.5 + sectionCompleteness * 0.3 + formatting * 0.2
  );

  return {
    atsScore: overall,
    atsBreakdown: { keywordMatch, sectionCompleteness, formatting },
  };
};

module.exports = { calculateAtsScore };
