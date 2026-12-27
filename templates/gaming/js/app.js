/**
 * Portfolio UI Controller & Interactive Technical Breakdown Visualizers
 * Consumes window.PORTFOLIO_CONTENT and window.FrostlineEngine.
 */
(function () {
  "use strict";

  const CONTENT = window.PORTFOLIO_CONTENT;
  if (!CONTENT) return;

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  let engine = null;
  let activeProjectId = CONTENT.projects[0].id;
  let activePresetId = CONTENT.heroGame.presets[0].id;
  let sandboxAnimId = null;
  let audioOn = false;
  let lastTriggerBeforePlay = null;
  const isTouchDevice =
    (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) ||
    "ontouchstart" in window;

  // Shared sandbox states for the 3 authored technical visualizers
  const sandboxState = {
    jump: Object.assign({}, CONTENT.heroGame.presets[0]),
    steering: {
      targetX: 0.78,
      targetY: 0.32,
      fogDensity: 0.35,
      dragging: false
    },
    spatial: {
      unitCount: 120,
      cellSize: 56,
      units: []
    }
  };

  function seedSpatialUnits(count) {
    const units = [];
    let s = 31337;
    function rnd() {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    }
    for (let i = 0; i < count; i++) {
      const ang = rnd() * Math.PI * 2;
      const spd = 24 + rnd() * 52;
      units.push({
        x: 24 + rnd() * 592,
        y: 24 + rnd() * 312,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd
      });
    }
    sandboxState.spatial.units = units;
  }
  seedSpatialUnits(sandboxState.spatial.unitCount);

  function formatTime(sec) {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    const mStr = String(mins).padStart(2, "0");
    const sStr = rem.toFixed(1).padStart(4, "0");
    return mStr + ":" + sStr;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ---- Populate Static Profile, Tools, Credits, About, Contact ----

  function populateFromContent() {
    const p = CONTENT.profile;
    const g = CONTENT.heroGame;

    $("#brand-name").textContent = p.name;
    $("#hero-dev-name").textContent = p.name;
    $("#hero-dev-role").textContent = p.role;
    $("#hero-game-title").textContent = g.title;
    $("#hero-game-subtitle").textContent = g.subtitle;

    // Project selector tabs
    const selector = $("#project-selector");
    selector.innerHTML = CONTENT.projects
      .map((proj, idx) => {
        const selected = idx === 0 ? "true" : "false";
        return `
          <button
            type="button"
            class="project-tab"
            role="tab"
            id="tab-${escapeHtml(proj.id)}"
            aria-selected="${selected}"
            aria-controls="breakdown-panel"
            data-project="${escapeHtml(proj.id)}"
            tabindex="${idx === 0 ? "0" : "-1"}"
          >
            <span class="project-tab-top">
              <span class="project-tab-title">${escapeHtml(proj.title)}</span>
              <span class="project-tab-year">${escapeHtml(proj.kind)}</span>
            </span>
            <span class="project-tab-meta">${escapeHtml(proj.shortRole)} · ${escapeHtml(proj.engine)}</span>
          </button>`;
      })
      .join("");

    // Tools section
    const toolsContainer = $("#tools-stack");
    toolsContainer.innerHTML = CONTENT.tools
      .map((tool, idx) => {
        const rev = idx % 2 === 1 ? " is-reversed" : "";
        return `
          <article class="tool-feature${rev}">
            <div>
              <div class="tool-meta">${escapeHtml(tool.environment)}</div>
              <h3 class="tool-title">${escapeHtml(tool.title)}</h3>
              <dl class="tool-dl">
                <div>
                  <dt>Problem</dt>
                  <dd>${escapeHtml(tool.problem)}</dd>
                </div>
                <div>
                  <dt>Implementation</dt>
                  <dd>${escapeHtml(tool.solution)}</dd>
                </div>
                <div>
                  <dt>Scope</dt>
                  <dd>${escapeHtml(tool.scope)}</dd>
                </div>
              </dl>
            </div>
            <div class="tool-diagram" aria-label="${escapeHtml(tool.title)} architecture schematic">
              ${renderToolDiagram(tool.diagramType)}
            </div>
          </article>`;
      })
      .join("");

    // Ludography / Credits Table
    const creditsBody = $("#credits-tbody");
    creditsBody.innerHTML = CONTENT.credits
      .map(
        (c) => `
          <tr>
            <td class="credit-year">${escapeHtml(c.scope)}</td>
            <td class="credit-title">${escapeHtml(c.title)}</td>
            <td>${escapeHtml(c.context)}</td>
            <td>${escapeHtml(c.role)}</td>
            <td class="credit-tech">${escapeHtml(c.tech)}</td>
            <td class="credit-status">${escapeHtml(c.status)}</td>
          </tr>`
      )
      .join("");

    // About section
    $("#about-prose").innerHTML = p.bio.map((para) => `<p>${escapeHtml(para)}</p>`).join("");
    $("#focus-columns").innerHTML = p.focusAreas
      .map(
        (area) => `
          <div class="focus-col">
            <h3>${escapeHtml(area.title)}</h3>
            <ul>
              ${area.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>
          </div>`
      )
      .join("");

    // Contact & Footer
    const emailLink = $("#contact-email-link");
    emailLink.textContent = p.email;
    emailLink.href = "mailto:" + p.email;
    $("#contact-availability").textContent = p.availability + " · " + p.location;
    $("#sample-disclosure").textContent = p.sampleNotice;
  }

  function renderToolDiagram(type) {
    if (type === "seam-merger") {
      return `
        <svg viewBox="0 0 520 220" role="img" aria-label="Comparison of segmented tile colliders before merge versus a single continuous edge collider after merge">
          <rect x="0" y="0" width="520" height="220" rx="8" fill="#081120"/>
          <text x="20" y="30" fill="#7ea3c7" font-family="JetBrains Mono, monospace" font-size="11">BEFORE — 6 INDIVIDUAL TILE BOXES (GHOST SEAM SNAGS)</text>
          <g stroke="#2d4c73" stroke-width="1.5" fill="#12233b">
            <rect x="20" y="46" width="76" height="44"/>
            <rect x="96" y="46" width="76" height="44"/>
            <rect x="172" y="46" width="76" height="44"/>
            <rect x="248" y="46" width="76" height="44"/>
            <rect x="324" y="46" width="76" height="44"/>
            <rect x="400" y="46" width="76" height="44"/>
          </g>
          <g stroke="#f59e0b" stroke-width="2.2">
            <line x1="96" y1="44" x2="96" y2="92"/>
            <line x1="172" y1="44" x2="172" y2="92"/>
            <line x1="248" y1="44" x2="248" y2="92"/>
            <line x1="324" y1="44" x2="324" y2="92"/>
            <line x1="400" y1="44" x2="400" y2="92"/>
          </g>
          <circle cx="172" cy="46" r="5" fill="#f59e0b"/>
          <text x="184" y="41" fill="#fbbf24" font-family="JetBrains Mono, monospace" font-size="10">INTERNAL VERTEX HIT</text>

          <text x="20" y="132" fill="#8bd0ff" font-family="JetBrains Mono, monospace" font-size="11">AFTER — GREEDY SPAN MERGE (1 CONTINUOUS EDGE, 0 SEAMS)</text>
          <rect x="20" y="148" width="456" height="44" fill="#12233b" stroke="#8bd0ff" stroke-width="2"/>
          <line x1="20" y1="148" x2="476" y2="148" stroke="#eaf3ff" stroke-width="3"/>
          <circle cx="96" cy="138" r="7" fill="#f59e0b"/>
          <line x1="108" y1="138" x2="240" y2="138" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 4"/>
          <polygon points="246,138 236,133 236,143" fill="#f59e0b"/>
          <text x="256" y="142" fill="#eaf3ff" font-family="JetBrains Mono, monospace" font-size="10">UNINTERRUPTED SLIDE</text>
        </svg>`;
    }

    return `
      <svg viewBox="0 0 520 220" role="img" aria-label="Deterministic replay timeline showing matching checksums until tick 240 where a physics desync is isolated">
        <rect x="0" y="0" width="520" height="220" rx="8" fill="#081120"/>
        <text x="20" y="30" fill="#7ea3c7" font-family="JetBrains Mono, monospace" font-size="11">60 HZ INPUT STREAM + FNV-1A STATE CHECKSUM BISECTION</text>

        <line x1="28" y1="86" x2="492" y2="86" stroke="#2d4c73" stroke-width="2"/>
        <text x="28" y="68" fill="#a8c5e0" font-family="JetBrains Mono, monospace" font-size="10">BASELINE</text>
        <g fill="#8bd0ff">
          <circle cx="80" cy="86" r="5"/>
          <circle cx="155" cy="86" r="5"/>
          <circle cx="230" cy="86" r="5"/>
          <circle cx="305" cy="86" r="5"/>
          <circle cx="380" cy="86" r="5"/>
          <circle cx="455" cy="86" r="5"/>
        </g>

        <line x1="28" y1="142" x2="492" y2="142" stroke="#2d4c73" stroke-width="2"/>
        <text x="28" y="124" fill="#a8c5e0" font-family="JetBrains Mono, monospace" font-size="10">REFACTOR</text>
        <g fill="#8bd0ff">
          <circle cx="80" cy="142" r="5"/>
          <circle cx="155" cy="142" r="5"/>
          <circle cx="230" cy="142" r="5"/>
        </g>
        <g fill="#f59e0b">
          <circle cx="305" cy="142" r="6"/>
          <circle cx="380" cy="142" r="5"/>
          <circle cx="455" cy="142" r="5"/>
        </g>

        <line x1="305" y1="54" x2="305" y2="178" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="4 3"/>
        <rect x="242" y="182" width="136" height="24" rx="4" fill="#1b2638" stroke="#f59e0b" stroke-width="1"/>
        <text x="310" y="198" text-anchor="middle" fill="#fbbf24" font-family="JetBrains Mono, monospace" font-size="10">DESYNC @ TICK 240</text>

        <text x="80" y="106" text-anchor="middle" fill="#7ea3c7" font-family="JetBrains Mono, monospace" font-size="9">T060</text>
        <text x="155" y="106" text-anchor="middle" fill="#7ea3c7" font-family="JetBrains Mono, monospace" font-size="9">T120</text>
        <text x="230" y="106" text-anchor="middle" fill="#7ea3c7" font-family="JetBrains Mono, monospace" font-size="9">T180</text>
        <text x="305" y="106" text-anchor="middle" fill="#fbbf24" font-family="JetBrains Mono, monospace" font-size="9">T240</text>
        <text x="380" y="106" text-anchor="middle" fill="#7ea3c7" font-family="JetBrains Mono, monospace" font-size="9">T300</text>
        <text x="455" y="106" text-anchor="middle" fill="#7ea3c7" font-family="JetBrains Mono, monospace" font-size="9">T360</text>
      </svg>`;
  }

  // ---- Project Selector & Authored Breakdown Renderer ----

  function renderActiveBreakdown(projectId) {
    const proj = CONTENT.projects.find((item) => item.id === projectId) || CONTENT.projects[0];
    activeProjectId = proj.id;

    // Update tab aria states
    $$(".project-tab").forEach((btn) => {
      const active = btn.dataset.project === proj.id;
      btn.setAttribute("aria-selected", active ? "true" : "false");
      btn.tabIndex = active ? 0 : -1;
    });

    const panel = $("#breakdown-panel");
    panel.setAttribute("aria-labelledby", "tab-" + proj.id);

    const sandboxLabelMap = {
      "jump-arc": "Interactive Jump Arc & Coyote Window Lab (Live-Linked to Frostline)",
      "steering-field": "16-Ray Context Steering & Fog Sightline Visualizer",
      "spatial-hash": "Uniform Spatial Hash vs. Brute-Force Broadphase Inspector"
    };

    panel.innerHTML = `
      <div class="breakdown-stage">
        <div class="sandbox-panel">
          <div class="sandbox-bar">
            <span class="sandbox-label">${escapeHtml(sandboxLabelMap[proj.sandboxType])}</span>
            <span class="sandbox-readout tabular" id="sandbox-readout">Initializing...</span>
          </div>
          <div class="sandbox-canvas-wrap">
            <canvas
              id="sandbox-canvas"
              class="sandbox-canvas"
              width="640"
              height="360"
              aria-label="${escapeHtml(sandboxLabelMap[proj.sandboxType])}"
            ></canvas>
          </div>
          <div class="sandbox-controls" id="sandbox-controls"></div>
        </div>

        <div class="breakdown-copy">
          <div class="project-header-block">
            <h3>${escapeHtml(proj.title)}</h3>
            <div class="project-spec-strip">
              <span class="spec-item">${escapeHtml(proj.role)}</span>
              <span class="spec-item">${escapeHtml(proj.context)}</span>
              <span class="spec-item">${escapeHtml(proj.engine)} / ${escapeHtml(proj.language)}</span>
            </div>
            <p class="project-summary">${escapeHtml(proj.summary)}</p>
          </div>

          <div class="breakdown-block">
            <h4>My Contributions</h4>
            <ul class="contribution-list">
              ${proj.contributions.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>
          </div>

          <div class="breakdown-block">
            <h4>Controls &amp; Architecture</h4>
            <p>${escapeHtml(proj.architecture)} ${escapeHtml(proj.controlsNote)}</p>
          </div>

          <div class="breakdown-block">
            <h4>Tools &amp; Systems</h4>
            <ul class="tool-tags">
              ${proj.tools.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
            </ul>
          </div>
        </div>
      </div>

      <div class="breakdown-deep-row">
        <div class="breakdown-block">
          <h4>Design Notes &amp; Iterations</h4>
          <ol class="iteration-list">
            ${proj.iterations
              .map(
                (it) => `
                  <li class="iteration-item">
                    <span class="iteration-stage">${escapeHtml(it.stage)}</span>
                    <div>
                      <p class="iteration-finding"><strong>Challenge:</strong> ${escapeHtml(it.finding)}</p>
                      <p class="iteration-fix"><strong>Implementation:</strong> ${escapeHtml(it.fix)}</p>
                    </div>
                  </li>`
              )
              .join("")}
          </ol>
        </div>

        <div class="code-frame">
          <div class="code-frame-head">${escapeHtml(proj.codeTitle)}</div>
          <pre><code>${escapeHtml(proj.codeSnippet)}</code></pre>
        </div>
      </div>
    `;

    mountSandbox(proj.sandboxType);
  }

  // ---- Interactive Technical Visualizers ----

  function stopSandboxAnim() {
    if (sandboxAnimId !== null) {
      window.cancelAnimationFrame(sandboxAnimId);
      sandboxAnimId = null;
    }
  }

  function mountSandbox(type) {
    stopSandboxAnim();
    const canvas = $("#sandbox-canvas");
    const controls = $("#sandbox-controls");
    if (!canvas || !controls) return;

    if (type === "jump-arc") {
      mountJumpArcSandbox(canvas, controls);
    } else if (type === "steering-field") {
      mountSteeringSandbox(canvas, controls);
    } else {
      mountSpatialHashSandbox(canvas, controls);
    }
  }

  function mountJumpArcSandbox(canvas, controls) {
    const s = sandboxState.jump;
    controls.innerHTML = `
      <div class="preset-row" role="group" aria-label="Movement feel presets">
        ${CONTENT.heroGame.presets
          .map(
            (pr) => `
              <button
                type="button"
                class="preset-btn"
                data-preset="${escapeHtml(pr.id)}"
                aria-pressed="${pr.id === activePresetId ? "true" : "false"}"
              >${escapeHtml(pr.label)}</button>`
          )
          .join("")}
        <button type="button" class="btn btn-control" id="test-tuning-btn" style="min-height:44px;margin-left:auto;">
          Test in Frostline ↑
        </button>
      </div>
      <div class="slider-grid">
        <label class="slider-field">
          <span class="slider-label-row">
            <span>Gravity</span>
            <span class="slider-val tabular" id="val-gravity">${s.gravity} px/s²</span>
          </span>
          <input type="range" id="rng-gravity" min="900" max="2400" step="20" value="${s.gravity}">
        </label>
        <label class="slider-field">
          <span class="slider-label-row">
            <span>Jump Velocity</span>
            <span class="slider-val tabular" id="val-jump">${s.jumpVelocity} px/s</span>
          </span>
          <input type="range" id="rng-jump" min="420" max="720" step="5" value="${s.jumpVelocity}">
        </label>
        <label class="slider-field">
          <span class="slider-label-row">
            <span>Coyote Window</span>
            <span class="slider-val tabular" id="val-coyote">${s.coyoteMs} ms</span>
          </span>
          <input type="range" id="rng-coyote" min="0" max="200" step="5" value="${s.coyoteMs}">
        </label>
        <label class="slider-field">
          <span class="slider-label-row">
            <span>Dash Speed</span>
            <span class="slider-val tabular" id="val-dash">${s.dashSpeed} px/s</span>
          </span>
          <input type="range" id="rng-dash" min="380" max="680" step="10" value="${s.dashSpeed}">
        </label>
      </div>
      <p class="sandbox-hint">Adjusting any parameter immediately updates both the plotted parabola and the live Frostline physics above.</p>
    `;

    function applyAndDraw() {
      $("#val-gravity").textContent = s.gravity + " px/s²";
      $("#val-jump").textContent = s.jumpVelocity + " px/s";
      $("#val-coyote").textContent = s.coyoteMs + " ms";
      $("#val-dash").textContent = s.dashSpeed + " px/s";

      if (engine) {
        engine.updateTuning({
          gravity: s.gravity,
          jumpVelocity: s.jumpVelocity,
          coyoteMs: s.coyoteMs,
          dashSpeed: s.dashSpeed
        });
      }
      drawJumpArc(canvas, s);
    }

    $$(".preset-btn", controls).forEach((btn) => {
      btn.addEventListener("click", () => {
        const preset = CONTENT.heroGame.presets.find((p) => p.id === btn.dataset.preset);
        if (!preset) return;
        activePresetId = preset.id;
        Object.assign(s, preset);
        $("#rng-gravity").value = s.gravity;
        $("#rng-jump").value = s.jumpVelocity;
        $("#rng-coyote").value = s.coyoteMs;
        $("#rng-dash").value = s.dashSpeed;
        $$(".preset-btn", controls).forEach((b) =>
          b.setAttribute("aria-pressed", b.dataset.preset === activePresetId ? "true" : "false")
        );
        applyAndDraw();
      });
    });

    ["gravity", "jump", "coyote", "dash"].forEach((key) => {
      const mapKey = { gravity: "gravity", jump: "jumpVelocity", coyote: "coyoteMs", dash: "dashSpeed" }[key];
      $("#rng-" + key).addEventListener("input", (e) => {
        s[mapKey] = Number(e.target.value);
        activePresetId = "";
        $$(".preset-btn", controls).forEach((b) => b.setAttribute("aria-pressed", "false"));
        applyAndDraw();
      });
    });

    $("#test-tuning-btn").addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
      enterPlayMode($("#test-tuning-btn"));
    });

    applyAndDraw();
  }

  function drawJumpArc(canvas, s) {
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Subtle measurement grid (blueprint backing)
    ctx.fillStyle = "#060c16";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(139, 208, 255, 0.08)";
    ctx.lineWidth = 1;
    for (let x = 40; x < w; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 40; y < h; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const groundY = 290;
    const ledgeEndX = 148;
    const runSpeed = 285;
    const coyoteDist = (s.coyoteMs / 1000) * runSpeed;
    const scaleX = 0.92;
    const scaleY = 1.05;

    // Starting cliff ledge
    ctx.fillStyle = "#132640";
    ctx.fillRect(0, groundY, ledgeEndX, h - groundY);
    ctx.fillStyle = "#c8e6ff";
    ctx.fillRect(0, groundY, ledgeEndX, 4);

    // Coyote grace shelf extension (amber highlight)
    const coyotePx = coyoteDist * scaleX;
    ctx.fillStyle = "rgba(245, 158, 11, 0.18)";
    ctx.fillRect(ledgeEndX, groundY - 2, coyotePx, 10);
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(ledgeEndX, groundY);
    ctx.lineTo(ledgeEndX + coyotePx, groundY);
    ctx.stroke();

    // Simulate full-hold jump parabola with fallMultiplier 1.38
    const launchX = ledgeEndX + coyotePx;
    let simX = 0;
    let simY = 0;
    let vy = -s.jumpVelocity;
    const dt = 1 / 120;
    let apexY = 0;
    let apexX = 0;
    let airTime = 0;

    const fullPoints = [{ x: launchX, y: groundY }];
    while (airTime < 2.2) {
      const g = vy > 0 ? s.gravity * 1.38 : s.gravity;
      vy += g * dt;
      simX += runSpeed * dt;
      simY += vy * dt;
      airTime += dt;
      if (simY < apexY) {
        apexY = simY;
        apexX = simX;
      }
      if (simY >= 0 && airTime > 0.05) {
        fullPoints.push({ x: launchX + simX * scaleX, y: groundY });
        break;
      }
      fullPoints.push({ x: launchX + simX * scaleX, y: groundY + simY * scaleY });
    }

    // Simulate short-hop curve (mirrors Frostline 60 Hz damping: vy *= 0.84 while vy < -150 after 0.08s release)
    let shX = 0;
    let shY = 0;
    let shVy = -s.jumpVelocity;
    let shT = 0;
    const stepDt = 1 / 60;
    const shortPoints = [{ x: launchX, y: groundY }];
    while (shT < 1.6) {
      if (shT > 0.08 && shVy < -150) {
        shVy *= 0.84;
      }
      const g = shVy > 0 ? s.gravity * 1.38 : s.gravity;
      shVy += g * stepDt;
      shX += runSpeed * stepDt;
      shY += shVy * stepDt;
      shT += stepDt;
      if (shY >= 0 && shT > 0.05) {
        shortPoints.push({ x: launchX + shX * scaleX, y: groundY });
        break;
      }
      shortPoints.push({ x: launchX + shX * scaleX, y: groundY + shY * scaleY });
    }

    // Target landing ledge positioned cleanly near full-jump reach
    const landX = Math.min(w - 110, launchX + simX * scaleX - 36);
    ctx.fillStyle = "#132640";
    ctx.fillRect(landX, groundY, w - landX, h - groundY);
    ctx.fillStyle = "#c8e6ff";
    ctx.fillRect(landX, groundY, w - landX, 4);

    // Draw short-hop dashed arc
    ctx.strokeStyle = "rgba(139, 208, 255, 0.55)";
    ctx.lineWidth = 1.6;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    shortPoints.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw full jump arc
    ctx.strokeStyle = "#8bd0ff";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    fullPoints.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
    ctx.stroke();

    // Draw thermal dash horizontal extension from apex
    const apexDrawX = launchX + apexX * scaleX;
    const apexDrawY = groundY + apexY * scaleY;
    const dashLen = s.dashSpeed * 0.16 * scaleX;
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(apexDrawX, apexDrawY);
    ctx.lineTo(apexDrawX + dashLen, apexDrawY - 6);
    ctx.stroke();

    // Apex marker
    ctx.fillStyle = "#eaf3ff";
    ctx.beginPath();
    ctx.arc(apexDrawX, apexDrawY, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Annotations
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.fillStyle = "#fbbf24";
    ctx.fillText("COYOTE +" + Math.round(coyoteDist) + "px", ledgeEndX + 2, groundY + 26);
    ctx.fillText("THERMAL DASH +" + Math.round(s.dashSpeed * 0.16) + "px", apexDrawX + 8, apexDrawY - 14);
    ctx.fillStyle = "#8bd0ff";
    ctx.fillText("APEX " + Math.round(-apexY) + "px", apexDrawX - 72, apexDrawY - 12);
    ctx.fillStyle = "#a8c5e0";
    ctx.fillText("SHORT HOP", shortPoints[Math.floor(shortPoints.length * 0.5)].x - 24, shortPoints[Math.floor(shortPoints.length * 0.5)].y + 18);

    const readout = $("#sandbox-readout");
    if (readout) {
      readout.textContent =
        "APEX " +
        Math.round(-apexY) +
        "px · SPAN " +
        Math.round(simX) +
        "px · AIR " +
        airTime.toFixed(2) +
        "s";
    }
  }

  function mountSteeringSandbox(canvas, controls) {
    const st = sandboxState.steering;
    controls.innerHTML = `
      <div class="slider-grid">
        <label class="slider-field">
          <span class="slider-label-row">
            <span>Harbor Fog Density</span>
            <span class="slider-val tabular" id="val-fog">${Math.round(st.fogDensity * 100)}%</span>
          </span>
          <input type="range" id="rng-fog" min="0" max="85" step="5" value="${Math.round(st.fogDensity * 100)}">
        </label>
        <div class="slider-field" style="justify-content:center;">
          <button type="button" class="btn btn-control" id="btn-reset-decoy" style="min-height:44px;">
            Reset Decoy Position
          </button>
        </div>
      </div>
      <p class="sandbox-hint">Click or drag anywhere inside the dock schematic to move the amber decoy and inspect 16-ray context steering &amp; wall occlusion.</p>
    `;

    function updateFromPointer(e) {
      const rect = canvas.getBoundingClientRect();
      st.targetX = Math.max(0.08, Math.min(0.92, (e.clientX - rect.left) / rect.width));
      st.targetY = Math.max(0.1, Math.min(0.9, (e.clientY - rect.top) / rect.height));
      drawSteeringField(canvas, st);
    }

    canvas.style.cursor = "crosshair";
    canvas.addEventListener("pointerdown", (e) => {
      st.dragging = true;
      canvas.setPointerCapture(e.pointerId);
      updateFromPointer(e);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (st.dragging) updateFromPointer(e);
    });
    canvas.addEventListener("pointerup", () => {
      st.dragging = false;
    });

    $("#rng-fog").addEventListener("input", (e) => {
      st.fogDensity = Number(e.target.value) / 100;
      $("#val-fog").textContent = Math.round(st.fogDensity * 100) + "%";
      drawSteeringField(canvas, st);
    });

    $("#btn-reset-decoy").addEventListener("click", () => {
      st.targetX = 0.78;
      st.targetY = 0.32;
      drawSteeringField(canvas, st);
    });

    drawSteeringField(canvas, st);
  }

  function drawSteeringField(canvas, st) {
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.fillStyle = "#060c16";
    ctx.fillRect(0, 0, w, h);

    // Subtle harbor grid
    ctx.strokeStyle = "rgba(139, 208, 255, 0.06)";
    ctx.lineWidth = 1;
    for (let x = 32; x < w; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 32; y < h; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const agent = { x: 165, y: 195 };
    const target = { x: st.targetX * w, y: st.targetY * h };
    const obstacles = [
      { x: 255, y: 112, w: 92, h: 48 },
      { x: 300, y: 218, w: 115, h: 52 },
      { x: 115, y: 74, w: 72, h: 44 }
    ];

    // Helper: segment-rect distance
    function rayCast(ox, oy, dx, dy, maxDist) {
      let best = maxDist;
      const steps = 28;
      for (let step = 1; step <= steps; step++) {
        const d = (maxDist * step) / steps;
        const px = ox + dx * d;
        const py = oy + dy * d;
        for (let i = 0; i < obstacles.length; i++) {
          const ob = obstacles[i];
          if (px >= ob.x - 4 && px <= ob.x + ob.w + 4 && py >= ob.y - 4 && py <= ob.y + ob.h + 4) {
            return d;
          }
        }
      }
      return best;
    }

    // Sightline cone modulated by fog density
    const toTargetX = target.x - agent.x;
    const toTargetY = target.y - agent.y;
    const distTarget = Math.hypot(toTargetX, toTargetY) || 1;
    const nx = toTargetX / distTarget;
    const ny = toTargetY / distTarget;
    const aimAngle = Math.atan2(ny, nx);
    const sightRange = 320 * (1 - st.fogDensity * 0.68);
    const hitDist = rayCast(agent.x, agent.y, nx, ny, Math.min(distTarget, sightRange));
    const hasLOS = distTarget <= sightRange && hitDist >= distTarget - 8;

    ctx.save();
    ctx.fillStyle = hasLOS ? "rgba(245, 158, 11, 0.14)" : "rgba(139, 208, 255, 0.09)";
    ctx.beginPath();
    ctx.moveTo(agent.x, agent.y);
    ctx.arc(agent.x, agent.y, sightRange, aimAngle - 0.48, aimAngle + 0.48);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Draw harbor containers
    obstacles.forEach((ob) => {
      ctx.fillStyle = "#132640";
      ctx.strokeStyle = "#335682";
      ctx.lineWidth = 1.6;
      ctx.fillRect(ob.x, ob.y, ob.w, ob.h);
      ctx.strokeRect(ob.x, ob.y, ob.w, ob.h);
    });

    // 16-Ray Context Steering Map
    const rayCount = 16;
    const probeDist = 115;
    let sumX = 0;
    let sumY = 0;

    for (let i = 0; i < rayCount; i++) {
      const ang = (Math.PI * 2 * i) / rayCount;
      const dx = Math.cos(ang);
      const dy = Math.sin(ang);
      const align = Math.max(0, dx * nx + dy * ny);
      const hit = rayCast(agent.x, agent.y, dx, dy, probeDist);
      const danger = hit < probeDist ? 1 - hit / probeDist : 0;
      const score = align * (1 - Math.min(1, danger * 1.35));

      sumX += dx * score;
      sumY += dy * score;

      // Draw interest ray (pale ice)
      if (align > 0.05) {
        ctx.strokeStyle = "rgba(139, 208, 255, 0.62)";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(agent.x, agent.y);
        ctx.lineTo(agent.x + dx * (22 + align * 64), agent.y + dy * (22 + align * 64));
        ctx.stroke();
      }

      // Draw danger ray (amber)
      if (danger > 0.08) {
        ctx.strokeStyle = "#f59e0b";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(agent.x, agent.y);
        ctx.lineTo(agent.x + dx * hit, agent.y + dy * hit);
        ctx.stroke();
      }
    }

    // Resulting blended velocity vector
    const sumLen = Math.hypot(sumX, sumY) || 1;
    const vx = (sumX / sumLen) * 78;
    const vy = (sumY / sumLen) * 78;
    ctx.strokeStyle = "#eaf3ff";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(agent.x, agent.y);
    ctx.lineTo(agent.x + vx, agent.y + vy);
    ctx.stroke();

    // Agent & Decoy markers
    ctx.fillStyle = "#eaf3ff";
    ctx.beginPath();
    ctx.arc(agent.x, agent.y, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#060c16";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#f59e0b";
    ctx.beginPath();
    ctx.arc(target.x, target.y, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ffe0a3";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.fillStyle = "#eaf3ff";
    ctx.fillText("GUARD", agent.x - 18, agent.y + 24);
    ctx.fillStyle = "#fbbf24";
    ctx.fillText("DECOY", target.x - 16, target.y - 14);

    const readout = $("#sandbox-readout");
    if (readout) {
      readout.textContent =
        "LOS: " +
        (hasLOS ? "VISIBLE" : "OCCLUDED") +
        " · RANGE " +
        Math.round(sightRange) +
        "px · 16 RAYS";
    }
  }

  function mountSpatialHashSandbox(canvas, controls) {
    const sp = sandboxState.spatial;
    controls.innerHTML = `
      <div class="slider-grid">
        <label class="slider-field">
          <span class="slider-label-row">
            <span>Active Units</span>
            <span class="slider-val tabular" id="val-units">${sp.unitCount}</span>
          </span>
          <input type="range" id="rng-units" min="40" max="240" step="10" value="${sp.unitCount}">
        </label>
        <label class="slider-field">
          <span class="slider-label-row">
            <span>Hash Cell Size</span>
            <span class="slider-val tabular" id="val-cell">${sp.cellSize} px</span>
          </span>
          <input type="range" id="rng-cell" min="32" max="96" step="8" value="${sp.cellSize}">
        </label>
      </div>
      <p class="sandbox-hint">Compares naive O(n²) pair checks against flat uniform spatial-hash bucket checks at identical unit counts.</p>
    `;

    $("#rng-units").addEventListener("input", (e) => {
      sp.unitCount = Number(e.target.value);
      $("#val-units").textContent = String(sp.unitCount);
      seedSpatialUnits(sp.unitCount);
      drawSpatialHash(canvas, sp, 0);
    });

    $("#rng-cell").addEventListener("input", (e) => {
      sp.cellSize = Number(e.target.value);
      $("#val-cell").textContent = sp.cellSize + " px";
      drawSpatialHash(canvas, sp, 0);
    });

    const reduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      drawSpatialHash(canvas, sp, 0);
      return;
    }

    let lastTs = 0;
    function loop(ts) {
      if (activeProjectId !== "cindergrid") return;
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      drawSpatialHash(canvas, sp, dt);
      sandboxAnimId = window.requestAnimationFrame(loop);
    }
    drawSpatialHash(canvas, sp, 0);
    sandboxAnimId = window.requestAnimationFrame(loop);
  }

  function drawSpatialHash(canvas, sp, dt) {
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const cell = sp.cellSize;
    const units = sp.units;

    // Step positions cleanly inside bounds
    if (dt > 0) {
      for (let i = 0; i < units.length; i++) {
        const u = units[i];
        u.x += u.vx * dt;
        u.y += u.vy * dt;
        if (u.x < 10 || u.x > w - 10) u.vx = -u.vx;
        if (u.y < 10 || u.y > h - 10) u.vy = -u.vy;
      }
    }

    // Build spatial hash buckets
    const buckets = new Map();
    for (let i = 0; i < units.length; i++) {
      const cx = Math.floor(units[i].x / cell);
      const cy = Math.floor(units[i].y / cell);
      const key = cx + "," + cy;
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push(i);
    }

    // Count exact hash pair checks (within same bucket) vs brute force
    let hashChecks = 0;
    buckets.forEach((arr) => {
      const n = arr.length;
      hashChecks += (n * (n - 1)) / 2;
    });
    const bruteChecks = (units.length * (units.length - 1)) / 2;
    const reduction = bruteChecks > 0 ? Math.round((1 - hashChecks / bruteChecks) * 100) : 0;

    ctx.fillStyle = "#060c16";
    ctx.fillRect(0, 0, w, h);

    // Highlight occupied buckets by density
    buckets.forEach((arr, key) => {
      const parts = key.split(",");
      const cx = Number(parts[0]);
      const cy = Number(parts[1]);
      const hot = arr.length >= 4;
      ctx.fillStyle = hot ? "rgba(245, 158, 11, 0.18)" : "rgba(139, 208, 255, 0.08)";
      ctx.fillRect(cx * cell, cy * cell, cell, cell);
    });

    // Grid lines
    ctx.strokeStyle = "rgba(139, 208, 255, 0.14)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= w; x += cell) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y <= h; y += cell) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Draw active drones
    for (let i = 0; i < units.length; i++) {
      const u = units[i];
      ctx.fillStyle = i % 7 === 0 ? "#f59e0b" : "#cde8ff";
      ctx.beginPath();
      ctx.arc(u.x, u.y, 2.7, 0, Math.PI * 2);
      ctx.fill();
    }

    const readout = $("#sandbox-readout");
    if (readout) {
      readout.textContent =
        "HASH " +
        hashChecks +
        " vs O(n²) " +
        bruteChecks +
        " (−" +
        reduction +
        "% checks)";
    }
  }

  // ---- Hero Game Controls & Play Mode Wiring ----

  function enterPlayMode(triggerEl) {
    if (!engine) return;
    lastTriggerBeforePlay = triggerEl || document.activeElement;
    const stage = $("#stage");
    stage.classList.add("is-playing");
    $(".stage-title-layer").inert = true;
    if (isTouchDevice) {
      stage.classList.add("show-touch");
      $("#hud-touch-btn").setAttribute("aria-pressed", "true");
    }
    engine.startPlay();
    $("#frostline-canvas").focus({ preventScroll: true });
  }

  function exitPlayMode() {
    if (!engine) return;
    const stage = $("#stage");
    stage.classList.remove("is-playing");
    $(".stage-title-layer").inert = false;
    engine.exitToTitle();
    if (lastTriggerBeforePlay && typeof lastTriggerBeforePlay.focus === "function") {
      lastTriggerBeforePlay.focus();
    } else {
      $("#btn-play").focus();
    }
  }

  function syncTelemetryUI(t) {
    const isDemo = t.mode === "demo";
    const stage = $("#stage");
    if (isDemo && stage && stage.classList.contains("is-playing")) {
      stage.classList.remove("is-playing");
      $(".stage-title-layer").inert = false;
      if (lastTriggerBeforePlay && typeof lastTriggerBeforePlay.focus === "function") {
        lastTriggerBeforePlay.focus();
      } else {
        $("#btn-play").focus();
      }
    }
    const statusDot = $("#stage-status-dot");
    const statusText = $("#stage-mode-text");

    if (statusDot) statusDot.classList.toggle("is-paused", t.paused);
    if (statusText) {
      statusText.textContent = isDemo
        ? t.paused
          ? "DEMO PAUSED"
          : "AUTO DEMO LIVE"
        : t.paused
          ? "PAUSED"
          : "PLAYING";
    }

    const demoBtn = $("#btn-toggle-demo");
    if (demoBtn) {
      demoBtn.setAttribute("aria-pressed", t.paused ? "true" : "false");
      demoBtn.querySelector("span").textContent = t.paused ? "Resume Demo" : "Pause Demo";
    }

    const hudPauseBtn = $("#hud-pause-btn");
    if (hudPauseBtn) {
      hudPauseBtn.setAttribute("aria-pressed", t.paused ? "true" : "false");
      hudPauseBtn.textContent = t.paused ? "Resume [P]" : "Pause [P]";
    }

    $("#stage-beacons-text").textContent = "RELAYS " + t.beaconsLit + "/" + t.totalBeacons;
    $("#stage-fps-text").textContent = t.fps + " FPS";

    // Play HUD counters
    $("#hud-beacons").textContent = "RELAYS " + t.beaconsLit + "/" + t.totalBeacons;
    $("#hud-timer").textContent = formatTime(t.runTime);

    // Completion banner (only in Play mode)
    const banner = $("#complete-banner");
    if (banner) {
      const showComplete = !isDemo && t.completed;
      banner.hidden = !showComplete;
      if (showComplete) {
        $("#complete-time").textContent = "Summit relays restored in " + formatTime(t.runTime);
      }
    }

    // Live Telemetry Section Board
    $("#tel-state").textContent = t.state;
    $("#tel-vel").textContent = t.vx + ", " + t.vy + " px/s";
    $("#tel-coyote").textContent = t.coyoteMs + " ms";
    $("#tel-buffer").textContent = t.bufferMs + " ms";
    $("#tel-dash").textContent = t.dashReady ? "READY" : "RECHARGING";
    $("#tel-mode").textContent = isDemo
      ? t.paused
        ? "DEMO · PAUSED"
        : "AUTOPILOT"
      : "HUMAN INPUT";
  }

  function wireControls() {
    // Mobile nav toggle
    const menuToggle = $("#menu-toggle");
    const navLinks = $("#nav-links");
    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape" || menuToggle.getAttribute("aria-expanded") !== "true") return;
      event.preventDefault();
      menuToggle.click();
      menuToggle.focus();
    });
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    $$("a", navLinks).forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    // Opening stage buttons
    $("#btn-play").addEventListener("click", (e) => enterPlayMode(e.currentTarget));
    $("#btn-toggle-demo").addEventListener("click", () => {
      if (engine) engine.togglePause();
    });
    $("#btn-play-from-lab").addEventListener("click", (e) => {
      window.scrollTo({ top: 0, behavior: "smooth" });
      enterPlayMode(e.currentTarget);
    });

    // Play HUD buttons
    $("#hud-pause-btn").addEventListener("click", () => {
      if (engine) engine.togglePause();
    });
    $("#hud-reset-btn").addEventListener("click", () => {
      if (engine) engine.resetRun(true);
    });
    $("#hud-audio-btn").addEventListener("click", (e) => {
      audioOn = !audioOn;
      if (engine) engine.setAudioEnabled(audioOn);
      e.currentTarget.setAttribute("aria-pressed", audioOn ? "true" : "false");
      e.currentTarget.textContent = audioOn ? "Sound: On" : "Sound: Off";
    });
    $("#hud-touch-btn").addEventListener("click", (e) => {
      const stage = $("#stage");
      const active = stage.classList.toggle("show-touch");
      e.currentTarget.setAttribute("aria-pressed", active ? "true" : "false");
    });
    $("#hud-exit-btn").addEventListener("click", exitPlayMode);

    // Completion overlay buttons
    $("#btn-play-again").addEventListener("click", () => {
      if (engine) engine.resetRun(true);
    });
    $("#btn-back-title").addEventListener("click", exitPlayMode);

    // Multi-touch / pointer-captured on-screen pad
    $$("[data-touch-control]").forEach((btn) => {
      const ctrl = btn.dataset.touchControl;
      const press = (e) => {
        e.preventDefault();
        btn.classList.add("is-active");
        if (btn.setPointerCapture && e.pointerId !== undefined) {
          try {
            btn.setPointerCapture(e.pointerId);
          } catch (_err) {}
        }
        if (engine) engine.setTouchInput(ctrl, true);
      };
      const release = (e) => {
        e.preventDefault();
        btn.classList.remove("is-active");
        if (engine) engine.setTouchInput(ctrl, false);
      };
      btn.addEventListener("pointerdown", press);
      btn.addEventListener("pointerup", release);
      btn.addEventListener("pointercancel", release);
      btn.addEventListener("lostpointercapture", release);
    });

    // Project selector tabs (click + roving Left/Right keyboard navigation)
    const selector = $("#project-selector");
    selector.addEventListener("click", (e) => {
      const btn = e.target.closest(".project-tab");
      if (!btn) return;
      renderActiveBreakdown(btn.dataset.project);
    });

    selector.addEventListener("keydown", (e) => {
      const tabs = $$(".project-tab", selector);
      const currentIdx = tabs.indexOf(document.activeElement);
      if (currentIdx === -1) return;
      let nextIdx = -1;
      if (e.key === "ArrowRight") nextIdx = (currentIdx + 1) % tabs.length;
      else if (e.key === "ArrowLeft") nextIdx = (currentIdx - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") nextIdx = 0;
      else if (e.key === "End") nextIdx = tabs.length - 1;
      if (nextIdx !== -1) {
        e.preventDefault();
        tabs[nextIdx].focus();
        renderActiveBreakdown(tabs[nextIdx].dataset.project);
      }
    });

    // 1-click Copy Email with accessible feedback
    $("#btn-copy-email").addEventListener("click", () => {
      const email = CONTENT.profile.email;
      const feedback = $("#copy-feedback");
      const confirmCopy = () => {
        feedback.textContent = "Copied " + email;
        window.setTimeout(() => {
          feedback.textContent = "";
        }, 3200);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(email)
          .then(confirmCopy)
          .catch(() => {
            fallbackCopy(email);
            confirmCopy();
          });
      } else {
        fallbackCopy(email);
        confirmCopy();
      }
    });
  }

  function fallbackCopy(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
    } catch (_err) {}
    document.body.removeChild(area);
  }

  // ---- Boot ----

  function init() {
    populateFromContent();
    wireControls();

    const canvas = $("#frostline-canvas");
    if (canvas && window.FrostlineEngine) {
      engine = new window.FrostlineEngine(canvas, {
        tuning: CONTENT.heroGame.presets[0],
        onStateChange: syncTelemetryUI
      });
    }

    renderActiveBreakdown(activeProjectId);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
