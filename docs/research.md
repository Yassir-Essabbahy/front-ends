# ThePortfolio.cv — Phase 1 Live Portfolio Research Dossier

**Date:** 2026-12-27 | **Scope:** 32 live-audited independent portfolios (8 per discipline) + 4 major portfolio platforms (Awwwards, Behance, ArtStation, Dribbble) + 4 mobile viewport (`390×844`) audits + 36 captured screenshots.

> **How to use this research**
> The scan times and recruiter preferences below are design hypotheses derived from reviewing these sites. They are not measured hiring data. Any suggested metrics, credentials or client examples are hypothetical and must not be presented as portfolio results. See [the approved creative briefs](../DESIGN.md) for the implementation decisions.

> **Evidence Index**
> - [Game Developer Dossier (8 live sites)](./research/game-developer.md) · [Screenshots](./research/screenshots/game-dev/)
> - [3D Artist Dossier (8 live sites + ArtStation)](./research/3d-artist.md) · [Screenshots](./research/screenshots/3d-artist/)
> - [UI / Graphic Designer Dossier (8 live sites + Awwwards/Behance/Dribbble)](./research/ui-graphic-designer.md) · [Screenshots](./research/screenshots/ui-graphic/)
> - [Writer / Copywriter Dossier (8 live sites + NDA/link-rot log)](./research/writer-copywriter.md) · [Screenshots](./research/screenshots/writer-copywriter/)
> - [Platform Screenshots (Awwwards, ArtStation, Behance, Dribbble)](./research/screenshots/platforms/)

---

## 1. Methodology & Honest Access Limitations

### Live Inspection Protocol
Every included portfolio was opened in a real Chromium browser (`1280×800` desktop viewport), audited via live DOM & CSSOM evaluation (`getComputedStyle`, `document.fonts`, stylesheet motion rules, ARIA/landmark tree, image `alt` coverage, media/embed inventory, stack detection), visually captured as a PNG screenshot, and spot-checked across all four disciplines at mobile portrait dimensions (`390×844`, iPhone 12 Pro preset).

### Access Limitations & Link-Rot Observed (Documented Honestly)
Live inspection surfaced real-world web fragility and anti-bot barriers that static inspiration roundups hide:

| Target | Category / Platform | Observed Limitation | Handling |
|---|---|---|---|
| `https://www.artstation.com/franktzeng` | 3D Artist / ArtStation | ArtStation shell, obsidian `#101014` palette, `Inter` typography, and profile header loaded cleanly, but the artwork gallery gated behind an `hCaptcha` (`"One more step"`) challenge. | Stopped immediately; did **not** bypass CAPTCHA. Logged shell findings and audited 8 fully accessible independent 3D artist sites instead. |
| `https://www.behance.net/gallery/259015257/...` | UI / Graphic / Behance | Top-level curated gallery (`behance.net/galleries/ui-ux`) loaded completely, while opening an individual project detail route triggered an anti-bot `Client Challenge`. | Stopped immediately; did **not** bypass challenge. Documented gallery IA and paired with 8 fully open independent UI/graphic portfolios. |
| `https://www.suzanneorichards.com` | Writer (UX Content Designer, Intuit) | Live Framer page returned `"This site is password protected | Framer"`. | Documented as authentic proof of enterprise NDA gating in UX writing/product design; replaced with 8 open live writer sites. |
| `https://www.andrewschmidt.com` | Writer (UX Writer) | `ERR_CONNECTION_REFUSED`. | Excluded from audited set; replaced. |
| `https://www.janacholakovska.com` | Writer (Journalist) | `ERR_NAME_NOT_RESOLVED`. | Excluded from audited set; replaced. |
| `https://kristianulrych.com` | UI / Graphic Designer | `ERR_NAME_NOT_RESOLVED`. | Excluded from audited set; replaced. |
| `https://brendaromero.com` | Game Designer | Timed out after `15,000 ms`. | Excluded from audited set; replaced. |
| `dennissnellenberg.com`, `cortexcopywriter.com` | UI/Graphic, Copywriter | Initial PNG capture caught preloader/splash reveal frame (`~4.7–4.8 KB`). | DOM text, headings, computed typography, and mobile geometry were verified live post-load; noted honestly alongside screenshot paths. |

---

## 2. Platform Ecosystem Synthesis (Awwwards, Behance, ArtStation, Dribbble vs. Independent Sites)

| Platform | Primary Audience | Dominant Content Format | Strengths | Structural Blind Spots (Opportunity for ThePortfolio.cv) |
|---|---|---|---|---|
| **ArtStation** | Game & VFX art leads, studio recruiters | Uniform dark `#101014` grid; beauty renders + wireframes + UV/PBR flats + Marmoset/UE viewports | Standardized technical proof recruiters expect | Uniform template strips personal brand; increasingly gated by anti-bot challenges; weak for commercial art direction |
| **Behance** | Brand agencies, graphic/product hiring managers | Full-bleed vertical editorial case studies on `#f9f9f9` gallery chrome | Deep visual storytelling (*Problem → System → Output*), clear tool tags | Heavy image-stack pages hurt fast scanning; individual project links hit friction/login/bot prompts |
| **Dribbble** | Startup founders, design peers, freelance leads | Pure white 4-column single-frame UI shot grid with like/view counters | Fast visual polish & component style browsing | Notoriously weak on UX rationale, constraints, and real product metrics ("eye candy without context") |
| **Awwwards** | Design directors, agencies, creative-tech peers | Interactive WebGL/GSAP/bespoke-type personal sites | Sets the bar for typography, motion craft, and identity | Over-indexes on preloaders, scroll-jacking, and `maximum-scale=1` zoom locks that hurt recruiters and WCAG |
| **Independent Custom Sites** | All recruiters, clients, editors, studios | Custom domain, tailored IA, zero competitor thumbnails | Full narrative control, instant contact/CV, durable brand ownership | Most real-world sites suffer severe accessibility debt (missing `alt`, broken heading hierarchy, disabled zoom, missing `prefers-reduced-motion`) |

**Strategic conclusion for ThePortfolio.cv:** Beginners and working creatives need **independent, zero-build, single-page HTML portfolios** that capture the *signal density* of industry platforms (ArtStation technical breakdowns, Behance case-study structure, Itch.io playability, editorial clip indexes) while delivering **custom art direction AND beating real-world portfolios on accessibility, speed, and mobile ergonomics**.

---

## 3. Cross-Category Comparative Matrix (32 Live Portfolios)

| Dimension | Game Developer (8 sites) | 3D Artist (8 sites + ArtStation) | UI / Graphic Designer (8 sites + 3 platforms) | Writer / Copywriter (8 sites) |
|---|---|---|---|---|
| **Dominant Surface / Palette** | Dark slate/charcoal (`#1c1c1c`–`#24282d`) or crisp utilitarian light (`#f8f9fa`); high-contrast accent (`#ff6123` orange on navy) | Neutral gallery surfaces (`#000`, `#111`, `#d9d9d9`, `#f0f0f0`, `#fafafa`) so UI never fights render color grading; rare expressive white+lime (`evacremers.com`) | Split between ultra-quiet monochrome (`#1a1a1a`, `#fdfdfc`, `#ededed`) and bold agency editorial (`#000`+crimson, `#fff`+maximalist color) | Warm editorial paper (`#f3f1e9`, `#fff`), book-dark charcoal (`#222`), or bold brand-voice accent (`#4b06c1` purple, `#6b78d1` periwinkle) |
| **Typography Patterns** | Geometric sans (`Poppins`, `Archivo Black`, `Signika/Heebo`, `Source Sans Pro`) or zero-latency system UI (`jonasreich.de`) | Tight-tracked neo-grotesks (`GT America`, `Switzer`, `objektiv-mk3`) + monospace technical HUD (`Noto Sans Mono`) or dramatic display serif (`Swear Display` at `198px`) | Bespoke/editorial grotesks (`Sohne`, `Inter`, `Maison`, `Dennis Sans`, `NB Font`) occasionally paired with italic serif accents (`Newsreader`, `Tobias`) | Authoritative serif+sans pairings (`Frank Ruhl Libre`+`DM Sans`, `FF Meta Serif`+`FF Meta`, `Adobe Garamond`+`Proxima Nova`, `Playfair`+`Lato`) |
| **Homepage Word Count** | `42`–`1,610` words (sweet spot: `250`–`680` words with concise contribution bullets) | `26`–`279` words (ultra-sparse visual lead; let renders & loops carry the viewport) | `14`–`1,206` words (craft engineers `50`–`200` words; studio/agency `130`–`760` words) | `235`–`2,105` words (highest copy density; copy *is* the work sample) |
| **Navigation / IA** | `Projects / Games`, `Ludography / CV`, `Devblogs / Tools`, `About`, `Contact` | Minimal 3–5 links: `Commercial`, `Personal / Playground`, `About`, `Contact / Rep` (plus live studio clock/reel switcher) | 0–4 top links (`Work`, `Craft / Writing`, `About`, `Contact`); hover-preview project lists with role column | Buyer/format-segmented IA: `Portfolio / Clips`, `Case Studies`, `Services / Rates`, `About / Bio`, `Newsletter`, `Contact` |
| **Primary Proof Artifact** | Playable HTML5/itch.io build, muted gameplay video/GIF, engine/language tags, explicit **"My Contributions"** checklist, GitHub repo | Muted looping `.webm`/`.mp4` turntables, cohesive named series, **wireframe / clay / PBR texture breakdowns**, polycount & software stack | Interactive micro-craft, structured **Problem → System → Outcome** case studies, responsive desktop+mobile proof, NDA summaries | Sharp homepage voice, categorized **Clip Archive** by vertical/format, **Before/After copy or Voice/Tone proof**, metrics (CTR/conversion), press bio |
| **Motion & Media Discipline** | Short looping gameplay video; avoid full-viewport WebGL-only traps (`bruno-simon.com`) without HTML fallback | Compressed `.webm`/Vimeo loops (`petertarka`, `davidmcleod`, `vincentschwenk`) > heavy WebGL; optional keyboard-navigable 3D viewer (`arcmarumo`) | Subtle hover list previews (`dennissnellenberg`), 1-click `Email → Copied` (`rauno`), zero-bloat CSS transitions (`paco`, `emilkowal.ski`) | Almost zero decorative motion; interactive value only when it proves writing skill (voice switcher, before/after toggle) |
| **Recruiter Scan Window** | 10–20s to verify engine, shipped vs. personal status, exact systems built, and playable/code links | 5–10s to verify specialty (Character/Env/Motion), peak render quality, pipeline stack, and technical breakdowns | 5–15s to judge visual taste/typography on landing + 1–2 scannable case studies with real impact | 5s to feel voice & clarity in headline + 20s to scan clips/bylines by format and read 1 concrete sample |

---

## 4. Cross-Cutting Accessibility & Mobile Audit Findings (32-Site Empirical Summary)

Across the 32 live-audited independent portfolios, real-world accessibility hygiene is shockingly poor — giving ThePortfolio.cv an immediate, verifiable quality edge:

1. **Image `alt` text failure rate is massive:** 19 of 27 image-bearing sites had missing `alt` attributes, including **100% missing `alt`** on `garicruze.com` (26/26), `corneliusdammrich.com` (36/36), `jonasreich.de` (29/29), `trentpolack.com` (9/9), `gamesbymanuel.com` (12/12), `vincentschwenk.de` (8/8), `bruno-simon.com` (44/44), and **112/113 missing** on `niklasbubori.com`. Rare standouts: `filiphodas.com` (0/7), `davidmcleod.com` (0/51), `levikoger.com` (0/1), `vanschneider.com` (1/147), `andwalsh.com` (1/24).
2. **`prefers-reduced-motion` is ignored by 56% of audited portfolios (18 of 32):** Particularly glaring on motion-heavy 3D and creative-dev sites (`petertarka.com`, `vincentschwenk.de`, `evacremers.com`, `bruno-simon.com`, `rauno.me`, `dennissnellenberg.com`, `niklasbubori.com`). Meanwhile every top Design Engineer (`paco.me`, `emilkowal.ski`, `brianlovin.com`) and editorial publisher (`craigmod.com`, `kaleighmoore.com`) ships it by default.
3. **Broken Heading Hierarchy (`<h1>` abuse or omission):** 9 sites had **zero `<h1>` elements** (`hugo.fyi`, `corneliusdammrich.com`, `filiphodas.com`, `davidmcleod.com`, `lucaszanotto.com`, `niklasbubori.com`, `brianlovin.com`, `craigmod.com`, `bruno-simon.com`), while 9 others had **6–27 `<h1>` tags** per page (`garicruze.com`: 27, `jonasreich.de`: 16, `petertarka.com`: 15, `kaleighmoore.com`: 15).
4. **Zoom-locking anti-pattern persists on flagship portfolios:** 6 of 32 sites restrict mobile zoom via `user-scalable=no` or `maximum-scale=1` (`hugo.fyi`, `rauno.me`, `filiphodas.com`, `dennissnellenberg.com`, `cortexcopywriter.com`, `thewordman.co.uk`) — a direct WCAG 1.4.4 Resize Text violation.
5. **Skip links are absent on 78% of sites (25 of 32):** Only 7 sites (`davidmcleod.com`, `evacremers.com`, `lucaszanotto.com`, `trentpolack.com`, `gamesbymanuel.com`, `thewordman.co.uk`, `kaleighmoore.com`) provided a working skip-to-content link.
6. **Measured Mobile Viewport (`390×844` iPhone 12 Pro) Spot-Check Results:**
   - `trentpolack.com` (Game Dev): `overflowX: false` (`sw=389`), H1 scaled cleanly `62px → 46.4px`, `16px` body, **20 touch targets `<44px`**.
   - `hugo.fyi` (Game Dev): `viewport="width=1265,user-scalable=no"` locks zoom; doc stretched to `11,225px`, `14px` body, **13 small touch targets**.
   - `vincentschwenk.de` (3D Artist): `overflowX: false` (`sw=390`), H1 scaled `48px → 24px`, but `12px` body and **12 small touch targets**.
   - `dennissnellenberg.com` (UI/Graphic): `overflowX: false` (`sw=390`), H1 scaled `192px → 39px`, `16px` body, only **8 small touch targets** (best mobile scaling of the four, though `maximum-scale=1` blocks zoom).
   - `craigmod.com` (Writer): `overflowX: false` (`sw=375`), `user-scalable=yes`, but computed body wrapper shrunk to `8.8px` and **40 small touch targets `<44px`**.

**Non-negotiable baseline for all 4 ThePortfolio.cv templates:**
- Exactly one semantic `<h1>`, sequential `<h2>`/`<h3>`, `<header>/<nav>/<main>/<footer>` landmarks, and a visible-on-focus **Skip to content** link.
- `viewport="width=device-width, initial-scale=1"` (never disable zoom), `0px` horizontal overflow at `375px`–`390px`, `>= 16px` body font, and `>= 44×44px` interactive touch targets.
- Descriptive `alt` text on every meaningful image, `prefers-reduced-motion: reduce` disabling non-essential motion, and crisp `:focus-visible` outlines.
- Zero third-party ads, zero preloaders blocking first paint, and zero required build steps (clean single-page editable HTML/CSS/vanilla JS per `PRODUCT.md`).

---

## 5. Actionable Build Briefs for ThePortfolio.cv (4 Independent Templates)

Per `DESIGN.md` and `PRODUCT.md`, each of the four single-page templates must **own its distinct typography, palette, and composition**, remain effortlessly editable by a beginner without build tools, and embody the concrete domain patterns proven above.

---

### Build Brief 1: Game Developer Portfolio
- **Target Persona:** Indie / AAA Gameplay Programmer, Systems Designer, or Technical Artist (combining the best of `hugo.fyi`, `trentpolack.com`, `jonasreich.de`, and `gamesbymanuel.com`).
- **Palette & Visual Direction:** Deep tactical slate-navy ground (`#0f141c`), elevated dark card surfaces (`#171f2b`), crisp hairline borders (`#263244`), cool off-white ink (`#eef2f7`), and a single high-energy signal accent — **arcade amber/blaze orange (`#ff6b2c`)** — reserved strictly for primary CTAs (`Play Build`, `Watch Reel`), shipping badges, and active filter states.
- **Typography:** Bold condensed/industrial display sans (`Archivo Black` or `Space Grotesk` 700, tight `-0.03em` tracking) paired with legible technical sans (`IBM Plex Sans` or `Inter`, `16px/1.6`) and monospace (`JetBrains Mono` / `IBM Plex Mono`) for engine specs, frame times, poly/memory metrics, and tag chips (`UE5`, `C++`, `Unity`, `C#`, `Godot`, `HLSL`).
- **Page Architecture & Navigation:** Sticky compact top bar (`Projects`, `Ludography`, `Technical Breakdown`, `About`, `Resume PDF` button).
  1. **Above-the-Fold Hero (No Scroll-Jacking, Instant Proof):** Role + engine specialty in 1 crisp sentence (`Gameplay & Systems Programmer · Unreal Engine 5 / C++`), availability/studio status pill, primary CTA (`Play Flagship Demo` / `Jump to Projects`), secondary CTA (`Download CV`), paired beside a **featured looping gameplay showcase frame** (with Play/Pause + Reduced-Motion still fallback).
  2. **Filterable Project Grid (Commercial / Shipped vs. Personal / Game Jam / Engine Tools):** Interactive vanilla-JS category filter pills (`All`, `Shipped`, `Systems & AI`, `Tools & Shaders`, `Game Jams`). Every project card **must** include:
     - Visual media frame (16:9 gameplay still/GIF/video badge + shipping status badge: `Shipped`, `Playable WebGL`, `NDA`, `Jam Winner`).
     - Engine, language, team size & timeline metadata strip (`UE5 · C++ · Team of 6 · 8 months`).
     - Explicit **"My Contributions"** 3-bullet checklist (directly inspired by `hugo.fyi` — e.g., *Hierarchical combat state machine*, *Spatial hash collision broadphase*, *Custom Blueprint editor validator*).
     - Direct action links: `Play on Itch.io` / `Steam`, `GitHub Repo`, and expandable/drawer `Technical Breakdown` (architecture note + concise code/math highlight).
  3. **Shipped Credits / Ludography Table:** Scannable tabular credit roll (inspired by `gamesbymanuel.com` & `jonasreich.de`): `Year | Title | Studio / Context | Role | Platform | Status`.
  4. **Tools, Shaders & Devlog Strip:** 2–3 compact technical write-up cards (profiling, shader breakdown, or open-source plugin).
  5. **Direct Contact & Links Footer:** Email with 1-click copy, GitHub, Itch.io, LinkedIn, printable CV.
- **Avoid:** Full-viewport WebGL-only lock-in without scannable HTML (`bruno-simon.com`), hiding playable games inside nav dropdowns (`levikoger.com`), AdSense banners (`amy-portfolio.com`), or vague "worked on X game" credits without personal scope.

---

### Build Brief 2: 3D Artist Portfolio
- **Target Persona:** 3D Character Artist, Environment Artist, or Commercial 3D Motion/Look-Dev Generalist bridging **ArtStation studio rigor** and **independent commercial gallery craft** (`petertarka.com`, `corneliusdammrich.com`, `vincentschwenk.de`, `davidmcleod.com`).
- **Palette & Visual Direction:** True neutral dark gallery ground (`#0e0e10` — matching ArtStation's color-accurate studio viewing standard without pure-black harshness), elevated matte charcoal (`#17171a`), subtle hairline rules (`#27272c`), warm gallery white ink (`#f4f4f2`), and one restrained technical cyan/ice or studio-vermilion accent (`#ff4518` or `#e5e5e0` monochrome) so UI chrome **never skews render color perception**. Include an optional **Neutral Light / Dark Gallery Toggle** so artists with bright commercial CGI (`evacremers.com` / `petertarka.com` style) can flip to museum `#f2f2f0` in one edit.
- **Typography:** Sharp geometric neo-grotesk (`Syne` / `Space Grotesk` or `Plus Jakarta Sans` tight-tracked headings) paired with `IBM Plex Mono` (`12–13px` uppercase tracking) for technical asset telemetry (`48.2K TRIS`, `2× 4K UDIM`, `UE5 LUMEN`, `ZBRUSH · SUBSTANCE · HOUDINI`).
- **Page Architecture & Navigation:** Ultra-quiet fixed single-row HUD bar (`Selected Series`, `Showreel`, `Breakdowns`, `Pipeline`, `Contact`) — keep word count sparse (`<250` words on main canvas) so artwork dominates immediately.
  1. **Cinematic Showreel / Featured Hero Strip:** Full-bleed framed 16:9 turntable/reel centerpiece with crisp discipline statement (`3D Environment & Look-Dev Artist · Real-Time Unreal Engine 5 & Houdini`), software pipeline ribbon, and quiet `01 / 02 / 03` featured scene switcher (inspired by `vincentschwenk.de`).
  2. **Curated Series Gallery (2-Column Asymmetric Editorial Masonry):** Filterable by `All`, `Environments`, `Characters`, `Commercial / Motion`, `Look-Dev`. Each card displays clean edge-to-edge imagery, series title + year (`CALIBAN · 2026`), and subtle hover metadata without cluttering the image.
  3. **Interactive Technical Breakdown Inspector (The Recruiter Closer):** Clicking any project opens a clean modal/drawer (or inline tabbed viewer) with a **Beauty / Wireframe / Clay / PBR Maps** view switcher + production spec sheet (`Polycount`, `Texture Maps`, `Renderer / Engine`, `Role`, `Software Used`). Gives game/VFX leads instant ArtStation-grade verification without leaving the custom site!
  4. **Pipeline, Clients & Representation Strip:** Compact two-column band listing Core Software Stack, Studio/Brand Clients, and direct email + ArtStation / Behance / Sketchfab / LinkedIn links.
- **Avoid:** Auto-playing 30 unthrottled heavy videos without `prefers-reduced-motion` pause controls, generic noisy backgrounds that taint lighting perception, missing `alt` text on renders, or dumping 50 unsorted daily practice renders instead of 5–8 cohesive projects.

---

### Build Brief 3: UI / Graphic Designer Portfolio
- **Target Persona:** Product UI Designer, Brand & Graphic Designer, or Design Engineer blending Swiss typographic clarity, interactive craft, and Behance-grade case-study rigor (`emilkowal.ski`, `paco.me`, `dennissnellenberg.com`, `vanschneider.com`, `rauno.me`).
- **Palette & Visual Direction:** Warm architectural paper canvas (`#f7f6f2`), crisp `#ffffff` showcase frames, deep carbon ink (`#141413`), muted architectural stone (`#63625e`), razor-sharp `1px` Swiss grid hairlines (`#e2e0d8`), and a single disciplined **International Klein Cobalt (`#1d4ed8`)** or **Swiss Vermilion (`#d9381e`)** structural accent. The portfolio itself must feel like **Case Study #0** in alignment, spacing scale, and interactive polish.
- **Typography:** High-craft modern grotesque (`Plus Jakarta Sans` or `Inter` / `DM Sans` with tight `-0.03em` display tracking and crisp tabular numerals) paired with a refined editorial italic serif accent (`Newsreader` or `Instrument Serif` — inspired by `paco.me`) for selective emphasis and pull-quotes.
- **Page Architecture & Navigation:** Minimal 4-link sticky header (`Work`, `Index`, `Craft`, `About` + 1-click `Copy Email` pill that transitions smoothly to `Copied ✓`, inspired by `rauno.me`).
  1. **No-Fluff Swiss Editorial Hero:** 2-column asymmetric opening — bold discipline positioning headline (`Product UI & Brand Systems Designer`), concise 2-sentence specialty & current role/availability line, and a compact metadata rail (`Location · Local Time`, `Focus: Design Systems, Brand Identity, Web UI`, `Status: Open for Q1`).
  2. **Featured Case Studies (Visual Cards + Structured Narrative):** 4–6 rich case studies filterable by `All`, `Product UI`, `Brand Identity`, `Design Systems`. Each card presents a high-craft visual preview (desktop + mobile viewport pairing or brand identity system sheet), explicit **Role & Deliverable tags** (`Brand Identity · UI System · 2026`), and a **1-line outcome metric** (`+34% onboarding completion`, `42-component token library`).
  3. **Expandable Case-Study Drawer (Process Over Eye Candy):** Clicking a project reveals a tight 4-beat narrative: **01 Problem & Constraints → 02 Visual System (Color swatches, Type scale, Grid) → 03 Before/After & Responsive UI → 04 Measurable Outcome**. Include an authentic **NDA Summary Card** pattern (public scope + `"Request private walkthrough"` mailto) so product designers can showcase confidential enterprise work cleanly.
  4. **Selected Archive / Hover-Preview Index (Dennis Snellenberg Pattern):** Clean tabular list of additional client/editorial/poster projects (`Project | Discipline | Client | Year | →`) demonstrating breadth without bloating the main grid.
  5. **Craft Lab / Writing Strip:** 3 concise links or mini interactive UI demonstrations (e.g., accessible token switcher or micro-interaction card) proving front-end/systems taste.
- **Avoid:** Full-screen preloaders that delay first paint (`dennissnellenberg.com`), scroll-jacking horizontal traps (`rauno.me`), `maximum-scale=1` zoom locks, isolated Dribbble-style mockups with zero problem/outcome context, or 14-word calling cards that only work for already-famous Staff designers (`brianlovin.com`).

---

### Build Brief 4: Writer / Copywriter Portfolio
- **Target Persona:** Conversion/Brand Copywriter, UX Writer / Content Designer, or Editorial Journalist (`kaleighmoore.com`, `craigmod.com`, `edyong.me`, `cassidyhorton.com`, `garicruze.com`, `cortexcopywriter.com`).
- **Palette & Visual Direction:** Warm newsprint/editorial ivory (`#faf8f3`), elevated soft parchment cards (`#f1ede3`), rich book-ink charcoal (`#1b1a18`), secondary slate ink (`#57544d`), fine `1px` editorial column rules (`#ddd7ca`), and a warm **editorial terracotta/burgundy (`#b8432b`)** or **ink-forest green (`#1f5c47`)** accent. High contrast (`>10:1` body ink) built explicitly for comfortable reading.
- **Typography:** Classic editorial authority pairing — **refined serif display & pull-quotes** (`Newsreader`, `Fraunces`, or `Playfair Display` at `48–60px` H1, `1.1` line-height) + **crisp humanist sans** (`DM Sans` or `Source Sans 3` at `17–18px`, `1.65–1.75` line-height, strictly constrained to **`62–68ch` optimal reading measure**). Never use hairline (`100`) body weights.
- **Page Architecture & Navigation:** Clean publication-style masthead (`Work & Clips`, `Case Studies`, `Voice Lab`, `Services`, `About`, `Hire / Pitch` CTA).
  1. **Voice-First Editorial Hero:** Opening headline that *demonstrates* sharp writing in 8–12 words (zero clichés like *"Words that sell"*), niche specialization pills (`B2B SaaS`, `UX Microcopy`, `Editorial Features`, `Brand Voice`), dual CTAs (`Read Selected Work`, `Book a Project`), and a **Byline / Client Trust Strip** (publication & brand mastheads).
  2. **Interactive Voice & Before/After Copy Lab (Accessible Micro-Showcase):** A clean, keyboard-accessible, zero-dependency **Before → After Rewrite** or **Tone Switcher** (`Crisp SaaS` / `Playful Consumer` / `Editorial Authority` — inspired by `cortexcopywriter.com` but WCAG AA compliant!) letting recruiters/clients experience the writer's range in 5 seconds without leaving the page.
  3. **Featured Copy & UX Case Studies (3–4 Deep Cards):** Framed strictly as **Client / Brief → Strategic Angle → Live Copy Excerpt (in styled blockquote/UI mockup) → Measurable Result** (`+41% demo requests`, `-28% checkout drop-off`, `180K organic reads`), with honest **Ghostwritten / Bylined** badges where relevant.
  4. **Filterable Published Clips & Archive:** Clean publication-index table/list filterable by format (`All`, `Landing Pages`, `UX Microcopy`, `Long-Form Essays`, `Email & Campaigns`) displaying `Title | Publication / Client | Format | Read Time | Link →`.
  5. **Services, Transparent Scope & Press-Ready Bio:** Compact `3 Ways to Work Together` block (inspired by `kaleighmoore.com` & `cassidyhorton.com`) + **Ed Yong-style Short Bio (with 1-click Copy) / Long Bio toggle** for editors, podcasts, and agencies + newsletter/contact footer.
- **Avoid:** Password-locking the entire domain (`suzanneorichards.com`), dumping raw PDF links or unformatted walls of text, hairline low-contrast typography (`kaylahollatz.com`), `user-scalable=0` mobile traps (`cortexcopywriter.com`, `thewordman.co.uk`), or generic SaaS marketing bloat that hides actual writing samples.
