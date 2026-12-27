# 3D Artist Exhibition Portfolio Template (`templates/3d`)

An industrial-design exhibition portfolio built for 3D modelers, product visualization specialists, and look-development artists. Opens directly from disk (`index.html`) with zero build tools, zero frameworks, and zero external runtime network requests.

## Illustrative Sample Notice

**Maren Solberg** (`maren.solberg@example.com`) is a fictional persona created as a sample profile for **ThePortfolio.cv**. All three 3D pieces (*Kestrel-04 Acoustic Monolith*, *Vesper-02 Optical Rangefinder*, and *Silo-09 Ceramic Acoustic Vessel*), their material calibration board, and every displayed mesh/render metric are original assets modeled and raytraced in **Blender 4.5.12 LTS (Cycles OPTIX)** specifically for this template.

## What Is Included

- `index.html` — Eight-section exhibition portfolio with static-first hero beauty image priority, interactive 24-angle 4-pass turntable, macro detail plates, PBR material calibration board, dark-alcove rangefinder comparison wipe, stoneware vessel pass viewer, pipeline breakdown, and working offline contact controls.
- `cv.html` — Printable HTML Curriculum Vitae with a dedicated `@media print` stylesheet and one-click Print / Save PDF button.
- `content.js` — Plain JavaScript data file (`window.PORTFOLIO_CONTENT`) containing all editable text, specs, shaders, pipeline stages, and CV entries.
- `style.css` — Exhibition styling on warm architectural stone (`#E8E2D9`) with deep basalt ink (`#171513`) and saturated vermilion accents (`#C22A12`).
- `app.js` — Vanilla JavaScript powering the synchronized 4-pass turntable (drag, slider, arrow keys, play/pause), Vesper-02 split wipe comparator, material swatch inspector, native `<dialog>` plate lightbox, and email draft/copy helpers.
- `fonts/familjen-grotesk/` — Self-hosted variable neutral grotesk (`latin.woff2`, `font.css`, and `OFL.txt` license).
- `assets/` — Optimized WebP renders for Kestrel-04 (hero beauty still, 24×4 turntable frames, macro plates, PBR board), Vesper-02 (beauty, material, clay, wireframe, macro), and Silo-09 (beauty, clay, wireframe).

## How to Personalize Without Build Tools

1. **Edit your details and projects:** Open `content.js` in any text editor and update `persona`, `heroPiece`, `materialsBoard`, `secondaryPieces`, `pipeline`, and `cv`.
2. **Swap your renders:** Replace the `.webp` files in `assets/kestrel/`, `assets/vesper/`, and `assets/silo/` while keeping the same filenames (or update paths inside `content.js` and `index.html`).
   - For a smooth turntable, export 24 frames (`00.webp` through `23.webp`, 15° increments) per render pass (`beauty`, `material`, `clay`, `wire`) from the same locked camera orbit.
   - Keep `hero-beauty.webp` as a sharp static frame so visitors see your best render immediately with zero spinner or WebGL delay.
3. **Preview locally:** Double-click `index.html` in your file explorer (works directly over `file://`) or serve the folder with any static server.

## Credits & Licenses

- **3D Models & Renders:** Original procedural and hard-surface Blender 4.5.12 LTS Cycles renders created for ThePortfolio.cv.
- **Typography:** Familjen Grotesk Variable (`@fontsource-variable/familjen-grotesk`), licensed under the SIL Open Font License 1.1 (full text in `fonts/familjen-grotesk/OFL.txt`).
