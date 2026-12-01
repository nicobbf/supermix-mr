# Project guidance

## Stack and structure

- This is a Vue 3 single-page frontend built with Vite and JavaScript (ES modules).
- Keep UI code in Vue single-file components (`.vue`), shared styles in `src/style.css`, and reusable UI in `src/components/`.
- Use Vue Composition API and `<script setup>` for new or updated components, following the existing project style.
- Keep dependencies lean. Check whether Vue or browser APIs already solve a need before adding a package.

## Frontend practices

- Build responsive layouts that work on narrow mobile screens and larger viewports. Prefer flexible sizing and layouts over fixed widths.
- Use semantic HTML elements and a clear heading hierarchy. Use buttons for actions and links for navigation.
- Ensure interactive controls have accessible names, keyboard support, visible focus styles, and sufficient color contrast.
- Associate form labels with inputs, expose validation errors clearly, and avoid relying on color alone to communicate state.
- Make components focused and reusable when that improves clarity; avoid unnecessary abstraction and duplicated state.
- Keep state close to the components that use it. Avoid direct DOM manipulation when Vue state and templates can express the behavior.
- Use scoped component styles for component-specific rules where appropriate; keep global resets, tokens, and shared styles in `src/style.css`.
- Use descriptive names and straightforward JavaScript. Handle loading, empty, and error states when a feature has asynchronous or variable data.
- Optimize images and avoid unnecessary runtime work or large dependencies.

## Project commands

- Start the development server with `npm run dev`.
- Create a production build with `npm run build`.
- Preview the production build with `npm run preview`.
- There is no test or lint script configured in `package.json` currently.

## Change workflow

- Follow nearby conventions and make the smallest coherent change for the requested feature.
- Do not claim a command or check passed unless it was run. When relevant, report checks that were not run.
