# Game Developer Portfolios — Live Research Dossier (8 Inspected Sites)

**Audit date:** 2026-12-27 | **Viewport audited:** 1280×800 desktop (+ 390×844 mobile spot checks) | **Screenshots:** [`screenshots/game-dev/`](./screenshots/game-dev/)

---

## Summary Comparison Matrix

| # | Creator & Archetype | Live URL | Ground / Theme | Typography (Computed) | Nav / IA | Project Proof Pattern | A11y / Mobile Flags | Screenshot |
|---|---|---|---|---|---|---|---|---|
| 1 | **Hugo Peters** — Narrative Systems & Engine Programmer (Ubisoft) | [hugo.fyi](https://hugo.fyi/) | Dark `#222222` | `Quicksand` + `Helvetica Neue` (`14px` body) | Full-bleed video hero → About → Highlighted Engine → Professional/Personal grid; CV link | Tag pills (`ue4`, `c++`, `AAA`, `ubisoft`) + explicit `"My contributions:"` checkmark tables | **Critical:** `h1Count: 0`, zero landmarks, `viewport: width=1265,user-scalable=no` (locks pinch-zoom) | [hugo-fyi.png](./screenshots/game-dev/hugo-fyi.png) |
| 2 | **Amy Elliott** — AAA Gameplay Programmer (Unreal / OSRS) | [gamedev.amy-portfolio.com](https://gamedev.amy-portfolio.com/) | Light `#ffffff` + dark hero | `Poppins` (`48px` H1, `32px` H2, `16px` body) | Fixed top nav (`HOME`, `HIGHLIGHTS`, `ABOUT`, `GAMES & PROJECTS`, `BLOG`, `MORE → CV/Devblogs/Awards`) | Featured cards with studio/NDA status & dates (`Jul 2025 - Present`), video hero, itch.io + GitHub links | Missing `html[lang]`, no `prefers-reduced-motion`, **Google AdSense iframes** (anti-pattern on portfolios) | [amy-elliott.png](./screenshots/game-dev/amy-elliott.png) |
| 3 | **Jonas Reich** — Lead Unreal Programmer & Former Tech Artist | [jonasreich.de](https://jonasreich.de/) | Light `#f8f9fa` + `#343a40` bar | System UI stack (`40px` H1, `16px` body, zero webfont latency) | Fixed emoji-prefixed nav (`About Me`, `Games`, `Contact`, `Minesweeper`, `Tools & Plugins`, `Blog`) | Splits **Commercial Game Projects** (*Titan Quest II*, *Police Simulator*) vs. **Non-Commercial**, browser-playable Minesweeper, UE tools, explicit `"Work Sample"` | `prefers-reduced-motion: true`; **Flags:** 16 `<h1>`s, 29/29 images missing `alt` | [jonas-reich.png](./screenshots/game-dev/jonas-reich.png) |
| 4 | **Harry Alisavakis** — Technical Artist (Shaders / VFX / Tools) | [halisavakis.com](https://halisavakis.com/) | Light `#f5f5f5` | `Muli` (`36px` H1, `28px` H2, `16px` body) | Multi-category nav (`BLOG` → Shaderquest/Postmortems/Write-ups, `TECHNICALLY ART`, `UNITY ASSETS`, `PORTFOLIO`, `ARCHIVE`) | Technical journal + downloadable Unity tools (*HAZE Volumetric Fog*), shader breakdowns, issue #141 newsletter | Clean single `<h1>`, `lang="en-US"`; **Flags:** 11/12 images missing `alt`, no `prefers-reduced-motion`, portfolio tab secondary to blog | [harry-alisavakis.png](./screenshots/game-dev/harry-alisavakis.png) |
| 5 | **Bruno Simon** — Creative / Interactive 3D WebGL Game Dev | [bruno-simon.com](https://bruno-simon.com/) | WebGL 3D world (full-viewport canvas) | `Amatic SC` (`40px` H2) + `Nunito` (`20px`) + `Pally-Medium` | Spatial 3D drivable car world (`800px` locked viewport) with modal links (Three.js, Devlogs, Source) | The portfolio *is* a playable physics toy demonstrating real-time 3D/shaders/physics | **Severe a11y:** 0 visible DOM words on load, `h1Count: 0`, 14 unlabeled buttons, 44 missing `alt`, zero landmarks, no plain-HTML fallback | [bruno-simon.png](./screenshots/game-dev/bruno-simon.png) |
| 6 | **Trent Polack** — Senior Systems & Combat Designer (20+ yrs) | [trentpolack.com](https://trentpolack.com/) | Deep Navy `#172a3f` + Blaze Orange `#ff6123` | `Archivo Black` (`62px` H1, `-1.86px` tracking) + `Archivo` (`16px` body) | Clean 5-link top bar (`home`, `career`, `contact`, `blog`, `dev-gallery`) + social icon strip | Strong diagonal hero banner over duotone combat scene → `VIDEO GAMES` → `BLOG` (PCG, AI, solo toolkit) → `PROJECTS` | Strong baseline: `Skip to Content`, all 4 landmarks, `prefers-reduced-motion: true`, zero mobile overflow (`389px` on `390px` vw); **Flags:** 6 `<h1>`s, 9/9 images missing `alt` | [trent-polack.png](./screenshots/game-dev/trent-polack.png) |
| 7 | **Levi Koger** — Indie Game Developer (Browser-Playable Focus) | [levikoger.com](https://www.levikoger.com/) | Dark `#1c1c1c` (+ light/dark toggle) | `Signika` (`47.8px` H1) + `Heebo` (`16px` body) | Sticky top bar (`Home`, `Projects`, `Games` dropdown, `Contact`, theme switcher) | Dedicated `/games/` routes hosting directly playable HTML5 builds (*Amb1 & D3xtr*, *Breakdown*, *Mulysa*, *Space Invaders*) + GitHub | Cleanest a11y in category: 1 `<h1>`, all 4 landmarks, `missingAlt: 0`, `prefers-reduced-motion: true`, `maximum-scale=5` — **Weakness:** sparse 42-word homepage hides games inside dropdown | [levi-koger.png](./screenshots/game-dev/levi-koger.png) |
| 8 | **Manuel Correia** — Systems Game Designer (Digital + Analog) | [gamesbymanuel.com](https://gamesbymanuel.com/) | Slate `#24282d` | `Source Sans Pro` (`79.2px` weight 900 H1) + `PT Serif` (`16px` tagline) | 5-item nav (`PROJECTS`, `LUDOGRAPHY`, `BLOG`, `BIO`, `CONTACT`) + skip link | Shipped title grid (*Demeo Battles*, *Empire of Sin*, *Cook-Out*, *SUPERHOT: The Card Game*) tagged `Digital / Analog` + `Published` | `Skip to Content`, all 4 landmarks, `prefers-reduced-motion: true`, CV/Ludography link; **Flags:** 12 `<h1>`s, 12/12 images missing `alt` | [manuel-correia.png](./screenshots/game-dev/manuel-correia.png) |

*Access limitation noted:* `https://brendaromero.com` timed out after 15,000 ms during live inspection and was excluded from the 8 audited profiles above.

---

## Deep Per-Portfolio Findings

### 1. Hugo Peters ([hugo.fyi](https://hugo.fyi/))
- **Evidence & Stack:** Custom dark static site (`6,054px` tall, 678 words, 1 hero `<video>`, 65 CSS transition/animation rules).
- **Visual Hierarchy & Projects:** Opens with an `800px` full-viewport reel, followed by a personal bio crediting *Avatar: Frontiers of Pandora* (Ubisoft Massive), then immediately elevates his flagship custom C++ engine (*Warlock Engine*) before a 3-column grid of professional and university projects.
- **Standout Pattern:** Every card pairs compact tech-stack chips (`ue4`, `c++`, `gamedev`, `AAA`, `ubisoft`) with a bulleted `"My contributions:"` checklist table (e.g., *Finite state machine in C++*, *Melee + ranged combat system*, *Custom collision checking*). Recruiters never guess what he built vs. what teammates built.
- **Mobile & A11y Audit (`390×844`):** `viewport="width=1265,user-scalable=no"` disables user zoom; body stays `14px`, 13 small touch targets `<44px`, zero `<h1>` elements, and no semantic landmarks.

### 2. Amy Elliott ([gamedev.amy-portfolio.com](https://gamedev.amy-portfolio.com/))
- **Evidence & Stack:** Light card layout (`2,523px` tall, 360 words, 1 hero `<video>`, 5 images, `Poppins` + Font Awesome 6).
- **Visual Hierarchy & Projects:** Bold hero (`"Hi, I am Amy Elliott / I'm a Gameplay Programmer!"`) with dual primary buttons (`GAMES & PROJECTS`, `BLOG`), followed immediately by 3 highlight cards separating NDA AAA work (*Unannounced AAA Unreal Game — Jul 2025 - Present*) from shipped commercial credits (*Stampede Racing Royale*, *Old School RuneScape*). Also includes a dedicated `/curriculum-vitae` page and `/devblogs`.
- **Anti-Pattern Observed:** Injects 6+ Google AdSense iframes across the homepage, creating visual clutter and third-party tracker bloat that undermines senior engineering polish.

### 3. Jonas Reich ([jonasreich.de](https://jonasreich.de/))
- **Evidence & Stack:** Ultra-fast Bootstrap-style static HTML (`10,842px` tall, 1,610 words, 29 images, 2 `<video>` embeds, zero external webfonts).
- **Visual Hierarchy & Projects:** Candid black-and-white portrait paired with a blunt, authentic lead-engineer intro (`"my main priority is getting shit done"`), followed by high-contrast full-bleed dark-slate section headers cleanly splitting **Commercial Game Projects** (*Titan Quest II*, *Police Simulator: Patrol Officers*, *World of Tanks VR*) from **Non-Commercial Projects** and a browser-playable **Minesweeper** plus Unreal **Tools & Plugins**.
- **Strengths & Weaknesses:** Exceptional depth and honesty for studio leads; however, uses 16 `<h1>` tags and omits `alt` text on all 29 project screenshots.

### 4. Harry Alisavakis ([halisavakis.com](https://halisavakis.com/))
- **Evidence & Stack:** WordPress technical blog + portfolio hub (`8,277px` tall, 241 words on index, `Muli` typeface).
- **Visual Hierarchy & Projects:** Proves how **Technical Artists** build authority differently from gameplay programmers: his homepage centers on deep technical shader write-ups (*My take on shaders*, *Shaderquest*, *Postmortems*), a long-running curated tech-art digest (*Technically Art*, 141 issues), and shipped Unity tools (*HAZE — Volumetric Fog & Lighting*), with `/my-portfolio/` linked in the primary bar.
- **Takeaway:** Technical artists and graphics programmers win credibility via **node-graph / shader / profiling write-ups** and downloadable engine packages, not just beauty renders.

### 5. Bruno Simon ([bruno-simon.com](https://bruno-simon.com/))
- **Evidence & Stack:** Pure Three.js / WebGL interactive canvas (`800px` locked viewport, 1 `<canvas>`, custom physics).
- **Visual Hierarchy & Animation:** Iconic Awwwards-winning playable miniature RC-car world where driving over physical 3D tiles opens projects, devlogs, and source links.
- **Recruiter & A11y Reality Check:** Brilliant as a viral calling card for creative technologists, but fails basic recruiter ergonomics and WCAG completely (0 visible DOM words on initial paint, 14 unlabeled icon buttons, 0 semantic landmarks, no `prefers-reduced-motion`, no fast-scan HTML mode).

### 6. Trent Polack ([trentpolack.com](https://trentpolack.com/))
- **Evidence & Stack:** Squarespace + Canvas accent (`4,256px` tall, 261 words, `Archivo Black` + `Archivo`).
- **Visual Hierarchy & Motion:** High-energy navy (`#172a3f`) + blaze orange (`#ff6123`) palette with a crisp diagonal slash separating the combat-scene hero from massive `VIDEO GAMES` / `BLOG` / `PROJECTS` sections. Connects shipped AAA leadership to active solo-dev/PCG/AI tooling essays.
- **Mobile Audit (`390×844`):** Zero horizontal overflow (`389px` on `390px` viewport), `46.4px` responsive H1, `16px` body, though 20 icon/link targets fall below `44×44px` and all 9 images lack `alt`.

### 7. Levi Koger ([levikoger.com](https://www.levikoger.com/))
- **Evidence & Stack:** Static site (`1,312px` tall, 42 words on home, `Signika` + `Heebo`, built-in light/dark theme switcher).
- **Standout Pattern:** Hosts playable HTML5 games directly under `/games/` so recruiters can play in one click without downloading executables, while maintaining the cleanest accessibility baseline in the Game Dev cohort (`1` `<h1>`, all 4 landmarks, `0` missing `alt`, `prefers-reduced-motion: true`).
- **Missed Opportunity:** The homepage itself shows only `"Welcome! This is my personal website..."` and hides all 4 playable games inside the top nav dropdown — failing the 3-second visual proof test.

### 8. Manuel Correia ([gamesbymanuel.com](https://gamesbymanuel.com/))
- **Evidence & Stack:** WordPress dark slate (`#24282d`), `2,161px` tall, 93 words, `Source Sans Pro` Black (`79.2px`) + `PT Serif`.
- **Visual Hierarchy & Taxonomy:** Razor-sharp IA tailored specifically to **Game / Systems Designers**: `PROJECTS`, `LUDOGRAPHY` (industry-standard term for shipped game credits), `BLOG`, `BIO`, `CONTACT`. Every card cleanly declares medium and shipping status (`Digital, Published` vs. `Analog, Published`).

---

## Recruiter & Hiring Manager Expectations (Game Development)
1. **3-Second Visual Proof:** Lead every featured project with a short muted looping gameplay clip/GIF (or playable WebGL/itch.io launch button) — never force a recruiter to compile a GitHub repo or click into hidden dropdowns.
2. **Explicit Role & Contribution Demarcation:** Studio games are collaborative. Like Hugo Peters (`"My contributions:"` checklist) and Jonas Reich (*Commercial* vs. *Non-Commercial*), every card must state **Engine/Language**, **Team Size & Timeline**, **Shipping Status** (Shipped / NDA / Prototype / Jam), and **2–4 exact systems you personally engineered or designed**.
3. **Technical Proof Without Drowning the Page:** Link directly to source code (GitHub), playable builds (Itch.io / Steam / WebGL), and concise technical breakdowns (architecture, state machines, frame-budget optimizations, shader passes).
4. **Zero-Friction CV & Contact:** Provide a 1-click **CV / Ludography** download and direct email/LinkedIn/GitHub links in the top bar. Never place ads on a portfolio.
