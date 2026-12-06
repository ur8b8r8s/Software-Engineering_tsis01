# Between Code and Creativity

A multilingual academic and creative portfolio using seven static HTML pages.

## Run locally

```bash
npm ci
npm run dev
npm run build
npm run preview
```

Vite is development tooling only. No frontend framework, backend, database or runtime packages.

## Structure

- index.html, education.html, skills.html, projects.html, achievements.html, creative.html, plans.html — semantic pages.
- styles.css — shared responsive styling and themes.
- translations.js — Kazakh, Russian and English text and metadata.
- app.js — language/theme, navigation, expanders, lightbox and privacy behavior.
- vite.config.js — seven production entry points.
- assets/ — local media; current abstract artwork is decorative, not original portfolio artwork.
- AGENTS.md — development instructions and acceptance criteria.
- THIRD_PARTY_LICENSES.md — external font documentation.

## Privacy

No contact form, advertising trackers or analytics. Language and theme preferences alone are stored locally. Personal contact details are not published in the public version. Google Fonts are external resources and system fonts serve as fallback. External book and repository links lead to independent websites.

## Deployment

Run npm run build and upload the contents of dist/ to the HTTPS hosting web root. Check all seven pages, languages and interactions after deployment. Deployment status and browser test results must be recorded separately.

## Limitations

Original artwork and project screenshots have not been supplied. Abstract visuals are identified as illustrations. Repository links must be manually checked before release. Browser, accessibility, performance and deployed checks remain pending.
