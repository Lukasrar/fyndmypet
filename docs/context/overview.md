# Overview

## Purpose

Help find lost pets, as a free project for NGOs, shelters and people who help. It is not a startup pitch. It is also Lukas's backend learning project: learning matters as much as the product.

The name is fyndmypet. "Beleza" was the working name, now dropped; a rename to cover adoption was considered and rejected. The repositories and the backend package use the spelling `findmypet`.

## Users

- **Owner** ("tutor" in Portuguese and in the UI code): registers pets, prints the QR code, marks a pet as lost, sees the scans.
- **Finder**: no account; opens the QR page or the lost pets list and messages on WhatsApp.

## Terms

- **Lost**: a pet with `lostSince` set. There is no status enum.
- **Archived**: a pet with `archivedAt` set.
- **publicToken**: the secret in the QR URL (`/p/:code`). Generating a new QR revokes the previous one.
- **Scan**: a reading of the QR code, with optional location.

## v1 scope

Dogs and cats; sign-up, sign-in and password recovery (username + email + ZIP code together); pet with photo and revocable QR code; public QR page; mark and unmark as lost (no record of the "found" episode); public list of lost pets with no filter, newest first; scan history with map. Account deletion was left out.

## Photo moderation (BE-15, done)

- The backend validates the photo inside `POST /pets` and `POST /pets/:id/photo`, before saving anything. A rejection stores nothing and returns 400; if Azure is unavailable it returns 503 and the photo is not approved.
- Azure AI Vision checks for a dog or a cat (dog or cat tags, such as `puppy` or `kitten`, with confidence above 0.5), regardless of the registered species. Azure AI Content Safety then rejects severity above 2.
- Photo only. There is no review queue; text moderation is not implemented.

## In progress (2026-12-27)

- **FE-14, lost pet poster** (to do, frontend only). Only for a pet marked as lost: PNG drawn on canvas, 1080×1350 and 1080×1920, with photo, name, filled-in details, city, last seen place, reward, WhatsApp and the QR code for `/p/:code`; share via Web Share or download; PT/EN caption; photo fetched as a blob with CORS. The first visual was rejected as too poor. PENDING: approval of v2 (full-bleed photo fading into graphite) and of WhatsApp visible by default with an option to hide it.

## Future ideas (not approved)

- Responsible adoption for selected NGOs, behind a flag enforced in the backend.
- Abuse protection: rate limits, Turnstile, duplicate detection, text moderation, edge protection.
- Web Push; email verification and email-based recovery; account deletion; dark mode; filters on the lost pets list.

## Pending

- Current state of the task board (BE, FE, V15, V2).
- Whether the Atlas staging database is still named `findmypet-staging`.
