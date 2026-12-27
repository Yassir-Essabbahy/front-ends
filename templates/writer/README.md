# Writer & Copywriter Portfolio (`templates/writer`)

A standalone, zero-dependency editorial portfolio designed as a literary weekend section — oxblood ink on warm newsprint, high-contrast serif masthead, 62–68 character reading columns, full-length reading samples in a distraction-free reading view, two editorial case studies, a working before/after copy editor with live diagnostics, and a printable HTML CV.

> **Illustrative Sample Disclosure:** The featured persona (**Ruth Halvorsen**), listed publications, commercial clients, writing samples, and contact address (`ruth@halvorsen-desk.example.com`) are fictional examples included for demonstration and easy replacement.

---

## Quick Start (No Build Step Required)

1. Open `index.html` directly from disk in any modern browser (Chrome, Edge, Firefox, or Safari), or serve the folder over any static HTTP server.
2. Open `cv.html` to review or print (`Ctrl+P` / `Cmd+P`) the companion curriculum vitae.
3. No Node.js, bundler, CDN, or external network request is required at runtime. All typography and scripts load from local relative paths.

---

## Personalizing Your Portfolio

All portfolio and CV text lives in a single plain-JavaScript data file:

- **`content.js`** — Edit `window.WRITER_PORTFOLIO_CONTENT` in any text editor to replace:
  - `profile`: Your name, role, location, availability, credit policy, real email address, and disclosure notices (updates masthead, colophon, reader dialog, contact block, footer, and `cv.html`).
  - `samples`: Full-length essays, commercial samples, UX voice guides, or email sequences (each opens inside the focused reading view; word counts and 200 words/minute reading times are computed automatically from each piece's body text).
  - `copyDesk`: Your own before/after copy rewrites with numbered editorial rationales.
  - `caseStudies`: Deep project breakdowns with brief, personal responsibility, structural decisions, and real before/after excerpts.
  - `clips`: Filterable publication and client archive table.
  - `specialties` & `process`: Your services and working method.
  - `about`: Author introduction, copyable Short/Long Press Bio, and colophon.
  - `cv`: Experience, selected publications, education, and capabilities rendered automatically on `cv.html`.

---

## File Map

```text
templates/writer/
├── index.html          # Main literary weekend portfolio & focused reading dialog
├── cv.html             # Printable HTML curriculum vitae
├── content.js          # Single editable source of truth for portfolio + CV copy
├── app.js              # Vanilla JS for reading view, copy desk, filters & brief composer
├── cv.js               # Hydrates cv.html from content.js + print trigger
├── styles.css          # Editorial design system, responsive breakpoints & reduced motion
├── cv.css              # Screen and @media print layout for cv.html
├── fonts.css           # Local @font-face declarations
├── README.md           # This guide
└── assets/
    ├── favicon.svg     # Oxblood monogram icon
    └── fonts/
        ├── OFL.txt     # SIL Open Font License 1.1 for all bundled typefaces
        └── *.woff2     # Self-hosted Bodoni Moda, Spectral & Libre Franklin subsets
```

---

## Fonts & Licenses

All fonts are self-hosted in `assets/fonts/` under the **SIL Open Font License, Version 1.1** (see `assets/fonts/OFL.txt`):

- **Bodoni Moda** — High-contrast editorial display serif (masthead and headlines)
- **Spectral** — Long-form literary reading serif (62–68ch prose columns)
- **Libre Franklin** — Broadsheet utility sans-serif (navigation, index tables, and controls)
