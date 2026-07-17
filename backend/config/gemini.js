// Lightweight fetch-based wrapper around the Gemini API.
// Kept separate from services/geminiService.js so the raw HTTP call
// and the prompt-building logic don't live in the same file.

const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models";

const callGemini = async (prompt) => {
  const model = process.env.GEMINI_MODEL || "gemini-1.5-flash";
  const url = `${GEMINI_API_URL}/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gemini API error (${response.status}): ${errText}`);
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) {
    throw new Error("Gemini API returned no content");
  }

  return text;
};

module.exports = { callGemini };
