import api from "../api/axios";

// GET /api/dashboard -> {
//   resumeScore, resumeVersion,
//   interview: { attempted, average },
//   coding: { easy, medium, hard, totalSolved },
//   streak, lastActiveDate
// }
export const getDashboard = () => api.get("/dashboard").then((r) => r.data);
