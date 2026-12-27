# 3D Artist Portfolios — Live Research Dossier (8 Independent Sites + ArtStation)

**Audit date:** 2026-12-27 | **Viewport audited:** 1280×800 desktop (+ 390×844 mobile spot check) | **Screenshots:** [`screenshots/3d-artist/`](./screenshots/3d-artist/) & [`screenshots/platforms/artstation-franktzeng.png`](./screenshots/platforms/artstation-franktzeng.png)

---

## Summary Comparison Matrix

| # | Artist & Specialty | Live URL | Ground / Theme | Typography (Computed) | Nav / IA | Media & Project Showcase | A11y / Mobile Flags | Screenshot |
|---|---|---|---|---|---|---|---|---|
| 1 | **Peter Tarka** — Commercial 3D Illustration & Art Direction | [petertarka.com](https://petertarka.com/) | Light neutral gallery `#f0f0f0` | `GT America` (`38px` H1, `21px` light H2, `16px` body) | Minimal top-right drawer (`Commercial Work 15`, `Personal Experiments 36`, `About`, `SuperRare`, rep agency + email) | 2-col 50/50 masonry serving compressed `.webm` looping videos (`Apple`, `Nike`, `Spotify`, `Google IO`, `EA`) via Next.js + headless WP | Missing `html[lang]`, 15 `<h1>`s, 2 empty icon buttons, no `prefers-reduced-motion` | [peter-tarka.png](./screenshots/3d-artist/peter-tarka.png) |
| 2 | **Cornelius Dämmrich** — Photorealistic CG Environments & Narrative | [corneliusdammrich.com](https://corneliusdammrich.com/) | Pure black `#000000` + vermilion `#ff3c00` | `pliant` (`15.4px` links) + `Poppins` / `Manrope` (`16px` body) | Fixed minimal bar (`WORK`, `ABOUT`, `SHOP` Gumroad, `CONTACT`, `LEGAL`) | Tight curation of 18 milestone CG projects (*Zero Parades*, *Heart Boy*, *Caliban*, *Menschenpark*, *6088AD*) — only 50 words on home | `prefers-reduced-motion: true`, all 4 landmarks; **Flags:** `h1Count: 0`, 36/36 images missing `alt` | [cornelius-dammrich.png](./screenshots/3d-artist/cornelius-dammrich.png) |
| 3 | **Filip Hodas** — Surreal 3D Artist (Pop Culture Dystopia) | [filiphodas.com](https://filiphodas.com/) | Light gallery neutral | `objektiv-mk3` (`35px` weight 800, `-0.7px` tracking) + `Open Sans` (`18px`) | Fixed 3-item nav (`Fine Art`, `Commercial`, `About`) | 7 named cohesive series (*Cartoon Fossils 1–2*, *Dead Memes*, *Pop Culture Dystopia I–III*, *Hypebeast Heritage*); WordPress + Semplice + GSAP (159 rules) | `missingAlt: 0` (rare win!), `prefers-reduced-motion: true`; **Flags:** `h1Count: 0`, `maximum-scale=1.0` | [filip-hodas.png](./screenshots/3d-artist/filip-hodas.png) |
| 4 | **David McLeod** — 3D Motion, Procedural & CGI Illustrator | [davidmcleod.com](https://www.davidmcleod.com/) | Neutral mid-grey `#d9d9d9` | `Poppins` (`19px` links, `-0.57px` tracking) + `Lato` | Ultra-minimal fixed bar (`DAVID McLEOD`, `About`, `Instagram`, `info@davidmcleod.com`) | Massive visual reel grid: **30 looping `<video>` embeds** + 51 images (*Grammys*, *Academy Awards*, *Apple Music*, *Nike VaporMax*, *Wacom*) | Strong a11y baseline: `Skip to Content`, all 4 landmarks, `missingAlt: 0`; **Flags:** `h1Count: 0`, no `prefers-reduced-motion` | [david-mcleod.png](./screenshots/3d-artist/david-mcleod.png) |
| 5 | **Vincent Schwenk** — 3D Motion & Commercial CGI Designer | [vincentschwenk.de](https://vincentschwenk.de/) | Full-bleed dark viewport over 3D renders | `Switzer` (`48px` H1 `-2.4px` tracking, `96px` H2 `-4.8px` tracking) + `Noto Sans Mono` | Architectural hairline HUD (`WORKS`, `ARCHIVES`, `PLAYGROUND`, `LEARN`, `ABOUT`, `CONTACT` + live `MUNICH` clock) | Numbered `01–04` hero reel switcher + background Vimeo & 6 native `<video>` loops; discipline tags (`3D MOTION / 3D DESIGN`, `COMMERCIAL`) | Zero mobile overflow on `390×844` (`sw=390`, `24px` mobile H1); **Flags:** 8/8 images missing `alt`, no `prefers-reduced-motion`, `12px` base body | [vincent-schwenk.png](./screenshots/3d-artist/vincent-schwenk.png) |
| 6 | **Eva Cremers** — Playful 3D Character Illustrator & Director | [evacremers.com](https://www.evacremers.com/) | Crisp white `#ffffff` + acid-lime `#d4ff63` + hot pink | `Swear Display` (`197.6px` H1 `-5.9px` tracking, `92.8px` H2) + `Helvetica Neue` | Fixed bar (`WORK`, `PLAY`, `CONTACT`, `LET'S WORK TOGETHER` lime pill CTA) | Bold statement hero (`"I SELL FUN."`) + staggered bright commercial cards (*O.P.I.*, *McDonald's*, *Meta*, *ON Running*) with `NEW!` and `CASE COMING SOON!` badges | `Skip to Content`, all 4 landmarks; **Flags:** 2 `<h1>`s, 26/28 images missing `alt`, no `prefers-reduced-motion` | [eva-cremers.png](./screenshots/3d-artist/eva-cremers.png) |
| 7 | **Arc Marumo** — Awwwards SOTD 3D/WebGL Interactive Artist | [arcmarumo.com](https://www.arcmarumo.com/) | Matte charcoal `#111111` + warm ivory `#fcf8ef` | `Neue Montreal` + custom `mono` (`12.2px` `-0.48px` tracking) + `bit` | Full-viewport CRT/VHS HUD (`HOME`, `PROFILE`, `NEWS WATCH`, `CONTACT`, live timecode, `B&W [OFF]` toggle) | 2 WebGL canvases with explicit keyboard cue: `"USE THE LEFT AND RIGHT ARROW KEYS TO MOVE BETWEEN PROJECTS, AND ENTER TO OPEN"` | All 4 landmarks, single `<h1>`, `prefers-reduced-motion: true`, explicit keyboard nav; **Flags:** `800px` locked viewport, 12px mono micro-text | [arc-marumo.png](./screenshots/3d-artist/arc-marumo.png) |
| 8 | **Lucas Zanotto** — 3D Kinetic Loop Artist & Brand Director | [lucaszanotto.com](https://www.lucaszanotto.com/) | Off-white `#fafafa` | Custom `Lucas Project Titles` + `halyard-display` + `pragmatica-web` | Fixed 3-item nav (`WORK`, `COLLABORATIONS`, `ABOUT`) + social icons | Clean chronological grid of 16 commercial & kinetic series (`PLAY & REPEAT - LISBON 2026`, `STARBUCKS 2026`, `HERMÈS 2022`, `LOOP SELECTION 2019-2024`) | `Skip to Content`, all 4 landmarks; **Flags:** `h1Count: 0`, 17/47 images missing `alt`, no `prefers-reduced-motion` | [lucas-zanotto.png](./screenshots/3d-artist/lucas-zanotto.png) |
| P | **ArtStation Platform Benchmark** (Frank Tzeng — Lead Character Artist, Naughty Dog) | [artstation.com/franktzeng](https://www.artstation.com/franktzeng) | Deep obsidian `#101014` (`#bebec2` ink) | `Inter` (`24px` weight 900 H1, `14px` body) | Standardized Epic/ArtStation top bar (`Gallery`, `Blogs`, `Jobs`, `Hire`) + Artist tabs (`Portfolio`, `Resume/About`) | Standardized square/masonry render grid expected by AAA game & VFX studios for wireframes, UV flats, Marmoset/UE viewport shots | **Access limitation:** Gallery grid gated behind an `hCaptcha` (`"One more step"`) challenge in automated browsing; shell/chrome audited without bypassing CAPTCHA | [artstation-franktzeng.png](./screenshots/platforms/artstation-franktzeng.png) |

---

## Deep Per-Portfolio Findings

### 1. Peter Tarka ([petertarka.com](https://petertarka.com/))
- **Visual Strategy:** Rejects heavy dark-mode cliché in favor of a calm `#f0f0f0` museum-grey backdrop that makes vibrant saturated commercial CGI pop.
- **Performance Architecture:** Serves compressed `.webm` short motion loops (`GME-05-10m.webm`, `Spotify-05-10m.webm`, `Apple-05-10m.webm`) from headless WordPress into a Next.js 2-column masonry grid (`640×640px` and `640×427px` aspect variations) — proving how commercial 3D sites stay silky without heavy WebGL overhead.
- **Commercial Signaling:** Explicitly separates **Commercial Work (15)** from **Personal Experiments (36)** and displays representation details (`H+ Creative`, phone, LA address) right inside the nav drawer alongside direct email.

### 2. Cornelius Dämmrich ([corneliusdammrich.com](https://corneliusdammrich.com/))
- **Visual Strategy:** Pure `#000` black canvas with electric vermilion (`#ff3c00`) hover accents — tailored to dark, atmospheric, cinematic CG environments.
- **Curatorial Discipline:** Only **50 words** on the homepage and ~18 landmark multi-month scenes (*Zero Parades*, *Caliban*, *Menschenpark*, *6088AD*), reinforcing the industry axiom: **curate by milestone project, never dump daily renders**.

### 3. Filip Hodas ([filiphodas.com](https://filiphodas.com/))
- **Visual Strategy:** Built with Semplice + GSAP (`159` animation/transition rules), using ultra-bold `objektiv-mk3` (`35px` weight 800) and a 26-word homepage divided cleanly into **Fine Art**, **Commercial**, and **About**.
- **Takeaway:** Grouping 3D work into cohesive **named series** (*Cartoon Fossils*, *Pop Culture Dystopia*) elevates an artist from "asset modeler" to "art director."

### 4. David McLeod ([davidmcleod.com](https://www.davidmcleod.com/))
- **Visual Strategy:** Neutral `#d9d9d9` grey canvas hosting **30 muted autoplay `<video>` loops** and 51 stills (`missingAlt: 0`!). Zero introductory fluff — top bar contains only name, `About`, `Instagram`, and `mailto:`.
- **Takeaway:** When work is motion-heavy (simulations, cloth, procedural materials), silent looping video cards immediately convey physics and shader quality far better than still thumbnails.

### 5. Vincent Schwenk ([vincentschwenk.de](https://vincentschwenk.de/))
- **Visual Strategy:** Full-bleed edge-to-edge 3D render hero overlaid with razor-thin architectural HUD hairlines (`01 02 03 04` reel switcher, live `MUNICH` time, `LIVE SHOW PT. 3 / 3D MOTION / 3D DESIGN`, `VIEW`).
- **Mobile Audit (`390×844`):** Reflows cleanly with zero horizontal overflow (`sw=390`), scaling H1 down from `48px` to `24px`, though `12px` mono labels and 12 small touch targets create mild mobile legibility friction.

### 6. Eva Cremers ([evacremers.com](https://www.evacremers.com/))
- **Visual Strategy:** Proof that 3D portfolios don't need sterile monochrome or brooding black: bright `#ffffff` gallery canvas, towering `Swear Display` editorial serif (`197.6px` `"I SELL FUN."`), acid-lime pill buttons (`LET'S WORK TOGETHER`), and `NEW!` / `CASE COMING SOON!` badges that communicate active commercial momentum.

### 7. Arc Marumo ([arcmarumo.com](https://www.arcmarumo.com/))
- **Visual Strategy:** Awwwards SOTD interactive Three.js CRT/VHS showcase on `#111` charcoal. Unlike `bruno-simon.com`, Arc explicitly instructs keyboard users (`LEFT/RIGHT ARROW KEYS` + `ENTER`), includes all 4 HTML landmarks, and respects `prefers-reduced-motion: true` plus an optional `B&W [OFF]` mode toggle.

### 8. Lucas Zanotto ([lucaszanotto.com](https://www.lucaszanotto.com/))
- **Visual Strategy:** Ultra-clean `#fafafa` gallery grid with 3 top links (`WORK`, `COLLABORATIONS`, `ABOUT`) and crisp year-stamped series titles (`STARBUCKS 2026`, `HERMÈS 2022`, `LOOP SELECTION 2019 - 2024`), demonstrating timeless archival restraint.

---

## Recruiter & Art Director Expectations (3D Art)
1. **Two Distinct Audiences = Two Required Proof Layers:**
   - **Game / VFX Studio Leads (ArtStation standard):** Demand technical production proof — **wireframes / topology close-ups, UV & texel-density flats, PBR texture maps (Albedo / Roughness / Normal), polycount / triangle budgets, and real-time engine screenshots (Unreal Engine 5 / Marmoset Toolbag)** plus a 30–60s turntable/showreel.
   - **Commercial Brands / Agencies (Independent / Awwwards standard):** Judge **art direction, lighting/look-dev, cohesive series storytelling, looping motion quality, and commercial client credits**.
2. **State Your Specialty & Pipeline Immediately:** Recruiters want to know within 3 seconds whether you are a *Character Artist*, *Environment Artist*, *Look-Dev/Lighting Artist*, or *3D Motion Generalist* — and your exact software stack (`Blender`, `Houdini`, `Cinema 4D`, `ZBrush`, `Substance 3D`, `Unreal Engine 5`, `Octane/Redshift`).
3. **Neutral Surfaces Protect Color Grading:** 7 of 8 audited sites use pure black (`#000`), matte charcoal (`#111`), gallery grey (`#d9d9d9` / `#f0f0f0`), or pure white (`#fff`/`#fafafa`) so the UI never competes with lighting and color grading in renders.
4. **Performance & Motion Discipline:** Use compressed looping video (`.webm`/`.mp4`) or static high-res stills with optional clay/wireframe toggle — and **always** honor `prefers-reduced-motion` (missing on 5 of 8 audited 3D sites!) and write descriptive `alt` text (missing on 87/178 images across the 8 independent sites).
