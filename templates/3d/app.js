/* ==========================================================================
   Maren Solberg — Exhibition Portfolio Interaction Script
   Zero external runtime dependencies. Safe for file:// and HTTP viewing.
   ========================================================================== */
(function () {
  "use strict";

  const content = window.PORTFOLIO_CONTENT;
  if (!content) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ------------------------------------------------------------------------
     1. Hydrate editable copy from content.js (no build tooling required)
     ------------------------------------------------------------------------ */
  function getByPath(obj, path) {
    return path.split(".").reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : undefined), obj);
  }

  document.querySelectorAll("[data-bind]").forEach((el) => {
    const val = getByPath(content, el.dataset.bind);
    if (typeof val === "string") el.textContent = val;
  });

  if (content.persona && content.persona.name && content.persona.headline) {
    document.title = content.persona.name + " — " + content.persona.headline;
  }

  const directEmail = document.getElementById("direct-email-link");
  if (directEmail && content.persona.email) {
    directEmail.textContent = content.persona.email;
    directEmail.href = "mailto:" + content.persona.email;
  }

  function renderSpecList(containerId, items) {
    const dl = document.getElementById(containerId);
    if (!dl || !Array.isArray(items)) return;
    dl.innerHTML = items
      .map(
        (row) =>
          `<div class="spec-row"><dt>${escapeHtml(row.label)}</dt><dd>${escapeHtml(row.value)}</dd></div>`
      )
      .join("");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  renderSpecList("kestrel-specs", content.heroPiece.specs);
  renderSpecList("vesper-specs", content.secondaryPieces.vesper.specs);
  renderSpecList("silo-specs", content.secondaryPieces.silo.specs);

  const decisionsUl = document.getElementById("kestrel-decisions");
  if (decisionsUl && Array.isArray(content.heroPiece.decisions)) {
    decisionsUl.innerHTML = content.heroPiece.decisions
      .map((d) => `<li><h3>${escapeHtml(d.title)}</h3><p>${escapeHtml(d.detail)}</p></li>`)
      .join("");
  }

  document.querySelectorAll("#pipeline-stages .pipeline-step").forEach((item, i) => {
    const step = content.pipeline.stages[i];
    if (step) {
      item.querySelector("h3").textContent = step.stage;
      item.querySelector("p").textContent = step.summary;
    }
  });

  const stackDl = document.getElementById("pipeline-stack");
  if (stackDl && Array.isArray(content.pipeline.stack)) {
    stackDl.innerHTML = content.pipeline.stack
      .map((s) => `<div class="spec-row"><dt>${escapeHtml(s.category)}</dt><dd>${escapeHtml(s.tools)}</dd></div>`)
      .join("");
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer (Escape dismissal + focus return)
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  function setMenuOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileDrawer.dataset.open = String(open);
    mobileDrawer.hidden = !open;
    if (!open) menuToggle.focus();
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      if (isOpen) {
        setMenuOpen(false);
      } else {
        menuToggle.setAttribute("aria-expanded", "true");
        mobileDrawer.dataset.open = "true";
        mobileDrawer.hidden = false;
        const firstLink = mobileDrawer.querySelector("a");
        if (firstLink) firstLink.focus();
      }
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileDrawer.dataset.open = "false";
        mobileDrawer.hidden = true;
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Kestrel-04 Synchronized 4-Pass 24-Angle Interactive Turntable
     Static high-res beauty loads immediately; turntable frames decode smoothly.
     ------------------------------------------------------------------------ */
  const kestrelStage = document.getElementById("kestrel-stage");
  const kestrelImg = document.getElementById("kestrel-image");
  const kestrelReadout = document.getElementById("kestrel-readout");
  const kestrelSlider = document.getElementById("kestrel-angle");
  const kestrelSpinBtn = document.getElementById("kestrel-spin");
  const kestrelSpinLabel = document.getElementById("kestrel-spin-label");
  const kestrelPassSummary = document.getElementById("kestrel-pass-summary");
  const kestrelPassBtns = Array.from(document.querySelectorAll("#kestrel-pass-group .pass-btn"));

  const frameCount = content.heroPiece.frameCount || 24;
  const passMap = new Map(content.heroPiece.passes.map((p) => [p.id, p]));
  const preloadCache = new Map();

  let currentPass = "beauty";
  let currentFrame = 0;
  let isSpinning = false;
  let spinTimer = null;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartFrame = 0;

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function framePath(passId, idx) {
    if (passId === "beauty" && idx === 0 && !preloadCache.has("beauty:0")) {
      return content.heroPiece.staticBeauty;
    }
    const p = passMap.get(passId);
    return (p ? p.basePath : "assets/kestrel/beauty/") + pad2(idx) + ".webp";
  }

  function preloadPass(passId) {
    const p = passMap.get(passId);
    if (!p) return;
    for (let i = 0; i < frameCount; i++) {
      const key = passId + ":" + i;
      if (preloadCache.has(key)) continue;
      const im = new Image();
      im.decoding = "async";
      im.src = p.basePath + pad2(i) + ".webp";
      preloadCache.set(key, im);
    }
  }

  function updateKestrelView() {
    if (!kestrelImg) return;
    const deg = Math.round((currentFrame * 360) / frameCount) % 360;
    const degStr = String(deg).padStart(3, "0") + "°";
    const passInfo = passMap.get(currentPass);
    const targetSrc =
      currentPass === "beauty" && currentFrame === 0
        ? content.heroPiece.staticBeauty
        : passInfo.basePath + pad2(currentFrame) + ".webp";

    const cached = preloadCache.get(currentPass + ":" + currentFrame);
    if (cached && cached.complete && cached.naturalWidth > 0) {
      kestrelImg.src = cached.src;
    } else {
      kestrelImg.src = targetSrc;
    }

    if (kestrelReadout) {
      kestrelReadout.textContent = `${degStr} · ${passInfo.label}`;
    }
    if (kestrelSlider) {
      kestrelSlider.value = String(currentFrame);
      kestrelSlider.setAttribute("aria-valuetext", `${deg} degrees, ${passInfo.label} pass`);
    }
    if (kestrelPassSummary && passInfo) {
      kestrelPassSummary.textContent = passInfo.summary;
    }
  }

  function setPass(passId) {
    if (!passMap.has(passId)) return;
    currentPass = passId;
    preloadPass(passId);
    kestrelPassBtns.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.pass === passId));
    });
    updateKestrelView();
  }

  function stepFrame(delta) {
    currentFrame = (currentFrame + delta + frameCount) % frameCount;
    if (kestrelStage) kestrelStage.classList.add("has-interacted");
    updateKestrelView();
  }

  function stopSpin() {
    isSpinning = false;
    if (spinTimer) {
      clearInterval(spinTimer);
      spinTimer = null;
    }
    if (kestrelSpinBtn) {
      kestrelSpinBtn.setAttribute("aria-pressed", "false");
      kestrelSpinBtn.setAttribute("aria-label", "Start turntable rotation");
    }
    if (kestrelSpinLabel) kestrelSpinLabel.textContent = "Spin";
  }

  function startSpin() {
    if (prefersReducedMotion.matches) {
      stepFrame(3);
      return;
    }
    preloadPass(currentPass);
    isSpinning = true;
    if (kestrelStage) kestrelStage.classList.add("has-interacted");
    if (kestrelSpinBtn) {
      kestrelSpinBtn.setAttribute("aria-pressed", "true");
      kestrelSpinBtn.setAttribute("aria-label", "Pause turntable rotation");
    }
    if (kestrelSpinLabel) kestrelSpinLabel.textContent = "Pause";
    spinTimer = setInterval(() => {
      stepFrame(1);
    }, 150);
  }

  kestrelPassBtns.forEach((btn) => {
    btn.addEventListener("pointerenter", () => preloadPass(btn.dataset.pass), { once: true });
    btn.addEventListener("focus", () => preloadPass(btn.dataset.pass), { once: true });
    btn.addEventListener("click", () => setPass(btn.dataset.pass));
  });

  if (kestrelSlider) {
    kestrelSlider.addEventListener("input", () => {
      stopSpin();
      preloadPass(currentPass);
      currentFrame = Number(kestrelSlider.value) % frameCount;
      if (kestrelStage) kestrelStage.classList.add("has-interacted");
      updateKestrelView();
    });
  }

  if (kestrelSpinBtn) {
    kestrelSpinBtn.addEventListener("click", () => {
      if (isSpinning) stopSpin();
      else startSpin();
    });
  }

  if (kestrelStage) {
    kestrelStage.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      stopSpin();
      preloadPass(currentPass);
      isDragging = true;
      dragStartX = e.clientX;
      dragStartFrame = currentFrame;
      kestrelStage.classList.add("is-dragging", "has-interacted");
      kestrelStage.setPointerCapture(e.pointerId);
    });

    kestrelStage.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      const pixelsPerStep = Math.max(14, Math.round(kestrelStage.clientWidth / 28));
      const frameDelta = Math.round(dx / pixelsPerStep);
      const next = ((dragStartFrame - frameDelta) % frameCount + frameCount) % frameCount;
      if (next !== currentFrame) {
        currentFrame = next;
        updateKestrelView();
      }
    });

    const endDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      kestrelStage.classList.remove("is-dragging");
    };
    kestrelStage.addEventListener("pointerup", endDrag);
    kestrelStage.addEventListener("pointercancel", endDrag);

    kestrelStage.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        stopSpin();
        preloadPass(currentPass);
        stepFrame(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stopSpin();
        preloadPass(currentPass);
        stepFrame(-1);
      } else if (e.key === "Home") {
        e.preventDefault();
        stopSpin();
        currentFrame = 0;
        updateKestrelView();
      } else if (e.key === " ") {
        e.preventDefault();
        if (isSpinning) stopSpin();
        else startSpin();
      } else if (e.key === "1") setPass("beauty");
      else if (e.key === "2") setPass("material");
      else if (e.key === "3") setPass("clay");
      else if (e.key === "4") setPass("wire");
    });
  }

  // Gently preload Beauty turntable frames after first paint without blocking static hero
  const idleLoad = window.requestIdleCallback || ((cb) => setTimeout(cb, 600));
  idleLoad(() => preloadPass("beauty"));

  /* ------------------------------------------------------------------------
     4. Material Calibration Swatch Inspector (Section 4)
     ------------------------------------------------------------------------ */
  const swatchMap = new Map(content.materialsBoard.swatches.map((s) => [s.id, s]));
  const swatchTriggers = Array.from(document.querySelectorAll("[data-swatch]"));
  const swatchNameEl = document.getElementById("swatch-name");
  const swatchNoteEl = document.getElementById("swatch-note");

  function selectSwatch(id) {
    const sw = swatchMap.get(id);
    if (!sw) return;
    swatchTriggers.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.swatch === id));
    });
    if (swatchNameEl) swatchNameEl.textContent = sw.name;
    if (swatchNoteEl) swatchNoteEl.textContent = sw.note;
    renderSpecList("swatch-metrics", sw.metrics);
  }

  swatchTriggers.forEach((btn) => {
    btn.addEventListener("click", () => selectSwatch(btn.dataset.swatch));
  });

  /* ------------------------------------------------------------------------
     5. Vesper-02 Multi-Pass Viewer + Interactive Beauty/Wire Wipe (Section 5)
     ------------------------------------------------------------------------ */
  const vesperPassMap = new Map(content.secondaryPieces.vesper.passes.map((p) => [p.id, p]));
  const vesperBaseImg = document.getElementById("vesper-base-img");
  const vesperOverlayImg = document.getElementById("vesper-overlay-img");
  const vesperWipeWrap = document.getElementById("vesper-wipe-wrap");
  const vesperDivider = document.getElementById("vesper-divider");
  const vesperRange = document.getElementById("vesper-wipe-range");
  const vesperBadges = document.getElementById("vesper-badges");
  const vesperLeftTag = document.getElementById("vesper-left-tag");
  const vesperWipeToggle = document.getElementById("vesper-wipe-toggle");
  const vesperPassBtns = Array.from(document.querySelectorAll("[data-vesper-pass]"));

  let vesperWipeActive = false;
  let vesperCurrentPass = "beauty";

  function applyWipePosition(pct) {
    if (!vesperWipeWrap || !vesperDivider) return;
    const clamped = Math.max(5, Math.min(95, Number(pct)));
    vesperWipeWrap.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
    vesperDivider.style.left = clamped + "%";
  }

  function setVesperWipe(active) {
    vesperWipeActive = active;
    if (vesperWipeToggle) vesperWipeToggle.setAttribute("aria-pressed", String(active));
    if (vesperWipeWrap) vesperWipeWrap.hidden = !active;
    if (vesperDivider) vesperDivider.hidden = !active;
    if (vesperRange) vesperRange.hidden = !active;
    if (vesperBadges) vesperBadges.hidden = !active;

    if (active) {
      const beauty = vesperPassMap.get("beauty");
      const comparePass = vesperPassMap.get(vesperCurrentPass === "beauty" ? "wire" : vesperCurrentPass);
      if (vesperBaseImg && beauty) {
        vesperBaseImg.src = beauty.src;
        vesperBaseImg.alt = beauty.alt;
      }
      if (vesperOverlayImg && comparePass) {
        vesperOverlayImg.src = comparePass.src;
        vesperOverlayImg.alt = comparePass.alt;
      }
      if (vesperLeftTag && comparePass) {
        vesperLeftTag.textContent = comparePass.label;
      }
      applyWipePosition(vesperRange ? vesperRange.value : 50);
    } else {
      const p = vesperPassMap.get(vesperCurrentPass);
      if (vesperBaseImg && p) {
        vesperBaseImg.src = p.src;
        vesperBaseImg.alt = p.alt;
      }
    }
  }

  vesperPassBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      vesperCurrentPass = btn.dataset.vesperPass;
      vesperPassBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      if (vesperWipeActive && vesperCurrentPass !== "beauty") {
        setVesperWipe(true);
      } else {
        setVesperWipe(false);
      }
    });
  });

  if (vesperWipeToggle) {
    vesperWipeToggle.addEventListener("click", () => {
      setVesperWipe(!vesperWipeActive);
    });
  }

  if (vesperRange) {
    vesperRange.addEventListener("input", () => applyWipePosition(vesperRange.value));
  }

  /* ------------------------------------------------------------------------
     6. Silo-09 Render Pass Switcher (Section 6)
     ------------------------------------------------------------------------ */
  const siloPassMap = new Map(content.secondaryPieces.silo.passes.map((p) => [p.id, p]));
  const siloImg = document.getElementById("silo-image");
  const siloStatus = document.getElementById("silo-status");
  const siloBtns = Array.from(document.querySelectorAll("[data-silo-pass]"));
  let siloCurrentPass = "beauty";

  siloBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const info = siloPassMap.get(btn.dataset.siloPass);
      if (!info) return;
      siloCurrentPass = info.id;
      siloBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      if (siloImg) {
        siloImg.src = info.src;
        siloImg.alt = info.alt;
      }
      if (siloStatus) {
        siloStatus.textContent = `${info.label} Pass · ${content.secondaryPieces.silo.year}`;
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. Accessible Native <dialog> Lightbox (Escape dismissal & focus return)
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById("plate-lightbox");
  const lbTitle = document.getElementById("lightbox-title");
  const lbImg = document.getElementById("lightbox-img");
  const lbCaption = document.getElementById("lightbox-caption");
  const lbClose = document.getElementById("lightbox-close");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");

  let lbIndex = 0;
  let lbTriggerEl = null;

  function getLightboxPlates() {
    const passInfo = passMap.get(currentPass);
    const deg = Math.round((currentFrame * 360) / frameCount) % 360;
    const siloInfo = siloPassMap.get(siloCurrentPass);
    return [
      {
        title: `${content.heroPiece.title} — ${passInfo.label} (${String(deg).padStart(3, "0")}°)`,
        src: currentPass === "beauty" && currentFrame === 0 ? content.heroPiece.staticBeauty : passInfo.basePath + pad2(currentFrame) + ".webp",
        caption: passInfo.summary,
        alt: kestrelImg ? kestrelImg.alt : content.heroPiece.title
      },
      {
        title: content.heroPiece.details[0].title,
        src: content.heroPiece.details[0].src,
        caption: content.heroPiece.details[0].caption,
        alt: content.heroPiece.details[0].alt
      },
      {
        title: content.heroPiece.details[1].title,
        src: content.heroPiece.details[1].src,
        caption: content.heroPiece.details[1].caption,
        alt: content.heroPiece.details[1].alt
      },
      {
        title: `${content.secondaryPieces.vesper.title} — 90 mm Optical Macro`,
        src: content.secondaryPieces.vesper.macroSrc,
        caption: "90 mm optical macro inspecting coated front glass element, focus knurling, and anodized vermilion shutter collar.",
        alt: content.secondaryPieces.vesper.macroAlt
      },
      {
        title: `${content.secondaryPieces.silo.title} — ${siloInfo.label}`,
        src: siloInfo.src,
        caption: content.secondaryPieces.silo.summary,
        alt: siloInfo.alt
      }
    ];
  }

  function renderLightboxPlate(idx) {
    const plates = getLightboxPlates();
    lbIndex = (idx + plates.length) % plates.length;
    const p = plates[lbIndex];
    if (lbTitle) lbTitle.textContent = p.title;
    if (lbImg) {
      lbImg.src = p.src;
      lbImg.alt = p.alt;
    }
    if (lbCaption) lbCaption.textContent = p.caption;
  }

  function openLightbox(index, triggerEl) {
    if (!lightbox || typeof lightbox.showModal !== "function") return;
    lbTriggerEl = triggerEl || document.activeElement;
    renderLightboxPlate(index);
    lightbox.showModal();
    if (lbClose) lbClose.focus();
  }

  if (lightbox) {
    lightbox.addEventListener("close", () => {
      if (lbTriggerEl && typeof lbTriggerEl.focus === "function") {
        lbTriggerEl.focus();
      }
    });

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) lightbox.close();
    });

    lightbox.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        renderLightboxPlate(lbIndex - 1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        renderLightboxPlate(lbIndex + 1);
      }
    });
  }

  if (lbClose) lbClose.addEventListener("click", () => lightbox.close());
  if (lbPrev) lbPrev.addEventListener("click", () => renderLightboxPlate(lbIndex - 1));
  if (lbNext) lbNext.addEventListener("click", () => renderLightboxPlate(lbIndex + 1));

  const kestrelExpandBtn = document.getElementById("kestrel-expand");
  if (kestrelExpandBtn) {
    kestrelExpandBtn.addEventListener("click", () => openLightbox(0, kestrelExpandBtn));
  }

  document.querySelectorAll("[data-lightbox-index]").forEach((btn) => {
    btn.addEventListener("click", () => openLightbox(Number(btn.dataset.lightboxIndex), btn));
  });

  const siloExpandBtn = document.getElementById("silo-expand");
  if (siloExpandBtn) {
    siloExpandBtn.addEventListener("click", () => openLightbox(4, siloExpandBtn));
  }

  /* ------------------------------------------------------------------------
     8. Working Contact Actions: Copy Email + Offline Email Draft Composer
     ------------------------------------------------------------------------ */
  async function copyText(str) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(str);
        return true;
      } catch (_) {}
    }
    const ta = document.createElement("textarea");
    ta.value = str;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {}
    document.body.removeChild(ta);
    return ok;
  }

  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyEmailStatus = document.getElementById("copy-email-status");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = content.persona.email;
      const ok = await copyText(email);
      if (copyEmailStatus) {
        copyEmailStatus.textContent = ok
          ? `Copied ${email} to clipboard.`
          : `Email address: ${email}`;
      }
      copyEmailBtn.textContent = ok ? "Copied" : "Copy email";
      setTimeout(() => {
        copyEmailBtn.textContent = "Copy email";
      }, 2200);
    });
  }

  const inquiryForm = document.getElementById("inquiry-form");
  const copyBriefBtn = document.getElementById("copy-brief-btn");
  const formFeedback = document.getElementById("form-feedback");

  function buildBriefPayload() {
    const name = (document.getElementById("inq-name")?.value || "").trim() || "Prospective collaborator";
    const scope = (document.getElementById("inq-scope")?.value || "3D Commission").trim();
    const notes =
      (document.getElementById("inq-notes")?.value || "").trim() ||
      "Hello Maren, I would like to discuss a 3D modeling / look-dev project.";
    const subject = `${scope} — ${name}`;
    const body = `Hi ${content.persona.name.split(" ")[0]},\n\nFrom: ${name}\nInquiry: ${scope}\n\n${notes}\n`;
    return { subject, body, email: content.persona.email };
  }

  if (inquiryForm) {
    inquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const { subject, body, email } = buildBriefPayload();
      const mailtoUrl = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;
      if (formFeedback) {
        formFeedback.textContent = `Prepared draft addressed to ${email}. If no mail app opened, use "Copy brief text".`;
      }
    });
  }

  if (copyBriefBtn) {
    copyBriefBtn.addEventListener("click", async () => {
      const { subject, body, email } = buildBriefPayload();
      const fullText = `To: ${email}\nSubject: ${subject}\n\n${body}`;
      const ok = await copyText(fullText);
      if (formFeedback) {
        formFeedback.textContent = ok
          ? `Copied full inquiry draft for ${email}.`
          : `Could not access clipboard; write directly to ${email}.`;
      }
    });
  }
})();
