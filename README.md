# Micro-habits Streak

A small habit-tracking web app. This repository contains the static frontend pages, a Node/Express backend (Postgres), and design system documentation.

## Quick links
- DESIGN_SYSTEM.md — full design system
- DESIGN_SYSTEM_QUICK_REFERENCE.md — quick token & utility reference
- PAGES_AND_API.md — pages list, API endpoints, data models
- IMPLEMENTATION_REPORT.md — implementation overview & status

## Setup (backend)
1. cd Backend
2. npm install
3. Create a .env file with:
   - DB_HOST
   - DB_PORT
   - DB_NAME
   - DB_USER
   - DB_PASSWORD
   - JWT_SECRET
   - PORT (optional)
4. npm start

## Frontend
Open Index/index.html or Home/home.html in a browser. For full integration, run the backend and ensure API endpoints are reachable (set correct API base URL in frontend code if needed).

## Contribution
- Update DESIGN_SYSTEM.md for new tokens/components.
- Document new API endpoints in PAGES_AND_API.md.
- Add DB migrations and seeds when schema changes.

**Last updated:** 2026-06-13
