# AGENTS.md — Collaboration Guide

## Project scope

Static, single-page, multilingual personal portfolio for an academic Software
Engineering project. Plain HTML/CSS/JavaScript only. No frameworks, no
backend, no database, no third-party services beyond the Google Fonts CDN.
Vite is present strictly as **development tooling** (dev server + production
bundler); it is not an application framework and nothing from it ships to the
browser at runtime beyond the site's own static files.

## Architecture

- `index.html` — all markup and section structure; translatable nodes are
  marked with `data-i18n` / `data-i18n-attr`.
- `styles.css` — all presentation; themes are driven by the `data-theme`
  attribute on `<html>` with CSS custom properties. Mobile-first responsive
  rules; tablet breakpoint at 640px, desktop at 960px.
- `translations.js` — one dictionary object per language (`kk`, `ru`, `en`)
  plus `SUPPORTED_LANGS` and `DEFAULT_LANG` (`kk`). Values are plain text.
- `app.js` — behavior: safe storage helpers, language and theme switching,
  mobile navigation, IntersectionObserver reveal, contact form validation and
  mailto draft preparation. Single `init()` entry point; no module-level
  mutable globals besides the small `state` object.

## Coding conventions

- Semantic HTML; every interactive element is keyboard accessible.
- All new user-visible strings must be added to **all three** languages in
  `translations.js` and referenced via `data-i18n` keys.
- DOM writes for text use `textContent`; `innerHTML` is forbidden for
  untrusted or dynamic content.
- Event listeners are attached once inside `init()` or section initializers.
- ES-module JavaScript in the browser (`app.js` imports `translations.js`);
  consistent 2-space indentation.
- CSS: custom properties for all colors; spacing on the 8px scale.

## Functional requirements (preserve these IDs)

- FR-01 Personal introduction displayed on the home/hero section.
- FR-02 Educational background (two entries, Information Systems focus).
- FR-03 Skills, selected coursework.
- FR-04 Four projects: WARD 0, Smart Campus Room Checker, Student Performance
  Prediction (clearly marked team project), Digital Illustration Portfolio.
- FR-05 Verified achievements/extracurriculars only — neutral empty state
  until the owner supplies approved content.
- FR-06 Creative interests with gallery placeholder for original artwork.
- FR-07 Future plans section.
- FR-08 Complete kk/ru/en localization including labels, errors, a11y labels,
  meta title/description; `lang` attribute updated dynamically.
- FR-09 Light (default) and dark themes with accessible toggle.
- FR-10 Valid language and theme preferences persisted when storage is
  available; invalid values and unavailable storage handled gracefully.
- FR-11 Contact form validation (required fields, email format, message
  length 20–2000), accessible localized errors, values preserved across
  language/theme switches, input never stored, no "message sent" claims,
  mailto draft only when a recipient is configured.
- FR-12 Accessible navigation: sticky header, anchor links, mobile menu,
  skip-to-content link, visible focus indicators.

## Non-functional requirements

- NFR-01 No horizontal overflow from 320px to 1920px.
- NFR-02 Clear navigation and readable content.
- NFR-03 WCAG 2.2 AA principles: semantics, keyboard support, contrast,
  `prefers-reduced-motion` respected, descriptive alt text/labels.
- NFR-04 Minimal personal data; no private photos, identifiers, or private
  social links.
- NFR-05 HTTPS-ready; input validated; no secrets in the repo.
- NFR-06 Minimal dependencies; target mobile Lighthouse ≥ 90 (unverified).
- NFR-07 Structure, styling, translations and behavior separated; reusable
  functions; meaningful names.
- NFR-08 Modern Chrome, Firefox and mobile browsers.
- NFR-09 Invalid preferences, unavailable storage and missing optional
  resources degrade gracefully.

## Instructions to preserve existing behavior

- Do not remove requirement IDs, translation keys, or element IDs referenced
  by `app.js` (`themeToggle`, `navToggle`, `mainNav`, `contactForm`,
  `cf-name`, `cf-email`, `cf-message`, `privacyLink`, `backToTop`).
- Keep `translations.js` values plain text; never put HTML in them.
- Keep the default language `kk` and default theme `light`.
- Keep localStorage limited to language and theme keys.
- Do not add libraries, trackers, analytics, or backend calls.

## Testing and verification expectations

Before delivering changes, verify manually:

- Both themes render with sufficient contrast; toggle persists after reload.
- All three languages render completely; switching never reloads the page,
  never clears form input, and never resets the theme.
- Navigation anchors scroll to the correct sections; mobile menu opens,
  closes, and closes on Escape and on link activation.
- Form validation messages appear in the current language and are announced
  via `role="alert"`.
- Page works with JavaScript disabled for content reading (translations
  default to Kazakh in markup).
- No horizontal overflow at 320px, 768px, and 1440px widths.

Do not fabricate test results, Lighthouse scores, or deployment status.

## Privacy restrictions

- Never publish real email addresses, phone numbers, private social media, or
  personal photographs.
- Never persist contact form input anywhere.
- Never claim a message was sent successfully.
- The contact recipient in `app.js` (`CONTACT_RECIPIENT`) may only be set to
  an address explicitly approved by the site owner.

## Development commands (Vite is tooling, not a framework)

- `npm run dev` — start the Vite development server (`vite --host 0.0.0.0`).
- `npm run build` — production build into `dist/`.
- `npm run preview` — serve the production build.

Do not add React, Angular, Vue, TypeScript, or any other framework or
runtime dependency. Keep Vite as the single dev-only dependency.

## Content rules

- Do not invent institution names, dates, qualifications, grades, awards,
  certificates, project metrics, completion dates, GitHub links, or external
  demos.
- Treat all personal and project content as draft until the owner verifies it;
  keep draft markers in place.
- Do not add unnecessary dependencies or build steps.
