# AI Placement Preparation Assistant — Backend

## Setup

```bash
cd backend
npm install
cp .env.example .env   # then fill in your MongoDB URI, JWT secret, Gemini API key
npm run seed            # populates question banks + creates a default admin
npm run dev              # starts the server with nodemon
```

Default admin login (created by the seed script):
- email: `admin@placementprep.com`
- password: `Admin@123`
**Change this password immediately in any real deployment.**

## Folder Structure

```
backend/
├── config/        # DB connection, Gemini API wrapper
├── controllers/    # Request handlers (business logic)
├── middleware/      # auth, file upload, error handling
├── models/          # Mongoose schemas
├── routes/           # Express route definitions
├── services/           # ATS scoring + Gemini prompt logic
├── seed/                # Seed script + sample question data
├── uploads/               # Uploaded resume PDFs (dev only — use S3 in production)
├── app.js
└── server.js
```

## API Reference

### Auth
| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | — | Create account |
| POST | `/api/auth/login` | — | Returns JWT |
| POST | `/api/auth/forgot-password` | — | Generates reset token |
| POST | `/api/auth/reset-password` | — | Resets password with token |

### Resume
| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/resume/upload` | student | Multipart form, field name `resume` (PDF) |
| GET | `/api/resume/history` | student | Past uploads + scores |

### Interview
| Method | Route | Auth | Description |
|---|---|---|---|
| GET | `/api/interview/questions` | student | Filter by `type`, `company`, `difficulty`, `topic` |
| POST | `/api/interview/answer` | student | `{ questionId, answer }` → AI feedback |
| GET | `/api/interview/attempts` | student | Own attempt history |
| POST | `/api/interview/questions` | admin | Add question |
| DELETE | `/api/interview/questions/:id` | admin | Remove question |

### Coding
| Method | Route | Auth | Description |
|---|---|---|---|
| GET | `/api/coding/questions` | student | Filter by `difficulty`, `topic`, `company` |
| POST | `/api/coding/submit` | student | `{ questionId, code, language, status }` |
| GET | `/api/coding/progress` | student | Own progress |
| POST | `/api/coding/questions` | admin | Add question |
| DELETE | `/api/coding/questions/:id` | admin | Remove question |

### Dashboard
| Method | Route | Auth | Description |
|---|---|---|---|
| GET | `/api/dashboard` | student | Aggregated resume/interview/coding/streak stats |
| GET | `/api/dashboard/admin/users` | admin | List all users |

All protected routes require `Authorization: Bearer <token>`.

## Known Gaps / Next Steps (be upfront about these in a demo or viva)

1. **Coding judge**: `/api/coding/submit` currently records the submission
   but does **not execute code**. Auto-grading requires a sandboxed runner
   (Docker, Judge0 API, or similar) — not wired up yet.
2. **Email delivery**: `forgot-password` generates a reset token but the
   `devResetUrl` is returned directly in the response instead of emailed.
   Wire up `nodemailer` with your SMTP credentials to send it for real.
3. **Question bank size**: sample seed data has ~10 items per category.
   Expand `seed/data/*.js` to reach the target counts (200 HR / 300
   Technical / 200 Coding) before final submission — the schema and
   seeding pipeline already support it, it's just a data-entry pass.
4. **File storage**: resumes are saved to local disk (`/uploads`). Fine
   for a demo; switch to S3/Cloudinary before any real deployment since
   Render/Vercel don't persist local disk across deploys.
