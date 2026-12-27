# Design Portfolio Template — Maren Koster (Illustrative Sample)

A standalone, zero-dependency Swiss typographic graphic and UI/UX designer portfolio built for **ThePortfolio.cv**.

## Opening & Editing Without Tools

- Open `index.html` directly from disk in any modern desktop or mobile browser—no web server, package manager, or build step is required.
- Open `cv.html` for the printable HTML Curriculum Vitae (uses `@media print` for clean A4/Letter output).
- Edit `content.js` in any text editor to replace the designer name, bio, `example.com` contact address, case studies, archive index, and CV entries.
- Replace images inside `assets/img/` with your own WebP, PNG, or JPEG artwork and update their filenames and `alt` descriptions in `content.js`.

## Structure

- `index.html` — Main portfolio with bold Swiss wordmark, opening identity application, two navigable deep studies (Graphic Identity & Digital UI), interactive before/after visual decision comparisons, filterable personal project index, live ink/type specimen, and contact footer.
- `cv.html` — Printable real HTML demo CV synchronized with `content.js`.
- `style.css` — Swiss grid layout, paper white / dense black / ultramarine / citrus palette, responsive rules (360 px to 1440 px+), print styles, and `prefers-reduced-motion` support.
- `content.js` — All editable copy, study data, archive rows, and CV content (loaded as a classic script so `file://` works cleanly).
- `app.js` — Interactive iteration switchers, accessible visual decision sliders/toggles, archive filtering & detail sheet with keyboard Escape and focus return, specimen grid inspector, and 1-click email copy.
- `assets/fonts/` — Self-hosted `Archivo`, `Instrument Sans`, and `IBM Plex Mono` WOFF2 files with full SIL Open Font License 1.1 texts (`OFL.txt` and `OFL-instrument-sans.txt`).
- `assets/img/` — Optimized original WebP portfolio plates.

## Sample Disclosure & Licenses

All persona details, concept studies (*Klangbau Basel*, *Meridian Rail Planner*, *Soli Press*, *Nordhavn Ferry*, *Klima Atlas*, *Atelier Brugg*), CV template slots, and `example.com` addresses are **fictional illustrative samples**. No real client engagements, NDAs, or employment history are claimed.

Bundled fonts (`Archivo`, `Instrument Sans`, `IBM Plex Mono`) are licensed under the SIL Open Font License 1.1. See `assets/fonts/OFL.txt` for full copyright notices and license terms.
