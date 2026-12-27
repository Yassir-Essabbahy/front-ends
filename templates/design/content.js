/**
 * Editable Portfolio & CV Content — No build step required.
 * Edit the text, links, and image paths below, save, and reload index.html or cv.html from disk.
 */
window.PORTFOLIO_CONTENT = {
  profile: {
    wordmark: "Maren Koster",
    role: "Graphic & Interface Designer",
    location: "Basel, Switzerland",
    availability: "Available for identity and interface projects",
    lead:
      "I design visual identities and interfaces, from concert hall signage to train timetables.",
    practiceHeading: "One typographic discipline across paper, signage, and screens",
    practiceBody:
      "This portfolio pairs graphic identity concepts for print and signage with responsive web interface studies built on shared grid proportions, measured WCAG 2.1 contrast tokens, and zero-dependency HTML/CSS.",
    email: "maren@koster-design.example.com",
    website: "koster-design.example.com",
    disclosure:
      "Illustrative sample portfolio for ThePortfolio.cv. Maren Koster, all concept projects, and example.com addresses are fictional demonstrations—no real client work, NDAs, or employment history are claimed.",
    heroArtwork: {
      src: "assets/img/hero-klangbau.webp",
      alt: "Klangbau Basel concept identity application: F4 Swiss offset poster in paper white, dense black, ultramarine, and citrus alongside an anodized cobalt hall wayfinding sign, a matte black 12-inch vinyl sleeve, and a citrus season pass.",
      caption:
        "Klangbau Basel (concept study) — F4 poster, Saal 2 wayfinding plate, 12-inch LP sleeve, and season pass.",
      spec: "Two spot colors (ultramarine and citrus) plus black on paper white"
    }
  },

  capabilities: [
    {
      area: "Visual Identity & Print",
      scope: "Asymmetric Swiss grids, bilingual poster hierarchy, booklet spreads, and coordinated spot-color palettes."
    },
    {
      area: "Digital Product UI",
      scope: "Responsive timetable and reading layouts, calculated high-contrast color tokens, and keyboard-first flows."
    },
    {
      area: "Systems & Specifications",
      scope: "Self-contained HTML/CSS prototypes, tabular data typography, and inspectable visual decision comparisons."
    }
  ],

  studies: {
    klangbau: {
      id: "klangbau",
      title: "Klangbau Basel",
      subtitle: "Concept identity for an acoustic pavilion: poster grid, signage, booklet spread, and tickets",
      discipline: "Graphic Identity & Spatial Print",
      year: "2026",
      context: "Concept study · Cultural venue identity",
      brief:
        "Concept brief: design one unified typographic identity for a fictional Basel acoustic hall that scales coherently across an F4 street poster, a directional hall sign, a 12-inch vinyl sleeve, a pocket program spread, and hall-coded tickets using a tight palette of two spot colors plus black.",
      responsibility:
        "Concept direction and sole execution of the typographic hierarchy, asymmetric 6-column poster grid, palette of two spot colors plus black (dense black, ultramarine, citrus), hall wayfinding plate, booklet spread, and ticket architecture shown here.",
      applicationPlate: {
        src: "assets/img/klangbau-physical.webp",
        alt: "Klangbau Basel concept print applications: an open pocket program booklet showing October to November concert listings and an acoustic seating zone diagram beside three perforated concert tickets in ultramarine, citrus, and paper white.",
        caption:
          "Concept booklet spread (110 × 175 mm proportions) paired with hall-coded ticket formats.",
        spec: "Saal 1 (Ultramarine) · Saal 2 (Citrus) · Atelier (Paper White)"
      },
      iterations: [
        {
          id: "kb-draft-a",
          label: "Draft A: Centered 4-Ink",
          heading: "Symmetrical hierarchy flattened dates and room labels",
          summary:
            "The opening draft centered every line and used four muted hues. The 46 px medium title sat close to the 15 px subtitle, while dates, ensembles, and hall names merged into single centered strings.",
          image: "assets/img/klangbau-before.webp",
          alt: "Draft A poster comparison showing a centered symmetrical layout in four muted hues with inline dates and four CMYK swatches.",
          note: "Observation: four colors and centered text obscured quick date-to-hall scanning."
        },
        {
          id: "kb-draft-b",
          label: "Draft B: Heavy Band",
          heading: "Higher title weight, crowded reversed schedule block",
          summary:
            "The second draft introduced dense black Archivo display type above a solid ultramarine field. Headline dominance improved immediately, but white schedule rows lacked column separation and left minimal paper margin.",
          image: "assets/img/klangbau-iter2.webp",
          alt: "Draft B poster comparison featuring a black top band and solid ultramarine bottom block where white schedule text runs together without columns.",
          note: "Next step: return the schedule to open paper white and isolate season metadata in a side rail."
        },
        {
          id: "kb-final",
          label: "Revised: Asymmetric Grid",
          heading: "Citrus structural rail with open paper-white ledger",
          summary:
            "Moving season dates into a left citrus rail freed the paper-white sheet for 92 px dense black display type and a three-column timetable ledger, separating date, ensemble, and hall into aligned vertical tracks.",
          image: "assets/img/klangbau-after.webp",
          alt: "Revised Klangbau concept poster featuring a left citrus rail, dense black stacked title, ultramarine acoustic bar chart, and clean three-column concert timetable.",
          note: "Applied consistently across the poster, Saal 2 sign, LP sleeve, booklet spread, and tickets."
        }
      ],
      comparison: {
        heading: "Visual decision: Replacing a centered 4-ink layout with an asymmetric three-color grid",
        description:
          "Drag the divider or select a preset to compare Draft A (centered four-color draft) directly against the revised asymmetric concept.",
        beforeLabel: "Draft A — Centered 4-Ink",
        afterLabel: "Revised — Asymmetric Concept",
        beforeImage: "assets/img/klangbau-before.webp",
        beforeAlt: "Before view: centered Klangbau poster draft with four muted colors and inline schedule.",
        afterImage: "assets/img/klangbau-after.webp",
        afterAlt: "After view: revised asymmetric Klangbau poster with citrus rail, dense black display type, and three-column schedule.",
        points: [
          {
            aspect: "Headline scale & contrast",
            before: "46 px medium blue title (#263A5E) close to 15 px subtitle",
            after: "92 px dense black Archivo (#0E0F12) at 18.2:1 on #FAF9F5"
          },
          {
            aspect: "Color discipline",
            before: "Four muted process hues plus grey body copy",
            after: "Two spot colors and black: #0E0F12, #1434CB, and #D9F23B"
          },
          {
            aspect: "Schedule alignment",
            before: "Dates, ensembles, and halls combined in centered lines",
            after: "Three-column ledger separating date, ensemble, and hall"
          }
        ]
      },
      outcomes: [
        {
          metric: "Two spots + black",
          detail: "Consolidated Draft A's four muted hues into dense black (#0E0F12), ultramarine (#1434CB), and citrus (#D9F23B) across all 5 shown applications."
        },
        {
          metric: "18.2:1 & 15.3:1",
          detail: "Calculated WCAG 2.1 contrast for #0E0F12 on #FAF9F5 paper (18.2:1), #0E0F12 on #D9F23B citrus (15.3:1), and #1434CB on #FFFFFF (8.8:1)."
        },
        {
          metric: "3-column ledger",
          detail: "Replaced centered inline strings with an offset citrus rail and fixed date, ensemble, and hall columns aligned across poster and booklet."
        }
      ]
    },

    meridian: {
      id: "meridian",
      title: "Meridian Rail Planner",
      subtitle: "Concept interface for cross-border timetables and single-screen mobile transfers",
      discipline: "Digital Product UI & Responsive Layout",
      year: "2026",
      context: "Concept study · Transit interface",
      brief:
        "Concept brief: design a regional rail planner pairing a 1440 px desktop timetable with a 360 px mobile live transfer view so a three-leg journey, platform numbers, and tight transfer alert stay visible above the fold with WCAG AA/AAA text contrast.",
      responsibility:
        "Concept architecture and visual design of the 1440 px desktop planner, 360 px mobile single-screen itinerary, high-contrast color token pairs, tabular time alignment, and transfer alert pattern shown here.",
      applicationPlate: {
        src: "assets/img/meridian-responsive.webp",
        alt: "Meridian Rail Planner responsive concept pairing a 1440 px desktop timetable showing Basel SBB to Brig departures with a 360 px mobile live transfer view displaying a 5-minute Bern transfer in high-contrast citrus.",
        caption:
          "Paired desktop timetable layout (1440 px frame) and single-screen mobile transfer view (360 px frame).",
        spec: "Calculated contrast 8.0:1–18.2:1 · 48 px control height"
      },
      iterations: [
        {
          id: "mr-iter-1",
          label: "Draft A: Table Mirror",
          heading: "Wide timetable columns clipped past the 360 px edge",
          summary:
            "Copying desktop timetable columns into a mobile table created 520 px of horizontal width inside a 360 px viewport, clipping platform numbers and transfer notes off-screen while keeping row heights at 26 px.",
          image: "assets/img/meridian-iter1.webp",
          alt: "Draft A mobile mockup showing a wide HTML timetable table overflowing past the right edge of a 360 px phone viewport.",
          note: "Observation: horizontal overflow hides the exact columns commuters need first."
        },
        {
          id: "mr-iter-2",
          label: "Draft B: Card Stack",
          heading: "Padded cards pushed leg two and CTA below the fold",
          summary:
            "Separating each leg into shadowed white cards removed horizontal overflow, but vertical padding clipped leg 2 details below 640 px, left secondary metadata at 3.1:1 (#8B93A3 on #FFFFFF), and marked tight transfers with only an 8 px red dot.",
          image: "assets/img/meridian-before.webp",
          alt: "Draft B mobile mockup showing shadowed journey cards with muted grey text and leg two clipped below the 640 px screen fold.",
          note: "Observation: 3.1:1 metadata falls below WCAG AA (4.5:1) and relies on hue alone for alerts."
        },
        {
          id: "mr-final",
          label: "Revised: Proportional Rail",
          heading: "All three legs and primary action fit in one mobile screen",
          summary:
            "Removing nested card chrome in favor of a hairline tabular ledger fits departure, transfer alert, arrival, and the 48 px ticket button inside one mobile screen, with explicit citrus-and-black transfer text at 15.3:1 contrast.",
          image: "assets/img/meridian-after.webp",
          alt: "Revised Meridian mobile concept fitting Basel SBB departure, Bern 5-minute transfer alert in citrus, and Brig arrival inside a single screen with 48 px buttons.",
          note: "Raises filter pills and primary action to 48 px height and keeps all text >= 8.0:1."
        }
      ],
      comparison: {
        heading: "Visual decision: Compressing a 3-leg mobile transfer into one high-contrast screen",
        description:
          "Compare the earlier padded card stack against the revised proportional timeline to inspect contrast, fold visibility, and control height.",
        beforeLabel: "Before — Padded Card Stack",
        afterLabel: "Revised — Proportional Timeline",
        beforeImage: "assets/img/meridian-before.webp",
        beforeAlt: "Before mobile UI: padded cards pushing second train leg below the fold with 3.1:1 grey text and an 8 px red dot.",
        afterImage: "assets/img/meridian-after.webp",
        afterAlt: "Revised mobile UI: single-screen tabular timetable with 8.0:1–18.2:1 text contrast, 48 px controls, and explicit citrus transfer banner.",
        points: [
          {
            aspect: "Single-screen fit",
            before: "Padded cards clip leg 2 details and primary button below fold",
            after: "Departure, Bern transfer alert, arrival, and CTA fit on one screen"
          },
          {
            aspect: "Calculated text contrast",
            before: "3.1:1 secondary text (#8B93A3 on #FFFFFF) — below 4.5:1 AA",
            after: "18.2:1 primary (#0E0F12), 8.0:1 secondary (#4A4D57), 15.3:1 on citrus"
          },
          {
            aspect: "Transfer indicator & targets",
            before: "Hue-only 8 px red dot and 26 px filter pills",
            after: "Explicit text + time + track block and 48 px tall controls"
          }
        ]
      },
      outcomes: [
        {
          metric: "Single-screen fit",
          detail: "Removed nested card padding so all 3 journey segments, platform pills, and the primary track button fit inside one mobile viewport."
        },
        {
          metric: "8.0:1–18.2:1 text",
          detail: "Raised muted 3.1:1 grey metadata (#8B93A3 on #FFFFFF) to calculated WCAG AAA ratios across paper, ultramarine, and citrus surfaces."
        },
        {
          metric: "48 × 48 px targets",
          detail: "Increased filter controls from 26 px pills to 48 px buttons and replaced a hue-only 8 px dot with explicit text + track transfer guidance."
        }
      ]
    }
  },

  indexProjects: [
    {
      id: "klangbau",
      title: "Klangbau Basel",
      category: "Graphic Identity",
      year: "2026",
      deliverables: "Concept poster, wayfinding plate, LP sleeve, booklet spread",
      summary:
        "Two spot colors plus black in an asymmetric identity and wayfinding concept for a fictional Basel acoustic pavilion.",
      image: "assets/img/hero-klangbau.webp",
      alt: "Klangbau Basel concept poster, cobalt hall wayfinding plate, vinyl sleeve, and citrus pass.",
      studyAnchor: "#study-klangbau",
      actionLabel: "Jump to full study"
    },
    {
      id: "meridian",
      title: "Meridian Rail Planner",
      category: "Digital UI",
      year: "2026",
      deliverables: "Desktop & mobile UI concept, contrast token pairs",
      summary:
        "High-contrast regional rail planner concept keeping tight platform transfers visible on a single 360 px screen.",
      image: "assets/img/meridian-responsive.webp",
      alt: "Meridian Rail Planner desktop timetable and mobile live transfer pass concept.",
      studyAnchor: "#study-meridian",
      actionLabel: "Jump to full study"
    },
    {
      id: "soli-press",
      title: "Soli Press Monograph Series",
      category: "Editorial & Type",
      year: "2025",
      deliverables: "Book cover system concept, color-coded volume spines",
      summary:
        "Three-volume architectural monograph cover concept built on a shared typographic grid and contrasting spine inks.",
      image: "assets/img/archive-soli.webp",
      alt: "Three Soli Press concept monograph covers titled Concrete & Light, Timber Spans, and Civic Courtyards in paper white, ultramarine, and dense black.",
      specs: "170 × 240 mm concept proportions · Swiss binding study · Illustrative sample"
    },
    {
      id: "nordhavn",
      title: "Nordhavn Ferry Signage",
      category: "Graphic Identity",
      year: "2025",
      deliverables: "Departure monolith concept, tabular route codes",
      summary:
        "High-contrast harbor terminal departure sign concept pairing ultramarine pier markers with color-coded route badges.",
      image: "assets/img/archive-nordhavn.webp",
      alt: "Nordhavn Terminal Pier B4 concept wayfinding sign showing electric ferry routes F1, F2, and F4 in ultramarine, citrus, and black.",
      specs: "Enamel sign concept · Tabular route numerals · Illustrative sample"
    },
    {
      id: "klima-atlas",
      title: "Klima Atlas Web Reader",
      category: "Digital UI",
      year: "2025",
      deliverables: "Editorial web reader concept, bar-series layout",
      summary:
        "Long-form data reading interface concept pairing a 64-character editorial column with a clean 12-bar elevation chart.",
      image: "assets/img/archive-klima.webp",
      alt: "Klima Atlas desktop web reader concept pairing a left reading column with a 12-bar mass balance elevation chart.",
      specs: "64 ch editorial measure · Illustrative data bars · Illustrative sample"
    },
    {
      id: "atelier-brugg",
      title: "Atelier Brugg Specimen",
      category: "Editorial & Type",
      year: "2024",
      deliverables: "A2 folding broadsheet concept, optical tracking sheet",
      summary:
        "Broadsheet type specimen concept demonstrating Archivo Black display scale, negative tracking, and tabular numerals.",
      image: "assets/img/archive-brugg.webp",
      alt: "Atelier Brugg A2 folding type specimen concept showing monumental Aa 900 typography on paper white against ultramarine.",
      specs: "A2 broadsheet concept · 2-ink overprint palette · Illustrative sample"
    }
  ],

  specimen: {
    heading: "Typographic & ink specification",
    description:
      "Every color pair on this page is verified with WCAG 2.1 relative luminance math, paired with self-hosted Open Font License typefaces and a 12-column Swiss grid.",
    swatches: [
      {
        name: "Paper White",
        hex: "#F7F6F2",
        role: "Primary sheet ground",
        contrast: "17.7:1 with Dense Black",
        sampleBg: "#F7F6F2",
        sampleInk: "#0E0F12"
      },
      {
        name: "Dense Black",
        hex: "#0E0F12",
        role: "Wordmark, display & body ink",
        contrast: "17.7:1 on Paper White",
        sampleBg: "#0E0F12",
        sampleInk: "#F7F6F2"
      },
      {
        name: "Ultramarine",
        hex: "#1434CB",
        role: "Active states, links & spatial ink",
        contrast: "8.8:1 with White (8.1:1 on Paper)",
        sampleBg: "#1434CB",
        sampleInk: "#FFFFFF"
      },
      {
        name: "Citrus",
        hex: "#D9F23B",
        role: "Structural rails & transfer alerts",
        contrast: "15.3:1 with Dense Black",
        sampleBg: "#D9F23B",
        sampleInk: "#0E0F12"
      }
    ]
  },

  cv: {
    title: "Demo Curriculum Vitae — Maren Koster (Illustrative Template)",
    summary:
      "Graphic and interface designer based in Basel. I use type, spacing and color to help people find their way through public buildings and transport networks.",
    experience: [
      {
        period: "Concept Study",
        section: "study-klangbau",
        role: "Klangbau Basel — Visual Identity & Spatial Print",
        org: "Self-directed identity study",
        points: [
          "Consolidated a four-hue centered poster draft into a three-color asymmetric 6-column grid (#0E0F12, #1434CB, #D9F23B).",
          "Extended the grid across five coordinated visual plates: F4 poster, hall wayfinding plate, LP sleeve, booklet spread, and ticket trio.",
          "Verified 18.2:1 headline contrast on paper (#FAF9F5) and 15.3:1 dense black on citrus."
        ]
      },
      {
        period: "Concept Study",
        section: "study-meridian",
        role: "Meridian Rail Planner — Digital UI & Responsive Layout",
        org: "Self-directed interface study",
        points: [
          "Replaced overflowing mobile tables and clipped stacked cards with a single-screen tabular transfer itinerary.",
          "Raised secondary metadata from 3.1:1 (#8B93A3 on #FFFFFF) to 8.0:1–18.2:1 calculated WCAG AAA text contrast.",
          "Standardized 48 × 48 px interactive control heights and text-plus-color transfer alerts."
        ]
      }
    ],
    education: [],
    disciplines: [
      "Asymmetric Swiss grids & poster typography",
      "Editorial layouts & wayfinding signage concepts",
      "Responsive web UI & WCAG 2.1 contrast auditing",
      "Semantic HTML, CSS layout systems & vanilla JS prototyping"
    ],
    tools: [
      "Figma (interface layout & components)",
      "Print grid & vector artwork tooling",
      "HTML5 / CSS3 / Vanilla JavaScript",
      "WCAG 2.1 luminance contrast verification"
    ],
    languages: [
      "German (Sample)",
      "English (Sample)",
      "French (Sample)"
    ]
  }
};
