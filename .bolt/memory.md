# Project memory

## Product intent & audience

- Personal academic & creative portfolio website for a student; audience includes recruiters, educators, and general visitors.
- Sections: Home/Hero, Education, Skills & Coursework, Projects, Achievements & Activities, Creative World, Future Plans, Contact & Privacy, Footer.
- Projects: WARD 0, Smart Campus Room Checker, Student Performance Prediction (team project — must be identified as team), Digital Illustration Portfolio (Krita).
- Multilingual: Kazakh (default), Russian, English — full localization of all content, form messages, and privacy statement (~106–110 translation keys).
- All personal content is draft until explicitly verified by the website owner; neutral empty states required where content isn't approved (e.g., achievements).

## Brand personality & voice

- "Warm Editorial" tone: creative, refined, student-portfolio aesthetic.
- Light theme described as "warm paper"; dark theme as "creative studio".
- Future Plans section presented as an elegant editorial quote.

## Visual design & UX direction

- Asymmetric editorial grid on desktop (hero text left, artwork right); two-column on tablet; stacked single-column on mobile (320–1920px, no horizontal overflow).
- Project cards use original abstract CSS/SVG visuals, designed to be swapped for real screenshots later.
- Sticky header, skip-to-content link, sun/moon theme toggle (light default), ҚАЗ | РУС | ENG switcher, compact mobile navigation.
- Reveal animations respect `prefers-reduced-motion`; keyboard-accessible with visible focus indicators.
- Abstract warm compositions also serve as temporary art in the Creative World responsive gallery.

## Decisions, constraints & rationale

- Site architecture is pure static HTML/CSS/vanilla JS (`index.html`, `styles.css`, `app.js`, `translations.js`, `assets/favicon.svg`); no frameworks (React/Angular/Vue/TypeScript forbidden), no backend, no database, no authentication.
- P-02: preview startup fixed by replacing the Python `http.server` start script (failed in environment due to no socket module; also no `dev` script for Bolt Preview) with a minimal Vite dev server. Vite is the only dependency, dev-only, treated as tooling — not an application framework.
- Vite required small structural changes: `index.html` loads one module script; `app.js` imports `translations.js`.
- Scripts: `dev: vite --host 0.0.0.0`, `build: vite build`, `preview: vite preview --host 0.0.0.0`. Production output in `dist/` (minified HTML/CSS, merged JS bundle, favicon).
- Other files: `README.md`, `AGENTS.md`, `THIRD_PARTY_LICENSES.md` — docs updated to explain Vite commands and clarify Vite is tooling, not a framework.
- Language switching is instant (no reload, form values preserved); valid language/theme preferences persisted locally with graceful fallback when storage is unavailable or invalid.
- Form: client-side validation (name, email format, message 20–2000 chars) with localized, screen-reader-announced errors; input never stored in localStorage; never claims a message was sent; mailto draft only after an approved recipient email is configured — until then, states email contact is unavailable.
- Privacy stance: no trackers/analytics/third-party services; no private socials, emails, photos, or identifiers; localized privacy statement; footer has wordmark, copyright, privacy link, Back-to-Top.
- Safe coding: `textContent` for updates, no HTML injection, relative asset paths, reusable functions, no duplicate listeners/globals.
- Docs forbid fabricated license info, Lighthouse scores, test results, links, metrics, or completion dates.
- Deployment target: InfinityFree free static hosting over HTTPS — upload contents of `dist/` to web root after `npm run build`; no server config needed.
- Baseline v1 is the starting point for Agile iteration.

## Open questions & assumptions

- Approved recipient email address not yet provided (blocks mailto draft functionality).
- Institution names/dates, project descriptions, and achievements require owner verification; achievements currently in neutral empty state.
- Bolt Preview rendering not yet visually confirmed by the user — dev server started but user should reload preview panel; report if issue persists.
- Lighthouse/performance and accessibility targets (WCAG 2.2 AA, ≥90 mobile score) unmeasured.
- Deployment to InfinityFree planned but not yet performed.