import api from "../api/axios";

// GET /api/interview/questions?type&company&difficulty&topic&limit
export const getInterviewQuestions = (params = {}) =>
  api.get("/interview/questions", { params }).then((r) => r.data);

// GET /api/interview/questions/:id
export const getInterviewQuestionById = (id) =>
  api.get(`/interview/questions/${id}`).then((r) => r.data);

// POST /api/interview/answer -> { attemptId, feedback: { score, strengths, improvements } }
export const submitInterviewAnswer = (questionId, answer) =>
  api.post("/interview/answer", { questionId, answer }).then((r) => r.data);

// GET /api/interview/attempts
export const getInterviewAttempts = () => api.get("/interview/attempts").then((r) => r.data);
