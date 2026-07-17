import api from "../api/axios";

// GET /api/coding/questions?difficulty&topic&company&limit
export const getCodingQuestions = (params = {}) =>
  api.get("/coding/questions", { params }).then((r) => r.data);

// GET /api/coding/questions/:id
export const getCodingQuestionById = (id) => api.get(`/coding/questions/${id}`).then((r) => r.data);

// POST /api/coding/submit { questionId, code, language, status? } -> progress doc
// NOTE: the backend does not execute code (no sandboxed judge is wired up yet).
// This records the submission; "Solved" vs "Attempted" is set by the caller.
export const submitCode = (payload) => api.post("/coding/submit", payload).then((r) => r.data);

// GET /api/coding/progress
export const getMyCodingProgress = () => api.get("/coding/progress").then((r) => r.data);
