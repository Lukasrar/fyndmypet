# Development

## Setup

`npm install`, copy `.env.example` to `.env` and point `VITE_API_BASE_URL` at the backend (local: `http://localhost:3000`).

## Run and release

- `npm run dev` (not verified)
- `npm run build` (verified on 2026-12-27 through its `tsc -b` and `vite build` steps)
- `npm run preview` (not verified)
- Backend: `npm run start:dev`, `npm test` (Vitest) (not verified). Variables: `MONGODB_URI`, `JWT_SECRET`, `FRONTEND_URL`, `PORT`, `AZURE_CONTENT_SAFETY_ENDPOINT`, `AZURE_CONTENT_SAFETY_KEY`, `AZURE_VISION_ENDPOINT`, `AZURE_VISION_KEY`.
- Production: frontend and backend on Render free tier; frontend at https://fyndmypet.onrender.com. This repository has no deploy configuration or CI.
- Tests (BE-12, backlog): prioritise security and business rules, not coverage.

## Conventions

- New copy in both languages in `src/i18n.tsx`, through `useI18n`. Accessibility attributes and labels in English.
- `feature/<card>` branches, PR into `main`, commits like `feat: ...`.

## Design

Inter, Lucide icons, Leaflet + OpenStreetMap map, text logo ("fynd" blue, "mypet" soft black). Colors in `tailwind.config.js`. Sign-up and sign-in use a split layout (form only on mobile). The public page is made for the street and the phone: status on top, large photo and a WhatsApp button fixed at the bottom.

## Traps

- Render free tier sleeps after about 15 min and takes about 1 min to wake up.
- `FRONTEND_URL` is the exact origin, with no trailing slash.
- On Render, `/* → /index.html` as a Rewrite, never a Redirect.
- Atlas free tier has 512 MB: large photos fill it quickly.
- Geolocation requires HTTPS.
- Azure: resources in East US, F0 plan (usage stops at the limit).
- Mongo migrations are written by hand (`migrate-mongo`).
- Mongoose: a query without `await` is always truthy. A DTO with an `undefined` field + `Object.assign` erases good data.
