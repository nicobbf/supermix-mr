# Copilot instructions

This repository is a Vue 3 single-page frontend using Vite and JavaScript ES modules.

## Frontend conventions

- Use Vue single-file components and Composition API with `<script setup>` for new or changed components.
- Keep reusable UI in `src/components/`, shared styles in `src/style.css`, and follow conventions in nearby files.
- Prefer semantic HTML, a logical heading hierarchy, and buttons for actions and links for navigation.
- Support keyboard interaction, accessible names, visible focus styles, and sufficient color contrast. Use labels for form controls and make validation errors clear.
- Build responsive layouts for mobile and desktop; prefer flexible sizing over fixed widths.
- Keep component state local unless it is genuinely shared. Prefer Vue reactivity over direct DOM manipulation.
- Avoid needless abstractions, dependencies, and duplicated state. Use descriptive names and handle loading, empty, and error states where applicable.
- Keep global styles in `src/style.css`; use scoped styles for component-specific rules when appropriate.

## Commands

- `npm run dev` starts the Vite development server.
- `npm run build` creates a production build.
- `npm run preview` previews the production build.
- No test or lint scripts are currently configured in `package.json`.
