# Gaming Portfolio Template — Frostline Edition

A self-contained, zero-dependency game developer portfolio built around a cinematic playable title screen (**Frostline**), live automatic gameplay demo with pause, equal keyboard and touch controls, interactive technical breakdowns, credits table, and a printable HTML CV.

## Opening Directly From Disk

No build step, server, or network connection is required. Extract the folder and double-click `index.html` in any modern browser.

## File Structure

- `index.html` — Main portfolio page with playable opening stage, project selector, interactive engineering labs, tooling diagrams, ludography, and contact section.
- `cv.html` — Standalone, print-ready HTML CV populated automatically from `js/content.js`.
- `js/content.js` — Single structured data file holding your name, role, bio, projects, contributions, iteration logs, credits, contact details, and CV entries. Edit directly in any text editor.
- `js/game.js` — Playable Canvas 2D engine for *Frostline* (fixed 60 Hz physics, coyote time, jump buffer, thermal updrafts, verlet scarf, live AI autopilot, and opt-in Web Audio).
- `js/app.js` — Connects `content.js` and `game.js`, manages accessible project tabs, live engine telemetry, and the three interactive technical breakdown visualizers.
- `css/style.css` — Midnight navy, pale ice, and amber stylesheet with responsive layouts and `prefers-reduced-motion` support.
- `assets/fonts/` — Self-hosted WOFF2 fonts (`Barlow Condensed`, `Barlow`, `JetBrains Mono`), `fonts.css`, and full `OFL.txt` license.

## Customizing

1. Open `js/content.js` in any text editor.
2. Replace `profile` (`name`, `role`, `email`, `location`, `bio`, `sampleNotice`) with your own details.
3. Update `projects`, `tools`, `credits`, and `cv` entries. Both `index.html` and `cv.html` update automatically on reload.
4. Optionally tune default *Frostline* movement parameters inside `heroGame.presets`.

## Controls

- **Move:** `A` / `D` or `←` / `→` (or left touch pad)
- **Jump:** `W`, `↑`, or `Space` (hold for higher jump)
- **Thermal Dash:** `Shift`, `K`, or `X` (or `DASH` touch button)
- **Pause / Resume:** `P`
- **Respawn at Checkpoint:** `R`
- **Return to Title Screen:** `Esc`

## Sample Disclosure & Licenses

All profile details (`Soren Voss`), concept studies, sample CV entries, and `example.com` contact addresses included by default are fictional illustrative samples for ThePortfolio.cv. *Frostline* and the interactive systems visualizers run live in the browser.

Self-hosted typefaces (`Barlow Condensed`, `Barlow`, and `JetBrains Mono`) are licensed under the SIL Open Font License 1.1. See `assets/fonts/OFL.txt`.
