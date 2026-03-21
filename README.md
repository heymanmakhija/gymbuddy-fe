# GymBuddy UI

This project ships a single-page Vite app with a guided onboarding flow and a dashboard tuned for uploading body stats, capturing goals, and previewing AI-powered recommendations.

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
