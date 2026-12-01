# Supermix Client

Vue 3 single-page app using Vite, Vue Router, and Tailwind CSS.

## Pages

- `/` — landing page (`src/pages/LandingPage.vue`)
- `/login` — API-backed sign-in (`src/pages/LoginPage.vue`)
- `/dashboard` — authenticated dashboard (`src/pages/DashboardPage.vue`)

## Project structure

- `src/pages/` contains route-level views.
- `src/components/` contains shared UI: buttons, cards, and the brand logo.
- `src/router/` defines routes and the dashboard authentication guard.
- `src/services/` contains API request and authentication logic.
- `src/config/api.js` defines the API base URL and endpoint paths.
- `src/style.css` imports Tailwind, defines theme tokens, and holds styles for the detailed landing illustration and dashboard visuals.

## API configuration

Copy `.env.example` to `.env` and set `VITE_API_BASE_URL` to your backend API root. The current example points to `http://127.0.0.1:8000/api`.

## Commands

- `npm install` installs dependencies.
- `npm run dev` starts the development server.
- `npm run build` creates a production build.
- `npm run preview` previews the production build.
