import api from "../api/axios";

// POST /api/resume/upload (multipart: resume=<file>, targetRole=<string>)
// -> { id, score, breakdown: { keywordMatch, sectionCompleteness, formatting }, suggestions: [], version }
export const uploadResume = (file, targetRole, onProgress) => {
  const formData = new FormData();
  formData.append("resume", file);
  if (targetRole) formData.append("targetRole", targetRole);

  return api
    .post("/resume/upload", formData, {
      onUploadProgress: (evt) => {
        if (onProgress && evt.total) {
          onProgress(Math.round((evt.loaded * 100) / evt.total));
        }
      },
    })
    .then((r) => r.data);
};

// GET /api/resume/history -> [{ _id, atsScore, atsBreakdown, targetRole, version, createdAt, ... }]
export const getResumeHistory = () => api.get("/resume/history").then((r) => r.data);
