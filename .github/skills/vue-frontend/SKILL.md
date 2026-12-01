---
name: vue-frontend
description: Build or improve Vue 3 frontend features in this repository, including components, layouts, forms, and interactions, with attention to accessibility, responsive behavior, and the existing project structure.
---

# Vue frontend work

Use this skill when implementing or revising user-facing Vue UI in this repository.

## Workflow

1. Inspect the relevant components and styles before changing them. Preserve existing behavior and visual conventions unless the request calls for a redesign.
2. Keep the solution aligned with Vue 3, Vite, JavaScript, and the current project structure. Use Composition API and `<script setup>` for new components.
3. Build the requested interaction with semantic HTML and Vue reactivity. Keep state close to its use and extract a component when it clarifies reuse or responsibility.
4. Account for narrow and wide viewports. Provide keyboard focus, accessible names, labels, and understandable state or validation feedback for interactive controls.
5. Reuse existing styles and assets where they fit. Avoid adding a dependency for functionality that Vue or browser APIs already provide.
6. Review the diff for unintended changes. When verification is appropriate, use the project's available commands (`npm run build`; no test or lint scripts are currently configured) and report what was run.

Follow the request's scope and the repository's `AGENTS.md`; this skill adds task-specific frontend workflow guidance.
