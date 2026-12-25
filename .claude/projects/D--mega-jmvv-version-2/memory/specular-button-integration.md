---
name: specular-button-integration
description: Integrated SpecularButton (React Bits, TS+Tailwind) as the site-wide CTA button in the navbar
metadata:
  type: project
---

Added `src/components/SpecularButton.tsx` (React Bits SpecularButton, TypeScript + Tailwind, WebGL-powered, no new dependencies) and wired it into `src/components/Navbar.astro` as the site-wide "Start a Project" CTA linking to `/contact` (from `config.json` `navigation_button`), rendered with `client:visible` so it appears on every page via `Base.astro`.

**Why:** The user wants this button to be the button across the whole website; the navbar is included in every page through `Base.astro`.
**How to apply:** The component file is a direct copy of the React Bits source. Navbar renders `<SpecularButton client:visible onClick={...}>` using `config.json` navigation_button label/link. No new npm dependencies needed (react, react-dom, tailwind already present).

**Skipped:** Did not replace the existing house `Button` component (`src/components/ui/button.tsx`) since nothing renders it and the user only asked for this button site-wide. Did not add client-side router navigation; the CTA navigates via `window.location`.
