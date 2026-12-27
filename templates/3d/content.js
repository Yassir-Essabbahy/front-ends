/* ==========================================================================
   Maren Solberg — 3D Industrial Design Portfolio Content
   Edit values below in any plain text editor. No build step required.
   All profile names, contact details (example.com), and exhibition dates are
   fictional illustrative sample data for ThePortfolio.cv.
   ========================================================================== */

window.PORTFOLIO_CONTENT = {
  persona: {
    name: "Maren Solberg",
    role: "Industrial 3D & Look-Dev Artist",
    shortRole: "Industrial 3D",
    location: "Aarhus, Denmark",
    availability: "Available for product visualization & look-dev commissions",
    email: "maren.solberg@example.com",
    website: "https://maren-solberg.example.com",
    headline: "Industrial 3D & Surface Design",
    intro:
      "I modeled, shaded and lit these three objects in Blender. Rotate the speaker to see how the light follows each bevel, then switch to wireframe to inspect the mesh.",
    bio:
      "Trained in industrial form development and studio photography, Maren builds clean subdivision and bevel-weighted 3D assets for hardware teams, acoustic makers, and architectural exhibitions. Her pipeline prioritizes quad-dominant geometry, physically measured shader calibration, and lighting rigs that hold up from wide gallery framing down to machined fasteners.",
    sampleDisclosure:
      "Illustrative sample portfolio for ThePortfolio.cv. Maren Solberg is a fictional persona and maren.solberg@example.com is a placeholder address. All 3D models, materials, renders, and mesh metrics shown here are original Blender 4.5.12 LTS production assets created for this template."
  },

  heroPiece: {
    id: "kestrel-04",
    title: "Kestrel-04 Acoustic Monolith",
    subtitle: "Desktop speaker concept with a brass volume dial",
    year: "2026",
    staticBeauty: "assets/kestrel/hero-beauty.webp",
    frameCount: 24,
    passes: [
      {
        id: "beauty",
        label: "Beauty",
        swatch: "#C62B14",
        summary: "Final Cycles PBR render under three-point architectural daylight on honed warm limestone.",
        basePath: "assets/kestrel/beauty/"
      },
      {
        id: "material",
        label: "Material",
        swatch: "#3C3936",
        summary: "Calibrated dark-neutral Look-Dev studio with 100% chrome, 18% grey, and lacquer reference spheres.",
        basePath: "assets/kestrel/material/"
      },
      {
        id: "clay",
        label: "Clay",
        swatch: "#CFC8BC",
        summary: "Matte studio plaster override with Cycles ambient occlusion to verify bevel continuity and silhouette.",
        basePath: "assets/kestrel/clay/"
      },
      {
        id: "wire",
        label: "Wireframe",
        swatch: "#262320",
        summary: "True evaluated quad-dominant topology rendered directly over matte clay without forced triangulation.",
        basePath: "assets/kestrel/wire/"
      }
    ],
    narrative:
      "Conceived as a single cast-aluminum sculptural volume, Kestrel-04 transitions seamlessly from a circular parabolic acoustic horn into a canted superelliptical shell. The saturated vermilion clearcoat carries subtle micro-peel roughness so softbox highlights roll gently across the chamfered lip, contrasting with bead-blasted basalt aluminum, brushed Grade-5 titanium, and a 72-flute knurled brass attenuator.",
    decisions: [
      {
        title: "Concentric horn-to-shell topology",
        detail:
          "Lofted around the acoustic axis with 64 radial divisions so loop flow holds tension cleanly across the circular throat and superelliptical outer wall without pinching."
      },
      {
        title: "Real modeled mechanical micro-detail",
        detail:
          "All 36 curved diffuser vanes, 72 rotary dial knurling flutes, 15 rear heatsink fins, and 6 flush-angled horn fasteners are true geometry rather than normal-map shortcuts."
      },
      {
        title: "Dual-layer satin-gloss vermilion lacquer",
        detail:
          "Principled BSDF base paired with 0.65 clearcoat weight and high-frequency procedural micro-bump to replicate kiln-cured industrial lacquer under AgX tone mapping."
      }
    ],
    specs: [
      { label: "Triangles (Evaluated)", value: "31,210" },
      { label: "Polygons / Quad Ratio", value: "15,061 · 99.7% quads" },
      { label: "Modeled Sub-Assemblies", value: "53 separate meshes" },
      { label: "DCC & Renderer", value: "Blender 4.5.12 LTS · Cycles OPTIX" },
      { label: "Camera & Framing", value: "75 mm · f/8.0 · AgX Punchy" },
      { label: "Turntable Capture", value: "24 angles (15° step) × 4 passes" }
    ],
    details: [
      {
        id: "detail-dial",
        src: "assets/kestrel/detail-dial.webp",
        title: "Knurled C360 Brass Attenuator & Smoked Viewport",
        caption:
          "100 mm macro plate inspecting the 72-flute turned brass crown, inlaid vermilion index bar, tactile titanium micro-switches, and copper inductor ribs beneath smoked optical glass.",
        alt: "Macro Blender Cycles render of the Kestrel-04 top control deck showing the knurled brass rotary dial with vermilion index inlay, three titanium micro-switches, and copper coils visible through smoked glass."
      },
      {
        id: "detail-horn",
        src: "assets/kestrel/detail-horn.webp",
        title: "Parabolic Waveguide & Phase-Plug Assembly",
        caption:
          "92 mm close-up into the vermilion acoustic throat: 36 twisted basalt diffuser vanes, turned Grade-5 titanium phase-plug dome with anisotropic reflections, and flush-seated bezel bolts.",
        alt: "Close-up Blender Cycles render of the Kestrel-04 parabolic vermilion acoustic horn, 36 radial dark diffuser vanes, brushed titanium phase-plug bullet dome, and flush hex fasteners."
      }
    ]
  },

  materialsBoard: {
    title: "Physically Based Material Calibration",
    intro:
      "Before lighting Kestrel-04 on its exhibition plinth, all four primary surface shaders are validated side by side on concave milled test pucks under identical studio softboxes.",
    image: "assets/kestrel/pbr-sheet.webp",
    imageAlt:
      "Blender Cycles studio render of four concave beveled industrial material sample pucks resting on warm stone: saturated vermilion lacquer, brushed titanium, machined brass, and bead-blasted dark basalt aluminum.",
    swatches: [
      {
        id: "vermilion",
        name: "Vermilion Cast Lacquer",
        role: "Monocoque acoustic shell",
        colorHex: "#D12910",
        metrics: [
          { label: "Linear Base RGB", value: "0.64, 0.022, 0.005" },
          { label: "Metallic / Roughness", value: "0.05 · 0.24–0.32" },
          { label: "Coat Weight / Roughness", value: "0.65 · 0.14 (IOR 1.52)" },
          { label: "Surface Micro-Detail", value: "340× procedural orange-peel bump" }
        ],
        note: "Tuned under AgX Punchy so specular roll-off keeps deep vermilion saturation instead of bleaching to orange."
      },
      {
        id: "titanium",
        name: "Brushed Grade-5 Titanium",
        role: "Phase plug, fasteners & collar trim",
        colorHex: "#A8A39B",
        metrics: [
          { label: "Linear Base RGB", value: "0.64, 0.62, 0.59" },
          { label: "Metallic / Roughness", value: "0.96 · 0.22" },
          { label: "Anisotropy", value: "0.65 radial lathe brush" },
          { label: "Surface Micro-Detail", value: "40:1 stretched noise micro-grooves" }
        ],
        note: "Anisotropic roughness stretches specular highlights cleanly across the turned phase-plug cone."
      },
      {
        id: "brass",
        name: "Knurled C360 Brass",
        role: "Rotary attenuator, terminals & feet",
        colorHex: "#C7974B",
        metrics: [
          { label: "Linear Base RGB", value: "0.76, 0.55, 0.24" },
          { label: "Metallic / Roughness", value: "0.98 · 0.20" },
          { label: "Anisotropy", value: "0.45 fine turned finish" },
          { label: "Surface Micro-Detail", value: "320× subtle CNC machining grain" }
        ],
        note: "Warm bare alloy warms the top silhouette and anchors the base isolation feet against honed limestone."
      },
      {
        id: "basalt",
        name: "Basalt Bead-Blasted Aluminum",
        role: "Base chassis, control deck & heatsink",
        colorHex: "#242220",
        metrics: [
          { label: "Linear Base RGB", value: "0.045, 0.043, 0.041" },
          { label: "Metallic / Roughness", value: "0.88 · 0.36" },
          { label: "Coat / Clearcoat", value: "0.00 matte anodized" },
          { label: "Surface Micro-Detail", value: "550× fine bead-blast micro-bump" }
        ],
        note: "High-roughness metallic scatter absorbs stray glare around the horn cavity and grounds the vermilion body."
      }
    ]
  },

  secondaryPieces: {
    vesper: {
      id: "vesper-02",
      title: "Vesper-02 Optical Rangefinder",
      subtitle: "Precision handheld optical instrument & coated glass study",
      year: "2026",
      summary:
        "Shifting from monumental acoustic hardware to pocket-scale optics, Vesper-02 pairs raw brushed magnesium top and bottom plates with matte vulcanite elastomer grip, a 9-blade recessed mechanical iris, anti-reflective coated lens optics, and a single vermilion anodized shutter collar.",
      macroSrc: "assets/vesper/macro.webp",
      macroAlt: "Macro Blender Cycles render of the Vesper-02 lens barrel, coated emerald-tinted optical front glass, knurled black focus ring, and vermilion shutter release collar.",
      passes: [
        { id: "beauty", label: "Beauty", src: "assets/vesper/beauty.webp", alt: "Vesper-02 optical rangefinder beauty render on dark basalt stone showing brushed magnesium plates, vulcanite wrap, coated glass lens barrel, and vermilion shutter collar." },
        { id: "material", label: "Material", src: "assets/vesper/material.webp", alt: "Vesper-02 Look-Dev material calibration view with chrome and 18-percent grey reference spheres on the dark basalt plinth." },
        { id: "clay", label: "Clay", src: "assets/vesper/clay.webp", alt: "Vesper-02 matte ambient-occlusion clay render revealing chassis bevels, lens barrel steps, and knurled speed dial." },
        { id: "wire", label: "Wireframe", src: "assets/vesper/wire.webp", alt: "Vesper-02 clean quad-dominant wireframe topology render over matte clay." }
      ],
      specs: [
        { label: "Triangles (Evaluated)", value: "11,302" },
        { label: "Polygons / Quad Ratio", value: "5,233 · 98.9% quads" },
        { label: "Modeled Parts", value: "28 optical & chassis meshes" },
        { label: "Optics Shader", value: "IOR 1.62 glass · emerald AR coat" },
        { label: "Camera & Lighting", value: "65 mm · f/6.3 · Dark basalt alcove" }
      ],
      decisions: [
        "Constructed the stadium-profile body from uniform arc-and-flat perimeter divisions so edge bevels stay identical along straight walls and semicircular ends.",
        "Modeled 9 overlapping matte aperture iris blades physically behind the curved glass element so off-axis reflections reveal genuine optical depth."
      ]
    },
    silo: {
      id: "silo-09",
      title: "Silo-09 Ceramic Acoustic Vessel",
      subtitle: "Organic subdivision fluting & glazed stoneware look-dev study",
      year: "2025",
      summary:
        "An exhibition material contrast to machined aluminum: a slip-cast fluted unglazed stoneware resonator cut on an architectural bias and encircled by a tilted solid brass tuning collar.",
      passes: [
        { id: "beauty", label: "Beauty", src: "assets/silo/beauty.webp", alt: "Silo-09 fluted unglazed warm stoneware ceramic vessel with diagonally sliced acoustic mouth and tilted solid brass waist collar on warm stone." },
        { id: "clay", label: "Clay", src: "assets/silo/clay.webp", alt: "Silo-09 matte studio clay render showing 24 vertical architectural flutes fading cleanly into the foot and biased lip." },
        { id: "wire", label: "Wireframe", src: "assets/silo/wire.webp", alt: "Silo-09 subdivision wireframe render showing 96 radial edge loops flowing smoothly across the 24 flutes." }
      ],
      specs: [
        { label: "Triangles (Evaluated)", value: "14,208" },
        { label: "Polygons / Quad Ratio", value: "7,104 · 100.0% quads" },
        { label: "Flute Topology", value: "96 radial loops (4 quads per flute)" },
        { label: "Surface Shaders", value: "Voronoi raw stoneware + turned brass" },
        { label: "Camera & Lighting", value: "68 mm · f/8.0 · Warm stone cyc" }
      ]
    }
  },

  pipeline: {
    title: "Production Pipeline & Studio Decisions",
    intro:
      "Every scene in this exhibition is authored procedurally and modeled cleanly in Blender 4.5.12 LTS, prioritizing inspectable topology and fast-loading static beauty plates ahead of live viewports.",
    stages: [
      {
        stage: "Proportion & Silhouette Blockout",
        summary: "Establish primary massing against physical studio scale (millimeters) and a fixed telephoto lens (65–85 mm) before adding secondary hardware."
      },
      {
        stage: "Clean Quad & Bevel-Weight Modeling",
        summary: "Use predominantly quad topology with non-destructive angle-limited bevels and subdivision level 1 so wireframe passes stay legible and production-ready."
      },
      {
        stage: "Physically Based Look-Dev",
        summary: "Author procedural micro-textures (powder-coat orange peel, radial lathe anisotropy, vulcanite grain) verified on 18% grey and mirror-chrome calibration spheres."
      },
      {
        stage: "Lighting, Turntable & Pass Delivery",
        summary: "Render curved infinity cycloramas with AgX Punchy color management across synchronized Beauty, Material, Clay, and Wireframe passes optimized to WebP."
      }
    ],
    stack: [
      { category: "Primary 3D & Modeling", tools: "Blender 4.5 LTS · BMesh & Sub-D Hard-Surface · Bevel-Weight Workflows" },
      { category: "Rendering & Color", tools: "Cycles OPTIX · OpenImageDenoise · AgX View Transform · Studio Softbox Rigs" },
      { category: "Look-Dev & Shading", tools: "Principled BSDF · Procedural Micro-Displacement · Chrome/Grey Calibration" },
      { category: "Web & Turntable Delivery", tools: "Static Priority Beauty Plates · 24-Angle WebP Turntables · Zero-WebGL Overhead" }
    ]
  },

  cv: {
    title: "Curriculum Vitae — Maren Solberg",
    subtitle: "Industrial 3D & Look-Dev Artist (Illustrative Sample Profile)",
    summary:
      "Independent 3D artist specializing in hard-surface industrial hardware modeling, acoustic and optical product visualization, and physically based Cycles look-development.",
    experience: [
      {
        period: "2024 – Present",
        role: "Independent 3D Industrial & Look-Dev Artist",
        organization: "Solberg Form Studio (Illustrative Practice)",
        location: "Aarhus, Denmark",
        points: [
          "Author high-precision hard-surface product models, material calibration boards, and 360-degree multi-pass turntables in Blender Cycles.",
          "Deliver clean quad-dominant meshes with Beauty, Look-Dev, AO Clay, and Wireframe breakdowns for industrial design reviews and launch imagery."
        ]
      },
      {
        period: "2021 – 2024",
        role: "3D Product Visualization Specialist",
        organization: "Nordic Acoustic Workshop (Illustrative Sample)",
        location: "Copenhagen, Denmark",
        points: [
          "Built modular studio lighting rigs and procedural metal, anodized aluminum, and ceramic glaze shader libraries under AgX color pipelines.",
          "Standardized turntable capture angles and camera focal-length conventions (65–85 mm) across hardware product families."
        ]
      }
    ],
    education: [
      {
        period: "2017 – 2021",
        degree: "B.A. in Industrial Form & Digital Craft (Illustrative Sample)",
        institution: "Jutland School of Design",
        location: "Aarhus, Denmark"
      }
    ],
    selectedWorks: [
      { year: "2026", title: "Kestrel-04 Acoustic Monolith", scope: "Concept modeling, 24-angle 4-pass turntable, PBR calibration board (Blender 4.5 · Cycles)" },
      { year: "2026", title: "Vesper-02 Optical Rangefinder", scope: "Hard-surface optical chassis, 9-blade iris & coated glass shaders (Blender 4.5 · Cycles)" },
      { year: "2025", title: "Silo-09 Ceramic Acoustic Vessel", scope: "Subdivision fluting, procedural unglazed stoneware & glaze look-dev (Blender 4.5 · Cycles)" }
    ],
    capabilities: [
      "Hard-surface & subdivision modeling (Blender 4.5 LTS)",
      "Physically based look-development & procedural PBR shading",
      "Studio softbox lighting, infinity cycloramas & AgX color grading",
      "Multi-pass technical breakdown delivery (Beauty, Look-Dev, Clay, Wireframe)",
      "Optimized static-first web showcase & turntable preparation"
    ]
  }
};
