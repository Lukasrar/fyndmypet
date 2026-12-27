# fyndmypet (frontend)

A free, non-profit app to help find lost pets: the owner registers the pet and prints a QR code; whoever finds the pet scans it, sees the public page and contacts the owner on WhatsApp. This repository is the frontend (React + TypeScript + Vite + Tailwind). The backend (NestJS + MongoDB) is a separate repository, cloned next to this one at `../findmypet-backend`.

## Commands

- `npm run dev`: development server (not verified)
- `npm run build`: type check and build. There is no test or lint script.

## How to work with Lukas

- Lukas writes the backend by hand, to learn. Do not write the code for him: one small step at a time, explain why in plain language before showing code, ask reasoning questions and move on only when he confirms.
- A direct request gets a direct, short answer. When he is tired or confused: one thing at a time, no new code.
- If he deliberately picks the weaker option to practise, name the trade-off and let him.
- The frontend is implemented by an agent, from task cards. A documentation or planning session does not implement frontend work on its own.
- Design: one screen at a time, desktop and mobile, with approval before moving on. Nothing that looks "AI-made" or like a form with a photo.
- In external portals (e.g. Azure): give the exact next click, one screen at a time.
- Talk to him in informal, direct Portuguese.
- Security and privacy: name the conflict and let him decide. Anything postponed becomes an explicit TODO.

## Product rules (never break)

- Only the pet has a photo. The owner has no photo on any screen, model or response.
- Public owner data: name, city and WhatsApp only. Address, ZIP code, email and username never, not even in an image or poster.
- Public contact is WhatsApp only. No call button, no email.
- At most 10 active pets per owner; archived pets do not count.
- Archiving is a soft delete (`archivedAt`). The QR page goes offline and scan history stays.
- A missing resource or another owner's resource, and an invalid or revoked token: generic 404.
- The owner always comes from the JWT, never from the body or URL.
- No Web Push in v1: do not promise notifications in copy, screens or pitches.
- Interface in Portuguese and English. No dark mode in the MVP.
- No social login and no email verification in the MVP. Username cannot change; WhatsApp is required.
- Secrets live only in `.env` and on Render. Mention variable names only.
- A future idea is not scope: do not implement it without Lukas confirming.

## Map

- `src/App.tsx`: routes and route protection
- `src/components/`: screens by area (`auth`, `pets`, `profile`, `landing`, `layout`, `shared`, `ui`)
- `src/lib/`: API calls (`api.ts` handles token and refresh)
- `src/i18n.tsx`: English and Portuguese copy
- `tailwind.config.js`: colors, radii and font

## Read when needed

- [Overview](docs/context/overview.md): before deciding scope, product copy or the next task
- [Architecture](docs/context/architecture.md): before touching an API call, a flow or data
- [Development](docs/context/development.md): before running, deploying or changing visuals
