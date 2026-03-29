# GymBuddy UI

This project ships a single-page Vite app with a guided onboarding flow and a dashboard tuned for uploading body stats, capturing goals, and previewing AI-powered recommendations.

## Latest changes

- Dashboard metrics/cards now load from `/gb/analyse/metrics`, keeping insights/recos/resources split into separate async calls so each section renders as soon as its API response arrives.
- Diet-plan handling supports the newer `recommendations.dietPlan` shape (per-meal cards) while still parsing legacy strings when needed.
- OpenAPI docs (`openapi.yaml`) and TypeScript types describe the new `/gb/analyse/{insights,recommendations,resources,metrics}` responses in full instead of a single monolithic `analysis` payload.

## Screens overview

1. **Welcome screen** – the entry point. Users enter their name before the app advances to preferences.
2. **Preferences screen** – choose activity level and dietary focus (no redundant icons or unnecessary options). Saving preferences shows a brief “Welcome Back” confirmation before landing on the dashboard.
3. **Welcome back highlight** – celebrates the saved preferences and automatically transitions into the home/upload experience.
4. **Home dashboard** – hosts upload/manual entry cards, a stylish manual entry slider group (weight/height/body fat), a “Set Physique Goals” section with weight/body-fat sliders plus a target timeline slider, the overlay prompt card, and an “Analysis & AI” CTA button that navigates to the insights view.
5. **Analysis screen** – areas for graphs, AI diet/training cues, and CTA to return to uploads.

## Running locally

1. Install dependencies: `npm install`
2. Start the dev server: `npm run dev`

Vite runs on port 3000 by default and hot reload is enabled while the process is running.

## Environment variables

| Variable | Purpose | Default (when unset) |
| --- | --- | --- |
| `VITE_RENDER_BACKEND_URL` | Full URL for the Render-hosted backend that the UI calls for user creation, preferences, and analysis endpoints. | `http://localhost:8083` |

Use `.env.local` (ignored by git) or `.env.development` to override `VITE_RENDER_BACKEND_URL` for local testing. On Vercel, define the same variable from the project **Settings → Environment Variables**, providing the Render service URL that matches each scope (Preview, Production). The app trims trailing slashes and falls back to the hard-coded localhost address when the variable is missing, so pushes that do not set the variable yet will still run locally but should not be promoted to production without the correct Render URL configured.
