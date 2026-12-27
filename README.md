# fyndmypet frontend

Frontend of fyndmypet, built with React, TypeScript, Vite and Tailwind CSS.

## Development

```sh
npm install
cp .env.example .env
npm run dev
```

Set `VITE_API_BASE_URL` in `.env` to point to the backend. The HTTP client is in
`src/lib/api.ts` and the pet calls are in `src/lib/pets.ts`.

## Features

- Sign-up, sign-in and password recovery.
- Pet registration with photo, editing and archiving.
- One QR code per pet, which can be revoked and generated again.
- Public QR code page, with WhatsApp contact and optional location.
- Mark and unmark a pet as lost, and a public list of lost pets.
- QR code scan history, with a map.

The adoption page is only a notice for now, with no functionality.

## Languages

The interface is available in Portuguese and English. The initial language follows
the browser: Portuguese when it is set to Portuguese, and English otherwise. Use
the selector in the header to change the language during the session. Add new
messages to the catalogs in `src/i18n.tsx` and read them with `useI18n`; keep
accessibility attributes and labels in English.

## Build

```sh
npm run build
```
