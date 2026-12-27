# Architecture

## Components

- **Frontend** (this repository): React 18, React Router, React Query, Axios, Formik + Yup, Tailwind, Leaflet, `qrcode`.
- **Backend** (`../findmypet-backend`): NestJS 12 in ESM, Mongoose, Passport JWT, sharp. Modules: auth, users, pets (includes photos and public routes), qr-scan, moderation.
- **Data**: MongoDB Atlas free tier; photos in GridFS (`petPhotos` bucket).

## Authentication

`POST /auth/signin` `{ email, password }` returns `{ accessToken, refreshToken, data }`. Access token lasts 15 min, refresh token 30 days via `POST /auth/refresh`. The frontend keeps both in `localStorage` and renews on 401 (`src/lib/api.ts`). There is no `/api/v1` prefix.

## API routes

- Auth: `POST /auth/signup` (returns the user, no token), `signin`, `refresh`, `forgot-password` (204; generic 401; 5 attempts per 15 min per IP); `GET /auth/whoami`.
- Profile: `GET` and `PATCH /users/my-data`; `PATCH /users/my-data/password` (204).
- Pets (protected): `GET /pets?archived=true`, `POST /pets` (multipart with the data and a required `photo`, moderated before saving; 422 at the limit of 10), `GET`, `PATCH`, `DELETE /pets/:id` (archives), `POST /pets/:id/photo` (`photo` field, JPEG or PNG, 5 MB, resized to at most 1024 px), `POST /pets/:id/qr/revoke`, `POST /pets/:id/mark-lost` and `unmark-lost`, `GET /pets/:id/scans` (latest 50).
- Public: `GET /photos/:photoId`, `GET /public/pets/:code`, `POST /public/pets/:code/qr-scan` (204; an empty body still registers), `GET /public/lost-pets`.

## Data

- **User**: `name`, `username`, `email`, `password` (bcrypt hash), `phoneNumber` (E.164), `city`, `zipCode`, `language`; all required in the database.
- **Pet**: required `name` (min. 3 in the API), `species`, `sex`, `color`; optional `breed`, `yearsOld`, `size`, `description`, `reward`, `photoId`; system `owner`, `publicToken`, `lostSince`, `lastSeenLocation`, `lastSeenAt`, `archivedAt`. There is no weight field.
- **QrScan**: references the pet (not the token), nullable `latitude` and `longitude`, `createdAt` is the scan date.

## Flows

1. Sign-up: `signup` followed by an automatic `signin` (`src/lib/auth.ts`).
2. Pet: creation is one multipart request; editing saves the data, then uploads the new photo, and saving again retries it if it fails (`src/components/pets/PetFormPage.tsx`).
3. QR code: generated in the browser from the `publicToken` (`src/components/pets/PetDetailsPage.tsx`).
4. Scan: the public page asks for location and registers the scan, with or without it (`src/components/pets/PublicPetPage.tsx`).

## Decisions

- Flat `/pets` routes with the owner taken from the JWT: avoids IDOR.
- Creation sends data and photo together, so a rejected photo leaves no pet behind; replacing a photo keeps its own route.
- `lostSince` and `archivedAt` as the single source of truth: no status to get out of sync.
- Scan separate from the `GET`: location permission comes later and link previews do not create false scans.
- Public responses built field by field, so a new field does not leak.
- Lost pets list shows photo and name: that is what allows recognising the pet.
- Sign-up without a token: Lukas's decision. Sex and color required: also his.
- Web Push left v1 to keep it lean.

## Known gaps (code vs. decisions, 2026-12-27)

- `src/components/auth/AuthPage.tsx` still has an optional owner photo field, which is never sent.
- Copy in `src/i18n.tsx` (hero, step 3, benefits, preview) promises scan alerts.
- Sign-in is by email only; the design called for email or username.
- `ProtectedRoute` in `src/App.tsx` checks only the access token: once expired, it redirects to `/entrar` even with a valid refresh token (seen in the code, not tested).
- The dashboard does not show lost pets (no badge and no banner).
- The lost pets list does not show the reward the API returns.
- The public page does not show age or size (the API does not return them).
- After registering a pet, the frontend goes back to the list instead of showing the QR code.
- `PATCH /users/my-data` with a duplicate email never reaches the 409 handling (missing `await`).
- Backend TODOs: normalize ZIP code, email and username; validate latitude and longitude ranges; compress the photo.
- `README.md` and `src/types/api.ts` are outdated. Follow `src/lib/`.
