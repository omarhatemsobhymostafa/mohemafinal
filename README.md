# Femora

Femora is an Arabic pregnancy companion built with Next.js. The frontend keeps
its existing pages and visual design, and uses the Femora backend for account
registration, login, pregnancy tracking, and weekly content.

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and set the values you need:
   - `NEXT_PUBLIC_API_URL` selects the backend origin (defaults to the hosted
     Femora backend).
   - `NEXT_PUBLIC_GOOGLE_CLIENT_ID` enables Google sign-in.
   - `GEMINI_API_KEY` enables AI advice. Keep this server-side; do not rename it
     with a `NEXT_PUBLIC_` prefix.
   - `NEXT_PUBLIC_ANDROID_APK_URL` sets the downloadable Android APK URL.
3. Start the frontend with `npm run dev`.

The backend must be running and configured with its MongoDB connection and JWT
environment variables, including `GOOGLE_CLIENT_ID` (the same OAuth client ID
used by the frontend) for Google sign-in. New accounts are created through the
backend; admin access is determined by the account's `role` in the database.

## Main frontend structure

- `app/components/auth/` contains authentication state and login/signup UI.
- `app/components/admin/` contains the pregnancy-week editor.
- `app/components/dashboard/` contains the dashboard cards and pregnancy
  calculation helpers.
- `app/components/home/` contains the Android download card.
- `app/components/journey/` contains the week selector, navigation links, and
  week grouping helpers.
- `app/components/layout/` contains the shared header and mobile navigation.
- `app/components/ui/` contains shared loading, error, and reveal components.
- `app/lib/api/` separates request transport, configuration, errors, types, and
  auth, pregnancy, week, and child-growth endpoint functions.
- `app/dashboard/` and `app/panel/` contain pregnancy tracking and admin pages;
  admins can edit pregnancy weeks.
- `app/journey/` displays weekly pregnancy content from the backend, while
  `app/child-journey/` displays growth stages from the backend.

The Express API is in `../femora-backend/`, with endpoint mappings in
`routes/`, request handlers in `controllers/`, and MongoDB schemas in `models/`.
