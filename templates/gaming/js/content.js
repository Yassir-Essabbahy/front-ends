/**
 * Editable portfolio data for the Game Developer template.
 * Edit this file directly in any text editor — no build step required.
 * Both index.html and cv.html read from window.PORTFOLIO_CONTENT.
 */
window.PORTFOLIO_CONTENT = {
  profile: {
    name: "Soren Voss",
    role: "Gameplay & Systems Programmer",
    summary:
      "I engineer responsive character controllers, deterministic physics loops, and debugging tools for atmospheric 2D and 3D games.",
    location: "Bergen, Norway",
    availability: "Open to Gameplay & Systems roles (Sample Profile)",
    email: "soren.voss@example.com",
    siteUrl: "https://soren-voss.example.com",
    sampleNotice:
      "Illustrative sample portfolio for ThePortfolio.cv. Soren Voss, all concept studies, sample CV entries, and example.com contact addresses are fictional. Frostline and the interactive labs run live in this browser.",
    bio: [
      "I focus on the code players interact with every frame: movement responsiveness, collision edge cases, AI navigation readability, and lightweight debugging views.",
      "Every prototype starts with fixed-timestep simulation, clear state readouts, and live tuning controls so movement feel and system behavior can be inspected directly while playing."
    ],
    focusAreas: [
      {
        title: "Gameplay & Character Feel",
        items: [
          "Fixed-timestep 2D/3D locomotion loops",
          "Coyote windows, jump buffering, and ledge step-up tolerance",
          "Look-ahead camera damping, hit-stop, and trauma shake"
        ]
      },
      {
        title: "AI & Simulation Concepts",
        items: [
          "16-ray context-steering navigation and sightline occlusion",
          "Uniform spatial hashes for broadphase collision queries",
          "Deterministic input streams and state checksum inspection"
        ]
      },
      {
        title: "Controls & Tooling",
        items: [
          "Runtime parameter tuning and live telemetry overlays",
          "Equal keyboard and multi-touch input parity",
          "Single-purpose geometry and replay inspection utilities"
        ]
      }
    ]
  },

  heroGame: {
    title: "FROSTLINE",
    subtitle:
      "Relight five glacier relay towers across an arctic fjord. Built with fixed 60 Hz physics, verlet cloth, thermal updrafts, and a live autopilot running the real controller.",
    demoCaption: "Live engine autopilot driving the playable Frostline controller",
    controlsSummary: "A / D or Arrows to move · Space to jump · Shift to dash · Touch pad supported",
    presets: [
      {
        id: "crisp",
        label: "Crisp Precision",
        note: "Default engine settings: 1620 px/s² gravity, 575 px/s jump velocity, 110 ms coyote window.",
        gravity: 1620,
        jumpVelocity: 575,
        coyoteMs: 110,
        bufferMs: 120,
        dashSpeed: 540,
        airAccel: 2200
      },
      {
        id: "heavy",
        label: "Heavy Arctic",
        note: "Higher gravity (2040 px/s²) with steeper descent and an 85 ms coyote window.",
        gravity: 2040,
        jumpVelocity: 640,
        coyoteMs: 85,
        bufferMs: 100,
        dashSpeed: 500,
        airAccel: 1700
      },
      {
        id: "lowg",
        label: "Low-G Relay",
        note: "Lower gravity (1160 px/s²) with extended arc height and 600 px/s dash speed.",
        gravity: 1160,
        jumpVelocity: 500,
        coyoteMs: 145,
        bufferMs: 150,
        dashSpeed: 600,
        airAccel: 2450
      }
    ]
  },

  projects: [
    {
      id: "frostline",
      title: "Frostline",
      kind: "Playable",
      shortRole: "Playable Prototype",
      role: "Solo Gameplay & Engine Prototype",
      context: "Live Playable Build · Solo · Zero External Dependencies",
      status: "Playable Above",
      engine: "HTML5 Canvas 2D",
      language: "Vanilla JS",
      sandboxType: "jump-arc",
      summary:
        "An atmospheric arctic traversal prototype running live at the top of this page. Built without external frameworks to demonstrate fixed-timestep platforming feel, live autopilot, and equal keyboard and touch input parity.",
      architecture:
        "Simulation runs on a fixed 1/60 s (16.67 ms) accumulator with frame-delta clamping at 50 ms so physics ticks stay consistent across display refresh rates. Both human input and the title-screen autopilot feed the same normalized command structure.",
      controlsNote:
        "Keyboard keys, pointer-captured multi-touch pads, and reduced-motion pause states share one input frame (`moveX`, `jumpHeld`, `jumpPressed`, `dashPressed`). Releasing Jump early applies 0.84 per-tick upward velocity damping while `vy < -150` for controlled short hops.",
      contributions: [
        "Fixed 60 Hz AABB platform collision solver with 7 px ledge step-up tolerance",
        "110 ms coyote-time takeoff window, 120 ms jump buffer, and 1.38x fall-phase gravity",
        "6-node Verlet cloth scarf (3 relaxation passes per tick) responding to runner velocity and wind",
        "Five ignitable relay beacons with 35 ms hit-stop, trauma shake, two thermal updrafts, and opt-in Web Audio"
      ],
      tools: [
        "Fixed 60 Hz accumulator",
        "Deterministic AI autopilot",
        "Live physics telemetry HUD",
        "Keyboard + Touch parity"
      ],
      iterations: [
        {
          stage: "Ledge Forgiveness",
          finding: "Strict ground-contact checks miss cliff-edge jumps triggered just after leaving a platform lip or right before touchdown.",
          fix: "Implemented a 110 ms coyote timer, a 120 ms pre-landing jump buffer, and a 7 px horizontal ledge step-up check."
        },
        {
          stage: "Jump Arc Control",
          finding: "Uniform jump height and symmetric gravity make narrow glacier platforms harder to judge cleanly.",
          fix: "Added per-tick early-release upward damping (`vy *= 0.84` while `vy < -150`) paired with 1.38x downward fall gravity."
        },
        {
          stage: "Touch Parity",
          finding: "Simultaneous directional movement and mid-air dashing require independent multi-touch handling without triggering page scroll.",
          fix: "Split left movement (`<` / `>`) and right actions (`DASH` / `JUMP`) into pointer-captured controls with `touch-action: none`."
        }
      ],
      codeTitle: "Fixed-step jump & coyote integration (js/game.js)",
      codeSnippet: `// Consume buffered jump inside grounded or coyote window
if (p.jumpBuffer > 0 && (p.onGround || p.coyoteTimer > 0)) {
  p.vy = -t.jumpVelocity;
  p.onGround = false;
  p.coyoteTimer = 0;
  p.jumpBuffer = 0;
  p.squashX = 0.8;
  p.squashY = 1.24;
}
// Variable jump release damping for controlled short hops
if (!input.jumpHeld && p.vy < -150) {
  p.vy *= 0.84;
}`
    },
    {
      id: "ironwake",
      title: "Ironwake",
      kind: "Concept",
      shortRole: "AI Steering Concept",
      role: "Concept Study — AI Steering & Sightline",
      context: "Interactive Concept · Browser Visualizer · Scope: Locomotion & Perception",
      status: "Interactive Concept",
      engine: "Browser Lab (Godot / C# Pattern)",
      language: "JS Lab · C# Reference",
      sandboxType: "steering-field",
      summary:
        "An interactive stealth-navigation concept study exploring how guards steer smoothly around harbor containers using 16-direction context steering and a fog-modulated sightline cone. The live visualizer on the left demonstrates the core steering math directly.",
      architecture:
        "Decouples high-level intent (target position) from local obstacle avoidance by scoring 16 radial probes into separate interest and danger weights, then blending clear directions into a single smooth heading vector.",
      controlsNote:
        "Drag the amber decoy anywhere inside the schematic and adjust the harbor fog density slider to inspect real-time ray occlusion, danger masking, and resulting heading changes.",
      contributions: [
        "Interactive 16-ray context-steering visualizer separating goal alignment from obstacle danger weights",
        "Ray-marched sightline occlusion check between guard, container geometry, and movable decoy",
        "Fog-density range modulation demonstrating readable visibility falloff in top-down spaces",
        "Reference C# steering blend pattern illustrating how the browser math maps to a Godot 4 agent loop"
      ],
      tools: [
        "16-Ray Context Steering",
        "Sightline Ray Occlusion",
        "Fog Range Modulation",
        "Live Vector Inspection"
      ],
      iterations: [
        {
          stage: "Avoidance Blending",
          finding: "Following a direct vector toward a target drives agents straight into rectangular container corners.",
          fix: "Weighted each of 16 radial headings by goal dot-product masked against proximity danger rays so headings slide around corners."
        },
        {
          stage: "Visibility Readability",
          finding: "Unbounded line-of-sight checks obscure how environmental fog limits guard detection distance.",
          fix: "Coupled the sightline cone radius directly to the fog slider and rendered an explicit VISIBLE / OCCLUDED readout."
        },
        {
          stage: "Direct Manipulation",
          finding: "Static diagrams hide how steering vectors shift continuously as a target crosses behind cover.",
          fix: "Added pointer-captured decoy dragging across the dock layout so obstacle transitions can be inspected interactively."
        }
      ],
      codeTitle: "Illustrative C# reference pattern (context steering)",
      codeSnippet: `for (int i = 0; i < RayCount; i++) {
  float align = Vector2.Dot(RayDirs[i], toGoal);
  interest[i] = MathF.Max(0f, align);
  danger[i]   = SampleObstacleProximity(pos, RayDirs[i], probeDist);
  // Mask out blocked headings while preserving tangent slide
  float score = interest[i] * (1f - MathF.Min(1f, danger[i] * 1.35f));
  chosen += RayDirs[i] * score;
}`
    },
    {
      id: "cindergrid",
      title: "Cindergrid",
      kind: "Concept",
      shortRole: "Broadphase Concept",
      role: "Concept Study — Spatial Hash Broadphase",
      context: "Interactive Concept · Browser Visualizer · Scope: Collision Broadphase",
      status: "Interactive Concept",
      engine: "Browser Lab (C++20 Pattern)",
      language: "JS Lab · C++20 Reference",
      sandboxType: "spatial-hash",
      summary:
        "An interactive collision-broadphase concept study comparing naive O(n²) pairwise distance checks against a uniform spatial hash grid. Adjust active unit count and cell size in the live inspector to observe exact per-frame pair counts.",
      architecture:
        "Assigns each moving unit to an integer `(cx, cy)` grid cell every frame and evaluates pairs only within shared cells, highlighting denser cells in amber so spatial trade-offs stay transparent.",
      controlsNote:
        "Use the Active Units (40–240) and Hash Cell Size (32–96 px) sliders to see how cell granularity affects bucket occupancy and exact pairwise check counts in real time.",
      contributions: [
        "Interactive uniform spatial-hash simulation computing live bucket pair counts against O(n²) totals",
        "Real-time cell occupancy heatmap distinguishing standard occupied cells from denser 4+ unit hotspots",
        "Configurable unit count and cell-size controls demonstrating granularity trade-offs visually",
        "Reference C++20 integer cell-key hash snippet illustrating flat bucket indexing without tree pointers"
      ],
      tools: [
        "Uniform Spatial Hash",
        "Live Pair-Count Readout",
        "Cell Density Heatmap",
        "C++20 Reference Pattern"
      ],
      iterations: [
        {
          stage: "Broadphase Comparison",
          finding: "Pairwise checks grow quadratically as unit count rises, making brute-force sweeps costly in crowded arenas.",
          fix: "Grouped units into uniform `(cx, cy)` grid buckets and surfaced both exact pair counts side by side in the live header."
        },
        {
          stage: "Cell Granularity",
          finding: "Oversized cells collapse back toward quadratic checks, while tiny cells split neighbor queries across many buckets.",
          fix: "Exposed an interactive 32–96 px cell-size slider so the trade-off can be observed directly on the live grid."
        },
        {
          stage: "Hotspot Visibility",
          finding: "Aggregate pair totals alone do not show where crowded cells cluster on screen.",
          fix: "Shaded cells containing four or more units in amber to reveal local clustering immediately."
        }
      ],
      codeTitle: "Illustrative C++20 reference pattern (spatial hash key)",
      codeSnippet: `uint32_t cellKey(int cx, int cy) noexcept {
  // Integer coordinate mix for a flat bucket table
  return (static_cast<uint32_t>(cx) * 73856093u) ^
         (static_cast<uint32_t>(cy) * 19349663u);
}
void insertBody(uint32_t id, float x, float y, float invCell) {
  int cx = static_cast<int>(std::floor(x * invCell));
  int cy = static_cast<int>(std::floor(y * invCell));
  buckets[cellKey(cx, cy) & BucketMask].push(id);
}`
    }
  ],

  tools: [
    {
      id: "seam-baker",
      title: "Tile-Seam Collider Merger",
      environment: "Illustrative Tool Concept · Tilemap Geometry Pattern",
      problem:
        "Grid tilemaps often generate one rectangular collider per tile, leaving internal shared edges where fast sliding bodies can snag on flat floors.",
      solution:
        "Scans solid tile runs row by row, merges adjacent coplanar rectangles into continuous horizontal spans, and omits interior seams before exporting collision shapes.",
      scope:
        "Architectural concept diagram illustrating greedy span merging for 2D tile-based platformers.",
      diagramType: "seam-merger"
    },
    {
      id: "replay-diff",
      title: "Deterministic Replay Diff",
      environment: "Illustrative Tool Concept · Fixed-Step QA Pattern",
      problem:
        "Movement edge cases triggered by single-frame jump buffers or simultaneous collisions are difficult to reproduce manually after controller changes.",
      solution:
        "Logs fixed-tick input bitmasks alongside periodic transform checksums, then bisects the replay timeline to pinpoint the first divergent simulation tick.",
      scope:
        "Architectural concept diagram illustrating checksum bisection over a fixed 60 Hz input stream.",
      diagramType: "replay-diff"
    }
  ],

  credits: [
    {
      scope: "Playable Build",
      title: "Frostline",
      context: "Browser Prototype on This Page",
      role: "Solo Gameplay & Engine",
      tech: "JS · Canvas 2D · Web Audio",
      status: "Live Playable"
    },
    {
      scope: "Concept Study",
      title: "Ironwake Steering Lab",
      context: "Interactive Concept Visualizer",
      role: "AI Steering & Sightline Study",
      tech: "Canvas 2D · C# Reference",
      status: "Interactive Concept"
    },
    {
      scope: "Concept Study",
      title: "Cindergrid Broadphase Lab",
      context: "Interactive Concept Visualizer",
      role: "Spatial Hash Study",
      tech: "Canvas 2D · C++20 Reference",
      status: "Interactive Concept"
    },
    {
      scope: "Tooling Concept",
      title: "Tile-Seam Collider Merger",
      context: "Workflow Architecture Study",
      role: "Geometry Pattern Author",
      tech: "2D Tilemap / Collision Concept",
      status: "Concept Schematic"
    },
    {
      scope: "Tooling Concept",
      title: "Deterministic Replay Diff",
      context: "Workflow Architecture Study",
      role: "Replay QA Pattern Author",
      tech: "Fixed-Step Input / Checksum Concept",
      status: "Concept Schematic"
    }
  ],

  cv: {
    headline: "Gameplay & Systems Programmer (Sample Profile)",
    summary:
      "Illustrative sample CV demonstrating how to present playable prototypes, interactive systems studies, and core technical competencies cleanly without inflated claims. Replace these sample entries in js/content.js with your own projects and work history.",
    experience: [
      {
        scope: "Playable Prototype",
        role: "Frostline — Solo Gameplay & Engine Prototype",
        org: "Included Live in This Portfolio",
        location: "HTML5 Canvas 2D · Vanilla JS · Web Audio",
        bullets: [
          "Implemented a zero-dependency fixed 60 Hz traversal engine with 110 ms coyote time, 120 ms jump buffering, 7 px ledge step-up tolerance, and 1.38x fall gravity.",
          "Built a deterministic title-screen autopilot driving the same normalized input bus used by keyboard and pointer-captured multi-touch controls."
        ]
      },
      {
        scope: "Interactive Concept",
        role: "Ironwake — AI Context Steering & Sightline Study",
        org: "Interactive Systems Lab (Concept)",
        location: "Canvas 2D Visualizer · C# Pattern",
        bullets: [
          "Built an interactive 16-ray context-steering visualizer separating goal interest from obstacle proximity danger around harbor containers.",
          "Implemented draggable target raycasting with fog-modulated sightline range and live VISIBLE / OCCLUDED state feedback."
        ]
      },
      {
        scope: "Interactive Concept",
        role: "Cindergrid — Uniform Spatial Hash Broadphase Study",
        org: "Interactive Systems Lab (Concept)",
        location: "Canvas 2D Visualizer · C++20 Pattern",
        bullets: [
          "Built a live broadphase inspector comparing exact spatial-hash bucket pair counts against naive O(n²) counts across 40–240 configurable units.",
          "Added adjustable 32–96 px cell granularity and live amber hotspot highlighting for cells holding four or more units."
        ]
      }
    ],
    skills: [
      {
        group: "Core Focus",
        items: "Fixed-timestep simulation, 2D/3D character controllers, AABB collision, input buffering"
      },
      {
        group: "Systems & AI Concepts",
        items: "Context steering, sightline occlusion, uniform spatial hashing, deterministic input logging"
      },
      {
        group: "Web Prototype Stack",
        items: "Vanilla JavaScript, HTML5 Canvas 2D, procedural Web Audio, accessible keyboard/touch UI"
      },
      {
        group: "Reference Engine Ecosystems",
        items: "C++, C#, Godot 4, Unreal Engine gameplay patterns (customize with your own stack)"
      }
    ],
    education: [
      {
        scope: "Template Placeholder",
        degree: "Add your degree, self-taught track, or game-dev coursework in js/content.js",
        school: "Illustrative Sample Entry — No Fictional Institution Claimed"
      }
    ],
    languages: "English, Norwegian (Sample Placeholder)"
  }
};
