# AGENTS.md — Collaboration Guide

## Scope and architecture

Seven-page static academic portfolio (Home, Education, Skills, Projects, Achievements, Creative, Plans). HTML5, CSS3, vanilla JavaScript. Vite is development-only tooling. No backend, database, frontend framework or runtime dependencies.

- HTML pages: semantic markup, shared navigation and footer, unique active page.
- styles.css: responsive layout, light and dark themes, reduced motion.
- translations.js: plain-text kk/ru/en dictionaries; default kk.
- app.js: translations, theme, local preferences, mobile menu, expanders, gallery lightbox and privacy dialog.
- assets/: approved local media only.

## Commands

- npm ci: install locked dependencies.
- npm run dev: development server.
- npm run build: production output in dist/.
- npm run preview: preview production output.

## Conventions and safeguards

Use semantic HTML, keyboard-operable controls, visible focus and meaningful labels. Keep language keys consistent across all three dictionaries; use textContent for dynamic text, not HTML injection. Keep localStorage limited to portfolio:lang and portfolio:theme. Preserve all seven Vite inputs. Do not invent achievements, metrics, roles or project links. Do not publish private contacts, school identifiers, secrets or private social accounts. Maintain explicit disclosures for decorative visuals rather than presenting them as original work. No trackers or unnecessary packages. Review changes before manual commit; do not publish or push automatically. Do not fabricate test results.

## Acceptance criteria

- **AC-01 — FR-01, FR-02, FR-03**: Given that the website is open, When I navigate to the education and skills sections, Then I can view the introduction, university, major, previous education, skills and selected coursework.
- **AC-02 — FR-04, FR-05**: Given that the website is open, When I navigate to projects and achievements, Then I can view accurate project descriptions, achievements and extracurricular activities.
- **AC-03 — FR-06, FR-07**: Given that the website is open, When I navigate to the creative and future plans sections, Then I can view approved creative content, interests and career plans.
- **AC-04 — FR-08**: Given that no language preference has been saved, When I open the website, Then Kazakh is displayed by default.
- **AC-05 — FR-08**: Given that the website is open, When I select Kazakh, Russian or English, Then all essential content, controls, metadata and the HTML language attribute update correctly while the current page and theme are preserved.
- **AC-06 — FR-09**: Given that the website is open, When I activate the theme toggle, Then the website changes its visual theme without losing content or interaction state.
- **AC-07 — FR-10, NFR-09**: Given that a valid language and theme preference has been selected, When I reload the website or navigate to another page, Then the selected preferences are restored when storage is available, or safe defaults are applied when storage fails.
- **AC-08 — FR-11**: Given that I am on any main page, When I reach the footer using the keyboard or a pointer, Then I can identify the academic contact information and read the localized privacy statement without entering personal information.
- **AC-09 — FR-11**: A mailto link is enabled only if a safe, approved professional recipient is configured. Otherwise an explicit privacy notice is displayed; no message is claimed sent.
- **AC-10 — NFR-01, NFR-02**: Given a supported mobile viewport, When I navigate through the website, Then all essential content and controls remain readable and usable without unintended horizontal scrolling.
- **AC-11 — FR-12, NFR-03**: Given that I am using keyboard navigation, When I move through interactive elements, Then all essential controls are reachable, focus indicators are visible, the skip link works and navigation opens the correct page with an active-page indicator.
- **AC-12 — NFR-03**: Given either visual theme, When accessibility checks are performed, Then normal text meets the defined contrast requirement and meaningful images have appropriate alternative text.
- **AC-13 — NFR-04, NFR-05**: Given that the website is publicly deployed, When its source and network behavior are reviewed, Then HTTPS is available and no sensitive information, exposed credentials or unnecessary trackers are identified.
- **AC-14 — NFR-06, NFR-08**: Given the deployed website, When performance and browser compatibility checks are performed, Then the website meets the documented performance target and essential features function in the selected browsers.
- **AC-15 — NFR-07**: Given access to the source repository, When the implementation is inspected, Then structure, styling, translation data and application behavior are separated into appropriate files.
- **AC-16 — NFR-09**: Given that localStorage is blocked or contains invalid values, When the website loads, Then the website remains functional and uses Kazakh and light mode as safe defaults.

## Verification
Run production build; verify all pages, language metadata, navigation, both themes, keyboard controls, 320/768/1440px layouts, privacy and lightbox close behavior. Record actual results and unresolved limitations.
