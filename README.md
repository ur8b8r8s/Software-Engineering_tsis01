# Between Code and Creativity

A multilingual academic, professional and creative portfolio developed as an individual Software Engineering project at Kazakh-British Technical University (KBTU).

## Live Website

**https://kafkascodeandcreativity.wuaze.com**

- Hosting: InfinityFree
- Deployment date: December 6, 2026
- Release version: v1.0.0 (planned)
- Hosting cost: $0

## Project Overview

Between Code and Creativity combines academic experience, software development projects, achievements, digital illustration, literature and professional aspirations in a single online portfolio.

The website uses seven interconnected static HTML pages and supports Kazakh, Russian and English.

## Features

- Seven interconnected pages with consistent navigation.
- Complete multilingual interface.
- Light and dark themes.
- Persistent language and theme preferences.
- Responsive desktop and mobile layouts.
- Interactive education timeline.
- Categorized technical and creative skills.
- Project filtering and expandable descriptions.
- Academic achievements and milestones.
- Original digital artwork gallery with lightbox functionality.
- Literature section featuring selected authors and books.
- Interactive personal manifesto and professional roadmap.
- Professional Outlook email contact option.
- Semantic HTML and accessibility-oriented interface design.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic page structure |
| CSS3 | Responsive layouts, themes and animations |
| JavaScript | Interactive functionality and localization |
| Vite | Development server and production build |
| Git and GitHub | Version control |
| InfinityFree | Public website hosting |

No frontend framework, backend, database or additional runtime packages are required.

## Getting Started

### Prerequisites

- Node.js compatible with the installed Vite version.
- npm.
- A modern web browser.

### Installation

```bash
npm ci
```

### Development Server

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

Include dynamically loaded media in the production directory:

```bash
cp -r assets/art dist/assets/
cp -r assets/literature dist/assets/
```

### Production Preview

```bash
npm run preview
```

## Project Structure

```text
/
├── index.html
├── education.html
├── skills.html
├── projects.html
├── achievements.html
├── creative.html
├── plans.html
├── styles.css
├── translations.js
├── app.js
├── creative-gallery.js
├── plans.js
├── plans.css
├── vite.config.js
├── package.json
├── package-lock.json
├── assets/
│   ├── art/
│   ├── literature/
│   ├── profile/
│   ├── projects/
│   └── favicon.svg
├── README.md
├── AGENTS.md
└── THIRD_PARTY_LICENSES.md
```

## Website Pages

| Page | Description |
|---|---|
| Home | Personal introduction, current project and professional contact |
| Education | Academic background and educational timeline |
| Skills | Technical, creative and language competencies |
| Projects | Academic, software development and creative projects |
| Achievements | Academic awards and personal milestones |
| Creative World | Original illustrations, literature and creative interests |
| Plans | Personal philosophy and professional development roadmap |

## Localization

The website supports three languages:

- Kazakh (KK) — default language.
- Russian (RU).
- English (EN).

Translations are centralized in translations.js. Language preferences are stored locally and maintained across page navigation.

## Testing and Quality Assurance

The project was evaluated through manual functional testing, source code inspection, production build verification and a Lighthouse mobile audit.

### Lighthouse Results

| Category | Score |
|---|---:|
| Performance | 94/100 |
| Accessibility | 95/100 |
| Best Practices | 78/100 |
| SEO | 91/100 |

These results were obtained from the local production preview during development.

The production build contains all seven HTML pages and has been successfully deployed to InfinityFree. Detailed test results and independent user feedback are documented in the project report.

## Deployment

1. Generate the production build.
2. Include dynamically loaded artwork and literature assets.
3. Verify the production version locally.
4. Create a ZIP archive containing the contents of dist/.
5. Upload and extract the archive into the InfinityFree htdocs directory.
6. Verify public HTTPS access, navigation, media and interactive functionality.

## Privacy and Security

The website does not include authentication, a database, a contact form, advertising trackers or analytics.

Local storage is used for language and theme preferences. Professional communication is handled through an external email application.

Google Fonts are external resources, with system fonts available as fallback. External repository and literature links lead to independent websites.

## Content Ownership and AI Usage

Original digital illustrations presented in the artwork gallery were created by the portfolio author.

AI-generated project covers are conceptual illustrations rather than authentic application screenshots.

Bolt.new, ChatGPT and Claude were used to support implementation, debugging, interface refinement and documentation. AI-generated outputs were reviewed and adapted during development.

Third-party resources are documented in THIRD_PARTY_LICENSES.md.

## Known Limitations

- Static architecture without backend functionality.
- Content updates require source code modifications.
- Contact functionality depends on an external email application.
- Free hosting is subject to provider resource limitations.
- Some project visuals are conceptual illustrations.
- Dynamically loaded media requires an additional production preparation step.
- Further accessibility and browser compatibility improvements remain possible.

## Architecture and Design Documentation

Project architecture diagrams and interface wireframes are available in the [docs/diagrams](docs/diagrams/) directory.

The documentation includes:

- Website sitemap.
- Desktop and mobile wireframes.
- Language switching sequence diagram.
- System component diagram.

Editable Mermaid source files are provided to support maintainability and future architectural changes.

## Future Improvements

- Automate production asset inclusion.
- Improve accessibility and performance.
- Add authentic screenshots of completed software projects.
- Expand the academic and creative portfolio.
- Improve deployment automation.

## Author

KBTU Information Systems student.

Developed as an individual Software Engineering academic project.

© 2026 Between Code and Creativity.
