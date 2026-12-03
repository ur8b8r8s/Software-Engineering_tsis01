# Third-Party Licenses

This project ships no bundled third-party code, icons, or assets to the
browser. The only third-party package is **Vite** (development tooling,
installed from npm as a devDependency, never deployed):

| Package | Role | License |
|---|---|---|
| Vite | Dev server and production bundler (development only) | MIT |

Vite's license text is available in its package via
`node_modules/vite/LICENSE` or at https://github.com/vitejs/vite.
It is used only to serve and build the site locally; the deployed website
contains none of Vite's own code (only a small ES-module loader comment-free
transform of the project's own scripts).

## Fonts (loaded at runtime from Google Fonts CDN)

The page links to Google Fonts stylesheet; fonts are delivered by Google's
servers and are not stored in this repository.

| Font | Used for | License |
|---|---|---|
| Newsreader | Serif headings | SIL Open Font License 1.1 |
| Inter | Sans-serif body text | SIL Open Font License 1.1 |
| IBM Plex Mono | Labels and metadata | SIL Open Font License 1.1 |

Source and current license texts: https://fonts.google.com — each family page
carries its license information. The SIL Open Font License 1.1 permits use,
redistribution and embedding with attribution retained in this file.

If the hosting environment must be fully self-contained, remove the Google
Fonts `<link>` from `index.html`; the CSS falls back to system
serif/sans-serif/monospace fonts.

## Everything else

All other content — HTML structure, CSS design system, JavaScript, the
original SVG favicon and decorative SVG compositions — was written for this
project as part of the academic work. No stock photographs, icon packs,
frameworks, or JavaScript libraries are used.
