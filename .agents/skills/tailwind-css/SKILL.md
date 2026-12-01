---
name: tailwind-css
description: Create, revise, or troubleshoot Tailwind CSS styling, responsive layouts, and design tokens in projects that use Tailwind.
---

# Tailwind CSS

Use this skill when a task explicitly calls for Tailwind or the project already uses it.

- First inspect `package.json`, CSS entry points, and Tailwind configuration to identify whether Tailwind is installed and which major version and setup the project uses.
- Follow the project's existing version and configuration. Tailwind is not currently a dependency in this repository; do not assume utility classes are active or add Tailwind as an unrelated change.
- Compose utilities around the component's structure and states. Use responsive and state variants where they keep behavior clear; avoid long, duplicated class strings when a small component abstraction or existing project pattern is clearer.
- Reuse configured theme tokens and existing design values. Do not introduce arbitrary values when a suitable token exists.
- Keep semantic HTML, keyboard usability, visible focus, accessible names, and sufficient contrast while styling. Do not use color alone to convey meaning.
- Check responsive behavior at narrow and wide sizes, including content that can wrap or overflow. Consolidate repeated patterns only when doing so improves maintainability.
- After edits, inspect the resulting markup and relevant styles for conflicting utilities and unintended overrides. Run an available build when appropriate and report what was checked.
