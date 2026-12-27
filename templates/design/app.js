/**
 * Vanilla JS controller for Maren Koster — Swiss Graphic & Interface Design Portfolio.
 * Works directly from disk (file://) with zero external dependencies.
 */
(function () {
  "use strict";

  var data = window.PORTFOLIO_CONTENT;
  if (!data) return;

  function getPath(obj, path) {
    return path.split(".").reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : undefined;
    }, obj);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* Bind plain text nodes from content.js */
  document.querySelectorAll("[data-bind]").forEach(function (el) {
    var val = getPath(data, el.getAttribute("data-bind"));
    if (typeof val === "string") el.textContent = val;
  });

  document.querySelectorAll("[data-study]").forEach(function (el) {
    var val = getPath(data.studies, el.getAttribute("data-study"));
    if (typeof val === "string") el.textContent = val;
  });

  /* Sync email links */
  var mailHref = "mailto:" + data.profile.email;
  ["contact-email-link", "cv-email-link", "cv-mailto-btn"].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.setAttribute("href", mailHref);
    if (id !== "cv-mailto-btn") el.textContent = data.profile.email;
  });

  var page = document.body.getAttribute("data-page");
  if (page === "cv") {
    initCV();
    return;
  }

  initHeroAndPractice();
  initMobileDrawer();
  initStudy("klangbau");
  initStudy("meridian");
  initComparison("klangbau");
  initComparison("meridian");
  initProjectIndex();
  initSpecimen();
  initCopyEmail();

  /* ========================================================================
     Hero, Practice & Capabilities
     ======================================================================== */
  function initHeroAndPractice() {
    var hero = data.profile.heroArtwork;
    var heroImg = document.getElementById("hero-artwork-img");
    if (heroImg && hero) {
      heroImg.src = hero.src;
      heroImg.alt = hero.alt;
    }
    var heroCap = document.getElementById("hero-artwork-caption");
    if (heroCap && hero) heroCap.textContent = hero.caption;
    var heroSpec = document.getElementById("hero-artwork-spec");
    if (heroSpec && hero) heroSpec.textContent = hero.spec;

    var capList = document.getElementById("capabilities-list");
    if (capList && Array.isArray(data.capabilities)) {
      capList.innerHTML = data.capabilities
        .map(function (c) {
          return (
            "<li><strong>" +
            escapeHtml(c.area) +
            "</strong><span>" +
            escapeHtml(c.scope) +
            "</span></li>"
          );
        })
        .join("");
    }
  }

  /* ========================================================================
     Mobile Navigation Drawer (with Escape dismissal & focus return)
     ======================================================================== */
  function initMobileDrawer() {
    var toggle = document.getElementById("menu-toggle");
    var drawer = document.getElementById("mobile-drawer");
    var closeBtn = document.getElementById("menu-close");
    if (!toggle || !drawer || !closeBtn) return;

    function openDrawer() {
      drawer.hidden = false;
      toggle.setAttribute("aria-expanded", "true");
      closeBtn.focus();
    }

    function closeDrawer(returnFocus) {
      if (drawer.hidden) return;
      drawer.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      if (returnFocus) toggle.focus();
    }

    toggle.addEventListener("click", openDrawer);
    closeBtn.addEventListener("click", function () {
      closeDrawer(true);
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        closeDrawer(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !drawer.hidden) {
        e.preventDefault();
        closeDrawer(true);
      }
    });
  }

  /* ========================================================================
     Deep Studies: Plates, Iteration Steppers & Verifiable Outcomes
     ======================================================================== */
  function initStudy(key) {
    var study = data.studies[key];
    if (!study) return;

    var appImg = document.getElementById(key + "-app-img");
    var appCap = document.getElementById(key + "-app-caption");
    var appSpec = document.getElementById(key + "-app-spec");
    if (appImg && study.applicationPlate) {
      appImg.src = study.applicationPlate.src;
      appImg.alt = study.applicationPlate.alt;
    }
    if (appCap && study.applicationPlate) appCap.textContent = study.applicationPlate.caption;
    if (appSpec && study.applicationPlate) appSpec.textContent = study.applicationPlate.spec;

    /* Outcomes */
    var outWrap = document.getElementById(key + "-outcomes");
    if (outWrap && Array.isArray(study.outcomes)) {
      outWrap.innerHTML = study.outcomes
        .map(function (item) {
          return (
            '<div class="outcome-item">' +
            '<div class="outcome-val tnum">' +
            escapeHtml(item.metric) +
            "</div>" +
            "<p>" +
            escapeHtml(item.detail) +
            "</p></div>"
          );
        })
        .join("");
    }

    /* Iterations */
    var tabsEl = document.getElementById(key + "-iter-tabs");
    var imgEl = document.getElementById(key + "-iter-img");
    var headEl = document.getElementById(key + "-iter-heading");
    var sumEl = document.getElementById(key + "-iter-summary");
    var noteEl = document.getElementById(key + "-iter-note");
    if (!tabsEl || !Array.isArray(study.iterations)) return;

    var activeIndex = study.iterations.length - 1;

    function renderIteration(idx) {
      activeIndex = idx;
      var step = study.iterations[idx];
      if (!step) return;
      imgEl.src = step.image;
      imgEl.alt = step.alt;
      headEl.textContent = step.heading;
      sumEl.textContent = step.summary;
      noteEl.textContent = step.note;

      tabsEl.querySelectorAll("button").forEach(function (btn, bIdx) {
        btn.setAttribute("aria-pressed", String(bIdx === idx));
      });
    }

    tabsEl.innerHTML = study.iterations
      .map(function (step, idx) {
        return (
          '<button type="button" class="iter-btn" data-step="' +
          idx +
          '" aria-pressed="' +
          String(idx === activeIndex) +
          '">' +
          escapeHtml(step.label) +
          "</button>"
        );
      })
      .join("");

    tabsEl.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-step]");
      if (!btn) return;
      renderIteration(Number(btn.getAttribute("data-step")));
    });

    renderIteration(activeIndex);
  }

  /* ========================================================================
     Interactive Visual Decision Comparison (Drag + Range + Presets)
     ======================================================================== */
  function initComparison(key) {
    var study = data.studies[key];
    var widget = document.querySelector('[data-compare="' + key + '"]');
    if (!study || !study.comparison || !widget) return;

    var stage = widget.querySelector(".compare-stage");
    var range = document.getElementById("compare-range-" + key);
    var readout = document.querySelector('[data-compare-readout="' + key + '"]');
    var presetGroup = document.querySelector('[data-compare-presets="' + key + '"]');
    var tableBody = document.querySelector("#" + key + "-compare-table tbody");

    if (tableBody && Array.isArray(study.comparison.points)) {
      tableBody.innerHTML = study.comparison.points
        .map(function (pt) {
          return (
            "<tr>" +
            '<td data-label="Area">' +
            escapeHtml(pt.aspect) +
            "</td>" +
            '<td data-label="Before">' +
            escapeHtml(pt.before) +
            "</td>" +
            '<td data-label="After">' +
            escapeHtml(pt.after) +
            "</td>" +
            "</tr>"
          );
        })
        .join("");
    }

    function setSplit(val) {
      var clamped = Math.max(0, Math.min(100, Math.round(Number(val))));
      stage.style.setProperty("--pos", clamped + "%");
      range.value = String(clamped);
      if (readout) {
        readout.textContent =
          clamped === 100
            ? "Before"
            : clamped === 0
              ? "After"
              : clamped + "% / " + (100 - clamped) + "%";
      }
      if (presetGroup) {
        presetGroup.querySelectorAll("button[data-value]").forEach(function (btn) {
          btn.setAttribute("aria-pressed", String(Number(btn.getAttribute("data-value")) === clamped));
        });
      }
    }

    range.addEventListener("input", function () {
      setSplit(range.value);
    });

    if (presetGroup) {
      presetGroup.addEventListener("click", function (e) {
        var btn = e.target.closest("button[data-value]");
        if (!btn) return;
        setSplit(btn.getAttribute("data-value"));
      });
    }

    /* Pointer drag directly across the comparison plate */
    var dragging = false;
    function updateFromPointer(clientX) {
      var rect = stage.getBoundingClientRect();
      if (!rect.width) return;
      var pct = ((clientX - rect.left) / rect.width) * 100;
      setSplit(pct);
    }

    stage.addEventListener("pointerdown", function (e) {
      dragging = true;
      stage.setPointerCapture(e.pointerId);
      updateFromPointer(e.clientX);
    });
    stage.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      updateFromPointer(e.clientX);
    });
    stage.addEventListener("pointerup", function () {
      dragging = false;
    });
    stage.addEventListener("pointercancel", function () {
      dragging = false;
    });

    var defaultSplit = key === "klangbau" ? 24 : 19;
    setSplit(defaultSplit);
  }

  /* ========================================================================
     Personal Project Index (Filterable List + Visual Sheets + Detail Dialog)
     ======================================================================== */
  function initProjectIndex() {
    var items = data.indexProjects || [];
    var rowsEl = document.getElementById("index-rows");
    var previewEl = document.getElementById("index-preview");
    var sheetsEl = document.getElementById("index-sheets-view");
    var listViewEl = document.getElementById("index-list-view");
    var filtersEl = document.getElementById("index-filters");
    var listBtn = document.getElementById("view-list-btn");
    var sheetsBtn = document.getElementById("view-sheets-btn");

    var dialog = document.getElementById("project-dialog");
    var dialogTitle = document.getElementById("dialog-title");
    var dialogSub = document.getElementById("dialog-subtitle");
    var dialogBody = document.getElementById("dialog-body");
    var dialogClose = document.getElementById("dialog-close");

    if (!rowsEl || !previewEl || !sheetsEl) return;

    var activeFilter = "All";
    var activeMode = "list";
    var selectedId = items[0] ? items[0].id : null;
    var lastTrigger = null;

    function getFiltered() {
      if (activeFilter === "All") return items;
      return items.filter(function (item) {
        return item.category === activeFilter;
      });
    }

    function renderPreview(item) {
      if (!item) return;
      selectedId = item.id;

      var mediaHtml =
        '<div class="index-preview-img"><img src="' +
        escapeHtml(item.image) +
        '" alt="' +
        escapeHtml(item.alt) +
        '"></div>';

      var actionHtml = item.studyAnchor
        ? '<a class="btn btn-primary" href="' +
          escapeHtml(item.studyAnchor) +
          '">' +
          escapeHtml(item.actionLabel || "Read full study") +
          "</a>"
        : '<button type="button" class="btn" data-open-dialog="' +
          escapeHtml(item.id) +
          '">Inspect specification</button>';

      previewEl.innerHTML =
        mediaHtml +
        "<h3>" +
        escapeHtml(item.title) +
        "</h3>" +
        "<p>" +
        escapeHtml(item.summary) +
        "</p>" +
        '<div class="index-preview-spec">' +
        escapeHtml(item.specs || item.deliverables) +
        "</div>" +
        actionHtml;

      rowsEl.querySelectorAll(".index-trigger").forEach(function (btn) {
        btn.setAttribute("aria-current", String(btn.getAttribute("data-id") === item.id));
      });
    }

    function openDetail(item, triggerEl) {
      if (item.studyAnchor) {
        window.location.hash = item.studyAnchor;
        var target = document.querySelector(item.studyAnchor);
        if (target) target.scrollIntoView();
        return;
      }
      if (!dialog) return;
      lastTrigger = triggerEl || document.activeElement;
      dialogTitle.textContent = item.title;
      dialogSub.textContent = item.category + " · " + item.year + " · " + item.deliverables;

      var bodyMedia =
        '<div class="plate-frame" style="margin-bottom:18px"><img src="' +
        escapeHtml(item.image) +
        '" alt="' +
        escapeHtml(item.alt) +
        '"></div>';

      var footerAction =
        '<a class="btn" href="#contact" id="dialog-contact-link">Jump to contact</a>';

      dialogBody.innerHTML =
        bodyMedia +
        '<p style="margin-bottom:12px">' +
        escapeHtml(item.summary) +
        "</p>" +
        '<p class="mono" style="font-size:0.84rem;color:var(--ink-muted);margin-bottom:20px">' +
        escapeHtml(item.specs || item.deliverables) +
        "</p>" +
        footerAction;

      var contactLink = document.getElementById("dialog-contact-link");
      if (contactLink) {
        contactLink.addEventListener("click", function () {
          closeDialog(false);
        });
      }

      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
      dialogClose.focus();
    }

    function closeDialog(returnFocus) {
      if (!dialog || !dialog.open) return;
      dialog.close();
      if (returnFocus && lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    if (dialogClose) {
      dialogClose.addEventListener("click", function () {
        closeDialog(true);
      });
    }
    if (dialog) {
      dialog.addEventListener("cancel", function (e) {
        e.preventDefault();
        closeDialog(true);
      });
      dialog.addEventListener("click", function (e) {
        if (e.target === dialog) closeDialog(true);
      });
    }

    function renderIndex() {
      var list = getFiltered();
      if (!list.some(function (x) { return x.id === selectedId; })) {
        selectedId = list[0] ? list[0].id : null;
      }

      /* Render List Rows */
      rowsEl.innerHTML = list
        .map(function (item) {
          var actionText = item.studyAnchor ? "Open study" : "Inspect";
          return (
            '<li class="index-row">' +
            '<button type="button" class="index-trigger" data-id="' +
            escapeHtml(item.id) +
            '" aria-current="' +
            String(item.id === selectedId) +
            '">' +
            '<span class="index-title">' +
            escapeHtml(item.title) +
            "</span>" +
            '<span class="index-cat">' +
            escapeHtml(item.category) +
            "</span>" +
            '<span class="index-year">' +
            escapeHtml(item.year) +
            "</span>" +
            '<span class="index-action">' +
            escapeHtml(actionText) +
            "</span>" +
            "</button></li>"
          );
        })
        .join("");

      /* Render Visual Sheets */
      sheetsEl.innerHTML = list
        .map(function (item) {
          var media =
            '<div class="sheet-media"><img src="' +
            escapeHtml(item.image) +
            '" alt="' +
            escapeHtml(item.alt) +
            '"></div>';

          var btn = item.studyAnchor
            ? '<a class="btn btn-primary" style="margin-top:auto;align-self:flex-start" href="' +
              escapeHtml(item.studyAnchor) +
              '">Read full study</a>'
            : '<button type="button" class="btn" style="margin-top:auto;align-self:flex-start" data-open-dialog="' +
              escapeHtml(item.id) +
              '">Inspect specification</button>';

          return (
            '<article class="sheet-item">' +
            media +
            '<div class="sheet-body">' +
            '<div class="sheet-meta"><span>' +
            escapeHtml(item.category) +
            '</span><span class="mono">' +
            escapeHtml(item.year) +
            "</span></div>" +
            "<h3>" +
            escapeHtml(item.title) +
            "</h3>" +
            "<p>" +
            escapeHtml(item.summary) +
            "</p>" +
            btn +
            "</div></article>"
          );
        })
        .join("");

      var activeItem = list.find(function (x) { return x.id === selectedId; }) || list[0];
      if (activeItem) renderPreview(activeItem);

      listViewEl.hidden = activeMode !== "list";
      sheetsEl.hidden = activeMode !== "sheets";
    }

    rowsEl.addEventListener("mouseover", function (e) {
      var btn = e.target.closest(".index-trigger");
      if (!btn) return;
      var item = items.find(function (x) { return x.id === btn.getAttribute("data-id"); });
      if (item && item.id !== selectedId) renderPreview(item);
    });

    rowsEl.addEventListener("focusin", function (e) {
      var btn = e.target.closest(".index-trigger");
      if (!btn) return;
      var item = items.find(function (x) { return x.id === btn.getAttribute("data-id"); });
      if (item && item.id !== selectedId) renderPreview(item);
    });

    rowsEl.addEventListener("click", function (e) {
      var btn = e.target.closest(".index-trigger");
      if (!btn) return;
      var item = items.find(function (x) { return x.id === btn.getAttribute("data-id"); });
      if (item) openDetail(item, btn);
    });

    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-open-dialog]");
      if (!btn) return;
      var item = items.find(function (x) { return x.id === btn.getAttribute("data-open-dialog"); });
      if (item) openDetail(item, btn);
    });

    filtersEl.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-filter]");
      if (!btn) return;
      activeFilter = btn.getAttribute("data-filter");
      filtersEl.querySelectorAll("button[data-filter]").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      renderIndex();
    });

    listBtn.addEventListener("click", function () {
      activeMode = "list";
      listBtn.setAttribute("aria-pressed", "true");
      sheetsBtn.setAttribute("aria-pressed", "false");
      renderIndex();
    });

    sheetsBtn.addEventListener("click", function () {
      activeMode = "sheets";
      listBtn.setAttribute("aria-pressed", "false");
      sheetsBtn.setAttribute("aria-pressed", "true");
      renderIndex();
    });

    renderIndex();
  }

  /* ========================================================================
     Section 8: Live Swiss Ink Swatches & Type Scale Specimen
     ======================================================================== */
  function initSpecimen() {
    var grid = document.getElementById("swatch-grid");
    if (grid && data.specimen && Array.isArray(data.specimen.swatches)) {
      grid.innerHTML = data.specimen.swatches
        .map(function (s) {
          return (
            '<div class="swatch-card">' +
            '<div class="swatch-chip" style="background:' +
            escapeHtml(s.sampleBg) +
            ";color:" +
            escapeHtml(s.sampleInk) +
            '">' +
            '<span class="mono" style="font-size:0.82rem">' +
            escapeHtml(s.hex) +
            "</span>" +
            "<strong>" +
            escapeHtml(s.name) +
            "</strong></div>" +
            '<div class="swatch-info">' +
            "<div>" +
            escapeHtml(s.role) +
            "</div>" +
            '<span class="mono">' +
            escapeHtml(s.contrast) +
            "</span></div></div>"
          );
        })
        .join("");
    }

    var box = document.getElementById("specimen-box");
    var sample = document.getElementById("specimen-sample");
    var meta = document.getElementById("specimen-meta");
    var gridBtn = document.getElementById("grid-toggle-btn");
    if (!box || !sample || !meta) return;

    var specs = {
      poster: {
        text: "Clear grids survive offset print, wide screens, and 360 px viewports.",
        meta: "Archivo Black 900 · Tracking -0.035em · Line-height 0.96 · Self-hosted OFL 1.1"
      },
      heading: {
        text: "Three-ink typographic hierarchy aligned with responsive HTML layout rules.",
        meta: "Archivo Bold 800 · Tracking -0.025em · Line-height 1.06 · Tabular figures enabled"
      },
      body: {
        text: "Instrument Sans holds crisp counters at 16–17 px across a 64-character reading measure so visitors can scan brief, responsibility, and observable outcomes without fatigue.",
        meta: "Instrument Sans 500 · 17 px / 1.62 line-height · 64 ch max measure · 17.7:1 contrast on #F7F6F2"
      }
    };

    box.querySelectorAll("[data-scale-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.getAttribute("data-scale-btn");
        sample.setAttribute("data-scale", mode);
        sample.textContent = specs[mode].text;
        meta.textContent = specs[mode].meta;
        box.querySelectorAll("[data-scale-btn]").forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
      });
    });

    if (gridBtn) {
      gridBtn.addEventListener("click", function () {
        var on = box.classList.toggle("show-grid");
        gridBtn.setAttribute("aria-pressed", String(on));
        gridBtn.textContent = on ? "Hide 12-column grid" : "Show 12-column grid";
      });
    }
  }

  /* ========================================================================
     Copy Email Button (Clipboard API + file:// safe fallback)
     ======================================================================== */
  function initCopyEmail() {
    var btn = document.getElementById("copy-email-btn");
    var status = document.getElementById("copy-status");
    if (!btn || !status) return;

    function announce(msg) {
      status.textContent = msg;
      window.clearTimeout(announce._t);
      announce._t = window.setTimeout(function () {
        status.textContent = "";
      }, 3600);
    }

    btn.addEventListener("click", function () {
      var email = data.profile.email;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(email)
          .then(function () {
            announce("Copied " + email);
          })
          .catch(function () {
            fallbackCopy(email);
          });
      } else {
        fallbackCopy(email);
      }
    });

    function fallbackCopy(text) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        announce("Copied " + text);
      } catch (err) {
        announce("Email: " + text);
      }
      document.body.removeChild(ta);
    }
  }

  /* ========================================================================
     Printable Demo CV Hydrator (cv.html)
     ======================================================================== */
  function initCV() {
    var cv = data.cv;
    if (!cv) return;

    var sum = document.getElementById("cv-summary");
    if (sum) sum.textContent = cv.summary;

    var expEl = document.getElementById("cv-experience");
    if (expEl && Array.isArray(cv.experience)) {
      expEl.innerHTML = cv.experience
        .map(function (job) {
          var bullets = (job.points || [])
            .map(function (pt) {
              return "<li>" + escapeHtml(pt) + "</li>";
            })
            .join("");
          return (
            '<div class="cv-entry">' +
            '<div class="cv-period">' +
            escapeHtml(job.period) +
            "</div>" +
            "<div><h3>" +
            (job.section ? '<a href="index.html#' + encodeURIComponent(job.section) + '">' + escapeHtml(job.role) + '</a>' : escapeHtml(job.role)) +
            '</h3><div class="cv-org">' +
            escapeHtml(job.org) +
            '</div><ul class="cv-bullets">' +
            bullets +
            "</ul></div></div>"
          );
        })
        .join("");
    }

    var eduEl = document.getElementById("cv-education");
    if (eduEl) eduEl.closest("section").hidden = !cv.education?.length;
    if (eduEl && Array.isArray(cv.education)) {
      eduEl.innerHTML = cv.education
        .map(function (ed) {
          return (
            '<div class="cv-entry" style="margin-bottom:0">' +
            '<div class="cv-period">' +
            escapeHtml(ed.period) +
            "</div>" +
            "<div><h3>" +
            escapeHtml(ed.degree) +
            '</h3><div class="cv-org">' +
            escapeHtml(ed.school) +
            "</div></div></div>"
          );
        })
        .join("");
    }

    function fillList(id, arr) {
      var el = document.getElementById(id);
      if (!el || !Array.isArray(arr)) return;
      el.innerHTML = arr
        .map(function (x) {
          return "<li>" + escapeHtml(x) + "</li>";
        })
        .join("");
    }

    fillList("cv-disciplines", cv.disciplines);
    fillList("cv-tools", cv.tools);
    fillList("cv-languages", cv.languages);

    var printBtn = document.getElementById("cv-print-btn");
    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }
  }
})();
