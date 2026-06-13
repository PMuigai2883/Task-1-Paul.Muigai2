# Micro-habits Streak — Pages & Backend Reference

## Project overview
Single-repo app with static frontend pages and a Node/Express backend (Postgres). This file documents every front-end page and the backend API and data models.

---

## Front-end pages (path -> purpose)
- Index\index.html — App shell, main navigation, global styles/scripts.
- Index\Home\home.html — Optional home view in Index folder.
- Home\home.html — Primary landing/dashboard showing streaks, quick actions.
- Activity\Activity.html — Activity feed: habit logs and history, filters.
- You\you.html — User profile, stats, personal settings summary.
- Settings\settings.html — Preferences, notifications, account settings.
- Login\login.html — Authentication UI (login form).
- Subscription\subscription.html — Plans and billing UI.
- Workarounds\workarounds.html — Temporary fixes/troubleshooting links.
- Help\help.html — Help center and FAQ.

Notes: Pages are static HTML; components and styles live in Index/styles.css and Index/design-system.css.

---

## Backend: overview & run
- Location: Backend/
- Main file: Backend/server.js
- Dependencies: express, cors, dotenv, pg, bcryptjs, jsonwebtoken
- Run: in Backend/ run `npm install` then `npm start` (or `npm run dev`).
- Env variables required:
  - DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD
  - JWT_SECRET
  - PORT (optional)

---

## Authentication
- Uses JWT signed with JWT_SECRET (expires 24h).
- Send token in Authorization header: `Authorization: Bearer <token>`.

---

## API endpoints
All endpoints under `/api`.

Auth
- POST /api/auth/signup
  - Body: { firstName, lastName, email, password }
  - Response: { message, userId, token }
  - Errors: 400 (missing fields), 400 (email exists), 500

- POST /api/auth/login
  - Body: { email, password }
  - Response: { message, userId, firstName, lastName, token }
  - Errors: 400 (missing), 401 (not found or invalid password), 500

Commitments
- GET /api/commitments (auth)
  - Returns list of commitments for authenticated user.

- POST /api/commitments (auth)
  - Body: { title, description, targetDate, type }
  - Returns created commitment object.
  - Errors: 400 (missing fields), 500

- PUT /api/commitments/:id (auth)
  - Body: { title, description, targetDate, type, completed }
  - Returns updated commitment or 404 if not found.

- DELETE /api/commitments/:id (auth)
  - Deletes commitment; returns message or 404.

Steps
- GET /api/commitments/:commitmentId/steps (auth)
  - Returns steps for the commitment (user ownership enforced).

- POST /api/commitments/:commitmentId/steps (auth)
  - Body: { title, dueDate }
  - Returns created step.

- PUT /api/steps/:id (auth)
  - Body: { completed }
  - Returns updated step.

- DELETE /api/steps/:id (auth)
  - Deletes step; returns message.

---

## Data models (inferred)
These are inferred from SQL used in the backend. Adjust to match actual DB migrations.

users
- id (serial PK)
- email (text, unique)
- password_hash (text)
- first_name (text)
- last_name (text)
- created_at (timestamp, default now())

commitments
- id (serial PK)
- user_id (FK -> users.id)
- title (text)
- description (text)
- target_date (date or timestamp)
- type (text)
- completed (boolean, default false)
- created_at (timestamp)

steps
- id (serial PK)
- commitment_id (FK -> commitments.id)
- title (text)
- due_date (date)
- completed (boolean, default false)
- created_at (timestamp)

---

## Integration notes
- Backend protects user-specific data using req.userId from JWT.
- Passwords hashed with bcryptjs before storing.
- Unique email constraint handled (Postgres error code 23505).

---

## Testing tips
- Use Postman or curl to exercise auth endpoints, obtain token, then call protected endpoints with the Authorization header.
- Verify ownership: commitIds/step lists are scoped to authenticated user.

---

If you want, next steps:
- Add DB migration SQL or a schema file.
- Add example curl commands for each endpoint.
- Expand each front-end page with component breakdowns and used API calls.

**Last updated:** 2026-06-13
