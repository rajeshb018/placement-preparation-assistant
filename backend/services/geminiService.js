const { callGemini } = require("../config/gemini");

// Strips markdown code fences that Gemini sometimes wraps JSON in
const cleanJson = (text) => text.replace(/```json|```/g, "").trim();

/**
 * Analyzes resume text and returns AI-generated improvement suggestions.
 * Keyword/section scoring itself is handled separately in atsService.js
 * (deterministic, not LLM-based) so the ATS score stays explainable.
 */
const getResumeSuggestions = async (resumeText, targetRole = "Software Engineer") => {
  const prompt = `
You are an expert technical resume reviewer. A candidate is applying for a "${targetRole}" role.
Review the resume text below and return ONLY a JSON object (no markdown, no preamble) in this exact shape:
{
  "suggestions": ["short actionable suggestion", "..."]
}
Give 5-8 concise, specific, actionable suggestions (each under 20 words).

Resume text:
"""
${resumeText.slice(0, 6000)}
"""
`;

  const raw = await callGemini(prompt);
  const parsed = JSON.parse(cleanJson(raw));
  return parsed.suggestions || [];
};

/**
 * Evaluates a student's interview answer and returns structured feedback.
 */
const getInterviewFeedback = async (question, userAnswer) => {
  const prompt = `
You are an interview coach. Evaluate the candidate's answer to the question below.
Return ONLY a JSON object (no markdown, no preamble) in this exact shape:
{
  "score": <integer 0-100>,
  "strengths": ["short point", "..."],
  "improvements": ["short point", "..."]
}

Question: "${question}"
Candidate's Answer: "${userAnswer}"
`;

  const raw = await callGemini(prompt);
  const parsed = JSON.parse(cleanJson(raw));
  return {
    score: parsed.score ?? 0,
    strengths: parsed.strengths || [],
    improvements: parsed.improvements || [],
  };
};

module.exports = { getResumeSuggestions, getInterviewFeedback };
