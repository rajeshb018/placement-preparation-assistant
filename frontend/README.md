# PrepPilot AI — Frontend

React + Tailwind frontend for the PrepPilot AI Placement Preparation Assistant. Built to talk to
the existing Node/Express/MongoDB backend as-is — no backend routes, controllers, or models were
touched.

## Stack

- React 18 + React Router 6
- Tailwind CSS (custom dark "cockpit" theme — see `tailwind.config.js`)
- Axios (JWT attached via interceptor, auto-redirect to `/login` on 401)
- Context API for auth state (`src/context/AuthContext.jsx`)
- lucide-react for icons

## Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

By default the app expects the backend at `http://localhost:5000/api`. Change
`VITE_API_BASE_URL` in `.env` if your backend runs elsewhere.

Make sure the backend's `CLIENT_URL` env var matches wherever this dev server runs
(`http://localhost:5173` by default) — it's used for CORS and for the password-reset email link.

## Pages

| Route | Page | Notes |
|---|---|---|
| `/` | Landing | Public marketing page |
| `/login`, `/register` | Auth | Store JWT + user in `localStorage` on success |
| `/forgot-password`, `/reset-password/:token` | Password reset | Matches the token-in-URL flow from `authController` |
| `/dashboard` | Dashboard | `GET /api/dashboard` |
| `/resume` | Resume Analyzer | `POST /api/resume/upload` (multipart), `GET /api/resume/history` |
| `/interview` | Interview Practice | `GET /api/interview/questions`, `POST /api/interview/answer`, `GET /api/interview/attempts` |
| `/coding` | Coding Practice | `GET /api/coding/questions`, `GET /api/coding/questions/:id`, `POST /api/coding/submit`, `GET /api/coding/progress` |
| `/profile` | Profile | Identity from the JWT payload + dashboard stats (read-only — see below) |
| `/settings` | Settings | Triggers `POST /api/auth/forgot-password`, sign out |

## Known backend gaps (not fabricated on the frontend)

- **No profile update endpoint.** `register`/`login` only return `{ id, name, email, role }` — no
  `college`/`branch`/`graduationYear`, and there's no `PUT /api/profile` route despite the original
  spec mentioning one. The Profile page is read-only and says so.
- **No authenticated "change password."** Only the email-based forgot/reset flow exists, so
  Settings uses that instead of a fake change-password form.
- **Coding submissions aren't auto-graded.** There's no sandboxed judge wired up yet — `submitCode`
  just records the attempt. The UI lets you mark a submission "Attempted" or "Solved" yourself
  rather than pretending to run your code.

## Structure

```
src/
  api/axios.js          — shared axios instance + interceptors
  services/              — one file per backend route group
  context/AuthContext.jsx
  hooks/                 — useAuth, useApi
  components/
    ui/                  — Button, Card, Input, Badge, ReadinessDial, etc.
    layout/              — AppShell, Sidebar, Topbar, PublicNavbar
    resume/ interview/ coding/  — feature-specific pieces
  pages/                 — one per route
```
