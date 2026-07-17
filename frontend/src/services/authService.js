import api from "../api/axios";

// POST /api/auth/register -> { token, user: { id, name, email, role } }
export const register = (payload) => api.post("/auth/register", payload).then((r) => r.data);

// POST /api/auth/login -> { token, user }
export const login = (payload) => api.post("/auth/login", payload).then((r) => r.data);

// POST /api/auth/forgot-password -> { message, devResetUrl? }
export const forgotPassword = (email) =>
  api.post("/auth/forgot-password", { email }).then((r) => r.data);

// POST /api/auth/reset-password -> { message }
export const resetPassword = (token, newPassword) =>
  api.post("/auth/reset-password", { token, newPassword }).then((r) => r.data);
