# Between Code and Creativity — Personal Portfolio

## Project overview

A single-page, multilingual personal portfolio website for a university student
interested in software engineering, information systems and digital art.
Built as an academic Software Engineering project.

All personal content (education details, achievements, contact recipient) is
**draft content awaiting owner verification** — nothing has been fabricated.

## Technology stack

- Semantic HTML5 (`index.html`)
- CSS3 with custom properties (`styles.css`), no preprocessor
- Vanilla JavaScript, no frameworks (`app.js`, `translations.js`)
- Vite — **development tooling only** (dev server and production bundler);
  the website itself uses no framework and ships no runtime dependencies
- Google Fonts: Newsreader (serif headings), Inter (body), IBM Plex Mono (labels) —
  loaded from Google's CDN; see `THIRD_PARTY_LICENSES.md`
- No database, no authentication, no backend, no analytics, no tracking

## Repository structure

```
index.html                 Single-page structure, all seven sections
styles.css                 Dual-theme design system and responsive layout
translations.js            Centralized kk / ru / en dictionary
app.js                     Theme, i18n, navigation, reveal, form logic
assets/favicon.svg         Original SVG favicon
README.md                  This file
AGENTS.md                  Scope and engineering rules for collaborators
THIRD_PARTY_LICENSES.md    Third-party asset licensing
```

## Local development

Vite is used as a minimal development server and bundler — it is build
tooling, not an application framework. From the project root:

```
npm install      # once, to install Vite (the only dependency, dev-only)
npm run dev      # development server on http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the production build locally
```

The site's runtime remains plain HTML/CSS/JS with no framework.

## Language and theme management

- **Languages**: Kazakh (`kk`, default), Russian (`ru`), English (`en`).
  All strings live in `translations.js`. Elements carry `data-i18n="key"`
  (text) or `data-i18n-attr="attribute:key"` (attributes such as placeholder
  or aria-label). Switching updates `document.documentElement.lang`, the page
  title and the meta description, without reloading the page. Values are
  applied with `textContent` only — never `innerHTML`.
- **Theme**: light (default) and dark, driven by the `data-theme` attribute on
  `<html>` and CSS custom properties. Both preferences are stored in
  `localStorage` under `portfolio:lang` and `portfolio:theme`. Invalid or
  unavailable storage is handled gracefully and falls back to defaults
  (`kk` language, light theme).
- Contact form input is **never** persisted to storage.

## Deployment (static hosting, e.g. InfinityFree)

1. Run `npm run build`, then upload everything inside the generated `dist/`
   folder (`index.html`, `assets/`) to the hosting account's web root over
   HTTPS. Alternatively, the four source files (`index.html`, `styles.css`,
   `translations.js`, `app.js`) plus `assets/` work as-is on any static
   server, since the runtime has no build-time requirements.
2. No rewrite rules or server configuration are required.
3. Ensure the site is served via HTTPS (free certificates are available on
   InfinityFree through the control panel).

Relative asset paths are used throughout, so the site also works from a
subdirectory.

## Privacy and security decisions

- No trackers, analytics, cookies, or third-party services beyond the Google
  Fonts CDN.
- Only language and theme preferences are stored locally; never contact form
  input.
- The contact form validates input locally and never claims a message was
  sent. It prepares a `mailto:` draft **only** when a recipient is configured
  in `app.js` (`CONTACT_RECIPIENT`). Until then the site clearly states that
  email contact is unavailable. No email addresses are invented and no private
  contact details are published.
- All dynamic text insertion uses `textContent` to avoid DOM injection.
- No passwords, API keys, or credentials exist in the project.

## Known limitations

- Google Fonts requires network access; the page falls back to system serif /
  sans-serif / monospace fonts offline.
- The contact form cannot actually send email — it can only open the
  visitor's mail application with a prepared draft, and only once a recipient
  is configured.
- No server-side validation exists because there is no backend; validation is
  client-side only.
- Lighthouse performance has not been measured yet (NFR-06 target ≥ 90 mobile
  is a goal, not a verified result).

## Content requiring owner verification

- Section 01 Education: institution names, dates, qualification names.
- Section 03 Projects: all four project descriptions and the exact technology
  lists; abstract visuals must be replaced with approved screenshots.
- Section 04 Achievements: currently an intentional neutral empty state — no
  achievements, certificates, or activities are published until the owner
  supplies verified content.
- Section 07 Contact: a professional recipient email address must be provided
  and set in `app.js` before the form prepares drafts.
- Hero introduction and future plans text: confirm final wording.
