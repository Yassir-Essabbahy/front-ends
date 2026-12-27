/**
 * Ruth Halvorsen — Writer Portfolio Interactive Script
 * Zero runtime dependencies. Works offline from disk (file://) or HTTP.
 * Derives all word counts and reading times (200 words/minute) directly
 * from sample body text in content.js.
 */

(function () {
  "use strict";

  var data = window.WRITER_PORTFOLIO_CONTENT;
  if (!data) {
    return;
  }

  var WORDS_PER_MINUTE = 200;

  var BUZZWORDS = [
    "next-generation",
    "ai-powered",
    "seamlessly",
    "seamless",
    "empowers",
    "empower",
    "unlock",
    "end-to-end",
    "elevate",
    "transformative",
    "operational excellence",
    "touchpoint",
    "ecosystem",
    "game-changing",
    "beyond thrilled",
    "iconic",
    "ultra-versatile",
    "next level",
    "synergy",
    "leverage",
    "frictionless",
    "solutions",
    "in recent years",
    "upstream timeout",
    "payer eligibility",
    "in order to",
    "very"
  ];

  var state = {
    deskIndex: 0,
    deskMode: "redline",
    activePin: 1,
    clipFilter: "All",
    bioMode: "short",
    readerSampleId: null,
    lastFocusedTrigger: null
  };

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function countWords(text) {
    var trimmed = (text || "").trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  }

  function countSentences(text) {
    var trimmed = (text || "").trim();
    if (!trimmed) return 0;
    var matches = trimmed.match(/[^.!?]+[.!?]+/g);
    if (!matches) return 1;
    return matches.length;
  }

  function getSampleWordCount(sample) {
    var total = 0;
    (sample.body || []).forEach(function (block) {
      if (block.type === "paragraph" || block.type === "subhead" || block.type === "pullquote") {
        total += countWords(block.text);
      } else if (block.type === "list") {
        (block.items || []).forEach(function (item) {
          total += countWords(item);
        });
      } else if (block.type === "copySample") {
        total += countWords(block.label);
        (block.paragraphs || []).forEach(function (p) {
          total += countWords(p);
        });
      }
    });
    return total;
  }

  function getReadMinutes(words) {
    if (!words || words <= 0) return 0;
    return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
  }

  function getSampleStats(sample) {
    var words = getSampleWordCount(sample);
    var minutes = getReadMinutes(words);
    return {
      words: words,
      minutes: minutes,
      readTimeLabel: minutes + " min read",
      shortTimeLabel: minutes + " min"
    };
  }

  function getFirstParagraph(sample) {
    var body = sample.body || [];
    for (var i = 0; i < body.length; i++) {
      if (body[i].type === "paragraph" && body[i].text) {
        return body[i].text;
      }
    }
    return sample.standfirst || "";
  }

  function copyText(text, onDone) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        function () {
          onDone(true);
        },
        function () {
          fallbackCopy(text, onDone);
        }
      );
    } else {
      fallbackCopy(text, onDone);
    }
  }

  function fallbackCopy(text, onDone) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(area);
    onDone(ok);
  }

  function findSample(id) {
    for (var i = 0; i < data.samples.length; i++) {
      if (data.samples[i].id === id) return data.samples[i];
    }
    return data.samples[0];
  }

  function findCopyDesk(id) {
    for (var i = 0; i < data.copyDesk.length; i++) {
      if (data.copyDesk[i].id === id) return data.copyDesk[i];
    }
    return data.copyDesk[0];
  }

  /* ------------------------------------------------------------------------
     1. Hydrate Masthead, Lead Story & Narrow Contents Column
     ------------------------------------------------------------------------ */
  function renderProfileAndLead() {
    var p = data.profile;
    document.title = p.name + " — " + p.role;

    document.getElementById("masthead-issue").textContent = p.issueNote;
    document.getElementById("masthead-availability").textContent = p.location + " · " + p.availability;
    document.getElementById("masthead-name").textContent = p.name;
    document.getElementById("masthead-role").textContent = p.role;

    document.getElementById("contents-note").textContent =
      data.samples.length +
      " complete pieces, " +
      data.copyDesk.length +
      " redline edits, and " +
      data.caseStudies.length +
      " case studies.";
    document.getElementById("contents-summary").textContent = p.summary;

    var emailLinks = ["contents-email-link", "contact-email-link", "footer-email", "draft-mailto-link"];
    emailLinks.forEach(function (id) {
      var node = document.getElementById(id);
      if (!node) return;
      node.href = "mailto:" + p.email;
      if (id !== "draft-mailto-link") {
        node.textContent = p.email;
      }
    });

    document.getElementById("footer-brand").textContent = p.name + " — " + p.edition;
    document.getElementById("footer-disclosure").textContent = p.disclosure;
    document.getElementById("reader-disclosure").textContent = p.readerDisclosure || p.disclosure;
    document.getElementById("contact-disclosure").textContent = p.contactDisclosure || p.disclosure;

    var lead = findSample(data.leadSampleId);
    var leadStats = getSampleStats(lead);

    document.getElementById("lead-headline").textContent = lead.title;
    document.getElementById("lead-byline").textContent =
      "By " + p.name + " · " + lead.publication + " · " + lead.issue + " · " + leadStats.readTimeLabel;
    document.getElementById("lead-standfirst").textContent = lead.standfirst;

    var excerptEl = document.getElementById("lead-excerpt");
    excerptEl.innerHTML = "";
    excerptEl.appendChild(el("p", "", getFirstParagraph(lead)));

    var leadBtn = document.getElementById("lead-read-btn");
    leadBtn.textContent = "Read full essay — " + leadStats.shortTimeLabel;
    leadBtn.dataset.openSample = lead.id;

    // Narrow Contents Column ("In This Issue") derived from content.js
    var contentsList = document.getElementById("contents-list");
    contentsList.innerHTML = "";

    var secondSample = data.samples[1] || lead;
    var secondStats = getSampleStats(secondSample);
    var uxSample = findSample("alder-voice-guide");
    var uxStats = getSampleStats(uxSample);
    var firstCase = data.caseStudies[0];

    var tocEntries = [
      {
        title: secondSample.title,
        meta: secondSample.credit + " · " + secondSample.publication + " · " + secondStats.shortTimeLabel,
        type: "sample",
        target: secondSample.id
      },
      {
        title: "The Copy Desk: Before & After Editor",
        meta: data.copyDesk.length + " annotated commercial & UX rewrites + live bench",
        type: "anchor",
        target: "#copy-desk"
      },
      {
        title: firstCase ? firstCase.title : "Editorial & Commercial Case Studies",
        meta: "Case Study & Full Commercial Sample",
        type: "anchor",
        target: "#case-studies"
      },
      {
        title: uxSample.title,
        meta: uxSample.credit + " · " + uxStats.shortTimeLabel,
        type: "sample",
        target: uxSample.id
      },
      {
        title: "Complete Clip Index & Specialties",
        meta: data.clips.length + " filterable entries · Editorial process",
        type: "anchor",
        target: "#clip-index"
      }
    ];

    tocEntries.forEach(function (entry) {
      var li = el("li", "contents-item");
      var trigger;
      if (entry.type === "sample") {
        trigger = el("button", "contents-trigger");
        trigger.type = "button";
        trigger.dataset.openSample = entry.target;
      } else {
        trigger = el("a", "contents-trigger");
        trigger.href = entry.target;
      }
      trigger.appendChild(el("span", "contents-item-title", entry.title));
      trigger.appendChild(el("span", "contents-item-meta", entry.meta));
      li.appendChild(trigger);
      contentsList.appendChild(li);
    });
  }

  /* ------------------------------------------------------------------------
     2. Working Before / After Copy Desk
     ------------------------------------------------------------------------ */
  function renderDeskTabs() {
    var tabList = document.getElementById("desk-tabs");
    tabList.innerHTML = "";

    data.copyDesk.forEach(function (item, idx) {
      var btn = el("button", "desk-tab", item.tabLabel);
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.id = "desk-tab-" + item.id;
      btn.setAttribute("aria-controls", "desk-panel");
      btn.setAttribute("aria-selected", idx === state.deskIndex ? "true" : "false");
      btn.tabIndex = idx === state.deskIndex ? 0 : -1;

      btn.addEventListener("click", function () {
        selectDeskPiece(idx, true);
      });

      btn.addEventListener("keydown", function (ev) {
        if (ev.key === "ArrowRight" || ev.key === "ArrowLeft") {
          ev.preventDefault();
          var dir = ev.key === "ArrowRight" ? 1 : -1;
          var next = (idx + dir + data.copyDesk.length) % data.copyDesk.length;
          selectDeskPiece(next, true);
          var nextBtn = tabList.children[next];
          if (nextBtn) nextBtn.focus();
        }
      });

      tabList.appendChild(btn);
    });
  }

  function selectDeskPiece(idx, resetSandbox) {
    state.deskIndex = idx;
    state.activePin = 1;
    renderDeskTabs();
    renderDeskPanel(resetSandbox);
  }

  function setDeskMode(mode) {
    state.deskMode = mode;
    var modeBtns = document.querySelectorAll("[data-desk-mode]");
    modeBtns.forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.dataset.deskMode === mode ? "true" : "false");
    });

    var views = ["redline", "split", "clean", "sandbox"];
    views.forEach(function (v) {
      var panel = document.getElementById("desk-view-" + v);
      if (panel) panel.hidden = v !== mode;
    });
  }

  function renderDeskPanel(resetSandbox) {
    var item = data.copyDesk[state.deskIndex];
    var beforeWords = countWords(item.beforeFull);
    var afterWords = countWords(item.afterFull);
    var diff = afterWords - beforeWords;
    var absDiff = Math.abs(diff);
    var wordNoun = absDiff === 1 ? "word" : "words";
    var diffText = diff === 0 ? "Same length" : diff < 0 ? absDiff + " fewer " + wordNoun : "+" + absDiff + " " + wordNoun;

    document.getElementById("desk-piece-title").textContent = item.title;
    document.getElementById("desk-piece-context").textContent = item.context + " · " + item.client;
    document.getElementById("desk-word-delta").textContent =
      beforeWords + " words \u2192 " + afterWords + " words (" + diffText + ")";
    document.getElementById("desk-goal").textContent = "Editorial goal: " + item.goal;

    // 1. Redline Markup View
    var redlinePassage = document.getElementById("redline-passage");
    var rationaleList = document.getElementById("rationale-list");
    redlinePassage.innerHTML = "";
    rationaleList.innerHTML = "";

    var passagePara = el("p");
    item.segments.forEach(function (seg) {
      var segWrap = el("span", "redline-segment");
      segWrap.dataset.pin = String(seg.pin);
      if (seg.pin === state.activePin) segWrap.classList.add("is-active");

      if (seg.before) {
        segWrap.appendChild(el("del", "redline-del", seg.before));
      }
      if (seg.after) {
        segWrap.appendChild(el("ins", "redline-ins", seg.after));
      }

      var pinBtn = el("button", "pin-btn", String(seg.pin));
      pinBtn.type = "button";
      pinBtn.setAttribute("aria-label", "Highlight rationale " + seg.pin + ": " + seg.label);
      pinBtn.setAttribute("aria-pressed", seg.pin === state.activePin ? "true" : "false");
      pinBtn.addEventListener("click", function () {
        setActivePin(seg.pin);
      });

      segWrap.appendChild(pinBtn);
      passagePara.appendChild(segWrap);
      passagePara.appendChild(document.createTextNode(" "));

      // Margin Rationale Item
      var li = el("li");
      var rBtn = el("button", "rationale-btn");
      rBtn.type = "button";
      rBtn.dataset.pin = String(seg.pin);
      rBtn.setAttribute("aria-pressed", seg.pin === state.activePin ? "true" : "false");

      var head = el("span", "rationale-head");
      head.appendChild(el("span", "rationale-num", "[" + seg.pin + "]"));
      head.appendChild(el("span", "", seg.label));
      rBtn.appendChild(head);
      rBtn.appendChild(el("p", "rationale-body", seg.rationale));

      rBtn.addEventListener("click", function () {
        setActivePin(seg.pin);
      });

      li.appendChild(rBtn);
      rationaleList.appendChild(li);
    });
    redlinePassage.appendChild(passagePara);

    // 2. Side-by-Side View
    document.getElementById("split-before-count").textContent = beforeWords + " words";
    document.getElementById("split-after-count").textContent = afterWords + " words";
    document.getElementById("split-before-copy").textContent = item.beforeFull;
    document.getElementById("split-after-copy").textContent = item.afterFull;

    var splitRationales = document.getElementById("split-rationale-list");
    splitRationales.innerHTML = "";
    item.segments.forEach(function (seg) {
      var li = el("li", "rationale-btn");
      var head = el("div", "rationale-head");
      head.appendChild(el("span", "rationale-num", "[" + seg.pin + "]"));
      head.appendChild(el("span", "", seg.label));
      li.appendChild(head);
      li.appendChild(el("p", "rationale-body", seg.rationale));
      splitRationales.appendChild(li);
    });

    // 3. Clean After View
    document.getElementById("clean-after-copy").textContent = item.afterFull;
    document.getElementById("copy-clean-status").textContent = "";

    // 4. Live Draft Sandbox View
    var textarea = document.getElementById("sandbox-textarea");
    if (resetSandbox || !textarea.value) {
      textarea.value = item.beforeFull;
    }
    updateSandboxDiagnostics(textarea.value);
  }

  function setActivePin(pinNum) {
    state.activePin = pinNum;
    document.querySelectorAll(".redline-segment").forEach(function (seg) {
      seg.classList.toggle("is-active", Number(seg.dataset.pin) === pinNum);
    });
    document.querySelectorAll(".pin-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", Number(btn.textContent) === pinNum ? "true" : "false");
    });
    document.querySelectorAll("#rationale-list .rationale-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", Number(btn.dataset.pin) === pinNum ? "true" : "false");
    });
  }

  function updateSandboxDiagnostics(text) {
    var words = countWords(text);
    var sentences = countSentences(text);
    var avg = sentences > 0 ? Math.round((words / sentences) * 10) / 10 : 0;
    var minutes = words === 0 ? "0 min" : getReadMinutes(words) + " min (200 wpm)";

    document.getElementById("diag-words").textContent = String(words);
    document.getElementById("diag-sentences").textContent = String(sentences);
    document.getElementById("diag-avg").textContent = avg + " words";
    document.getElementById("diag-time").textContent = minutes;

    var lower = (text || "").toLowerCase();
    var found = [];
    BUZZWORDS.forEach(function (phrase) {
      var escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      var rx = new RegExp("\\b" + escaped + "\\b", "i");
      if (rx.test(lower)) {
        found.push(phrase);
      }
    });

    var flagsWrap = document.getElementById("diag-flags");
    flagsWrap.innerHTML = "";

    if (words === 0) {
      flagsWrap.textContent = "Enter or paste prose on the proof sheet to run a clarity check.";
      return;
    }

    if (found.length === 0 && avg <= 26) {
      flagsWrap.appendChild(
        el("p", "flag-clear", "No common marketing hedges or jargon detected. Sentence length is comfortable.")
      );
      return;
    }

    if (found.length > 0) {
      var intro = el("p", "", "Flagged clichés or friction terms (" + found.length + "):");
      intro.style.margin = "0 0 0.45rem";
      flagsWrap.appendChild(intro);
      found.forEach(function (term) {
        flagsWrap.appendChild(el("span", "flag-pill", term));
      });
    }

    if (avg > 26) {
      var lenNote = el(
        "p",
        "",
        "Average sentence length exceeds 26 words. Consider splitting long clauses for easier scanning."
      );
      lenNote.style.margin = "0.55rem 0 0";
      flagsWrap.appendChild(lenNote);
    }
  }

  /* ------------------------------------------------------------------------
     3. Case Studies, Reading Room, Clip Index, Specialties, About
     ------------------------------------------------------------------------ */
  function renderCaseStudies() {
    var list = document.getElementById("case-list");
    list.innerHTML = "";

    data.caseStudies.forEach(function (cs) {
      var article = el("article", "case-card");

      var head = el("div", "case-head");
      var titleCol = el("div");
      titleCol.appendChild(el("h3", "case-title", cs.title));
      titleCol.appendChild(el("p", "case-context", cs.context));
      head.appendChild(titleCol);
      head.appendChild(el("p", "case-duration", cs.duration));
      article.appendChild(head);

      var grid = el("div", "case-grid");

      var left = el("div");
      left.appendChild(el("h4", "case-subhead", "The Brief"));
      left.appendChild(el("p", "prose", cs.brief));

      left.appendChild(el("h4", "case-subhead", "Individual Responsibility"));
      left.appendChild(el("p", "prose", cs.responsibility));

      left.appendChild(el("h4", "case-subhead", "Editorial Decisions"));
      var ul = el("ul", "case-bullets");
      cs.structuralDecisions.forEach(function (d) {
        ul.appendChild(el("li", "", d));
      });
      left.appendChild(ul);
      grid.appendChild(left);

      var right = el("div", "case-proof-box");
      var qBefore = el("div", "case-quote-block");
      qBefore.appendChild(el("p", "case-quote-label", "Before — Inherited Copy"));
      qBefore.appendChild(el("blockquote", "case-quote case-quote-before", cs.beforeExcerpt));
      right.appendChild(qBefore);

      var qAfter = el("div", "case-quote-block");
      qAfter.appendChild(el("p", "case-quote-label case-quote-label-after", "After — Shipped Rewrite"));
      qAfter.appendChild(el("blockquote", "case-quote", cs.afterExcerpt));
      right.appendChild(qAfter);

      right.appendChild(el("p", "case-quote-label", "Deliverables Shipped"));
      var delivList = el("ul", "case-deliverables");
      cs.deliverables.forEach(function (item) {
        delivList.appendChild(el("li", "", item));
      });
      right.appendChild(delivList);

      var openBtn = el("button", "btn btn-primary", "Read full deliverable");
      openBtn.type = "button";
      openBtn.dataset.openSample = cs.sampleId;
      right.appendChild(openBtn);

      grid.appendChild(right);
      article.appendChild(grid);
      list.appendChild(article);
    });
  }

  function renderReadingRoom() {
    var shelf = document.getElementById("reading-shelf");
    shelf.innerHTML = "";

    data.samples.forEach(function (sample, index) {
      var stats = getSampleStats(sample);
      var card = el("article", index === 0 ? "sample-entry sample-entry-lead" : "sample-entry");

      var top = el("div");
      top.appendChild(el("h3", "sample-entry-title", sample.title));
      top.appendChild(
        el(
          "p",
          "sample-entry-meta",
          sample.publication +
            " · " +
            sample.issue +
            " · " +
            sample.year +
            " · " +
            stats.readTimeLabel +
            " (" +
            stats.words +
            " words)"
        )
      );
      top.appendChild(el("p", "sample-entry-excerpt", getFirstParagraph(sample)));
      card.appendChild(top);

      var foot = el("div", "sample-entry-foot");
      foot.appendChild(el("span", "sample-entry-credit", sample.credit + " · " + sample.category));

      var btn = el("button", index === 0 ? "btn btn-primary" : "btn btn-secondary", "Open in Reading View");
      btn.type = "button";
      btn.dataset.openSample = sample.id;
      foot.appendChild(btn);

      card.appendChild(foot);
      shelf.appendChild(card);
    });
  }

  function renderClipFilters() {
    var categories = ["All"];
    data.clips.forEach(function (c) {
      if (categories.indexOf(c.category) === -1) categories.push(c.category);
    });

    var bar = document.getElementById("clip-filters");
    bar.innerHTML = "";

    categories.forEach(function (cat) {
      var btn = el("button", "mode-btn", cat);
      btn.type = "button";
      btn.setAttribute("aria-pressed", state.clipFilter === cat ? "true" : "false");
      btn.addEventListener("click", function () {
        state.clipFilter = cat;
        renderClipFilters();
        renderClipRows();
      });
      bar.appendChild(btn);
    });
  }

  function getClipLengthLabel(clip) {
    if (clip.actionType === "sample") {
      var sample = findSample(clip.targetId);
      var stats = getSampleStats(sample);
      return stats.words + " words · " + stats.shortTimeLabel;
    }
    var deskItem = findCopyDesk(clip.targetId);
    return countWords(deskItem.beforeFull) + " \u2192 " + countWords(deskItem.afterFull) + " words";
  }

  function renderClipRows() {
    var tbody = document.getElementById("clip-tbody");
    tbody.innerHTML = "";

    var visible = data.clips.filter(function (c) {
      return state.clipFilter === "All" || c.category === state.clipFilter;
    });

    document.getElementById("clip-count").textContent =
      "Showing " + visible.length + " of " + data.clips.length + " entries";

    visible.forEach(function (clip) {
      var tr = el("tr");
      tr.appendChild(el("td", "clip-title-cell", clip.title));
      tr.appendChild(el("td", "", clip.outlet));
      tr.appendChild(el("td", "", clip.category));
      tr.appendChild(el("td", "", clip.credit));
      tr.appendChild(el("td", "", getClipLengthLabel(clip)));
      tr.appendChild(el("td", "clip-year-cell", clip.year));

      var actionTd = el("td", "clip-action-cell");
      var btn = el("button", "clip-action-btn", clip.actionLabel);
      btn.type = "button";
      if (clip.actionType === "sample") {
        btn.dataset.openSample = clip.targetId;
      } else {
        btn.dataset.openDesk = clip.targetId;
      }
      actionTd.appendChild(btn);
      tr.appendChild(actionTd);

      tbody.appendChild(tr);
    });
  }

  function renderSpecialtiesAndProcess() {
    var specList = document.getElementById("specialty-list");
    specList.innerHTML = "";

    data.specialties.forEach(function (spec) {
      var wrap = el("div", "specialty-item");
      wrap.appendChild(el("dt", "", spec.name));
      var dd = el("dd", "", spec.scope);
      dd.appendChild(el("span", "specialty-deliv", "Deliverables: " + spec.deliverables));
      wrap.appendChild(dd);
      specList.appendChild(wrap);
    });

    var procList = document.getElementById("process-list");
    procList.innerHTML = "";

    data.process.forEach(function (step) {
      var li = el("li");
      li.appendChild(el("strong", "", step.stage));
      li.appendChild(document.createTextNode(step.detail));
      procList.appendChild(li);
    });
  }

  function renderAbout() {
    var a = data.about;
    var p = data.profile;
    document.getElementById("about-heading").textContent = a.heading;
    var prose = document.getElementById("about-prose");
    prose.innerHTML = "";
    prose.appendChild(el("p", "", a.intro));
    prose.appendChild(el("p", "", a.secondParagraph));

    updateBioDisplay();

    var colophon = document.getElementById("colophon-list");
    colophon.innerHTML = "";
    var colophonFacts = [
      { label: "Based in", value: p.location },
      { label: "Credit policy", value: p.creditPolicy },
      { label: "Desk contact", value: p.email }
    ];
    colophonFacts.forEach(function (fact) {
      var row = el("div", "colophon-row");
      row.appendChild(el("dt", "", fact.label));
      row.appendChild(el("dd", "", fact.value));
      colophon.appendChild(row);
    });
  }

  function updateBioDisplay() {
    var bioCopy = document.getElementById("bio-copy");
    bioCopy.textContent = state.bioMode === "short" ? data.about.shortBio : data.about.longBio;
    document.getElementById("bio-short-btn").setAttribute("aria-pressed", state.bioMode === "short" ? "true" : "false");
    document.getElementById("bio-long-btn").setAttribute("aria-pressed", state.bioMode === "long" ? "true" : "false");
  }

  /* ------------------------------------------------------------------------
     4. Focused Reading View (<dialog>)
     ------------------------------------------------------------------------ */
  var readerDialog = document.getElementById("reader-dialog");
  var readerScroll = document.getElementById("reader-scroll");
  var readerArticle = document.getElementById("reader-article");
  var readerProgress = document.getElementById("reader-progress-fill");

  function openReader(sampleId, triggerEl) {
    if (triggerEl) {
      state.lastFocusedTrigger = triggerEl;
    }
    var sample = findSample(sampleId);
    var stats = getSampleStats(sample);
    state.readerSampleId = sample.id;

    document.getElementById("reader-bar-title").textContent = sample.publication + " · " + stats.readTimeLabel;
    document.getElementById("reader-title").textContent = sample.title;
    document.getElementById("reader-meta").textContent =
      "By " +
      data.profile.name +
      " · " +
      sample.publication +
      " · " +
      sample.issue +
      " (" +
      sample.year +
      ") · " +
      sample.credit +
      " · " +
      stats.words +
      " words · " +
      stats.readTimeLabel;
    document.getElementById("reader-standfirst").textContent = sample.standfirst;

    var bodyEl = document.getElementById("reader-body");
    bodyEl.innerHTML = "";

    sample.body.forEach(function (block) {
      if (block.type === "paragraph") {
        bodyEl.appendChild(el("p", "", block.text));
      } else if (block.type === "subhead") {
        bodyEl.appendChild(el("h3", "reader-subhead", block.text));
      } else if (block.type === "pullquote") {
        bodyEl.appendChild(el("blockquote", "reader-pullquote", block.text));
      } else if (block.type === "list") {
        var ul = el("ul", "reader-list");
        block.items.forEach(function (item) {
          ul.appendChild(el("li", "", item));
        });
        bodyEl.appendChild(ul);
      } else if (block.type === "copySample") {
        var plate = el("div", "reader-copy-plate");
        plate.appendChild(el("p", "reader-copy-plate-label", block.label));
        block.paragraphs.forEach(function (para) {
          plate.appendChild(el("p", "", para));
        });
        bodyEl.appendChild(plate);
      }
    });

    // Prev / Next sample labels
    var idx = data.samples.indexOf(sample);
    var prevSample = data.samples[(idx - 1 + data.samples.length) % data.samples.length];
    var nextSample = data.samples[(idx + 1) % data.samples.length];

    var prevBtn = document.getElementById("reader-prev-btn");
    var nextBtn = document.getElementById("reader-next-btn");
    prevBtn.textContent = "Previous: " + prevSample.title.split(":")[0];
    prevBtn.dataset.targetSample = prevSample.id;
    nextBtn.textContent = "Next: " + nextSample.title.split(":")[0];
    nextBtn.dataset.targetSample = nextSample.id;

    readerScroll.scrollTop = 0;
    readerProgress.style.width = "0%";

    if (!readerDialog.open) {
      document.body.style.overflow = "hidden";
      readerDialog.showModal();
    }
    document.getElementById("reader-close-btn").focus();
  }

  function closeReader() {
    if (readerDialog.open) {
      readerDialog.close();
    }
  }

  readerDialog.addEventListener("close", function () {
    document.body.style.overflow = "";
    if (state.lastFocusedTrigger && typeof state.lastFocusedTrigger.focus === "function") {
      state.lastFocusedTrigger.focus();
    }
  });

  readerDialog.addEventListener("click", function (ev) {
    if (ev.target === readerDialog) {
      closeReader();
    }
  });

  readerScroll.addEventListener("scroll", function () {
    var maxScroll = readerScroll.scrollHeight - readerScroll.clientHeight;
    var ratio = maxScroll > 0 ? Math.min(1, readerScroll.scrollTop / maxScroll) : 1;
    readerProgress.style.width = Math.round(ratio * 100) + "%";
  });

  /* ------------------------------------------------------------------------
     5. Contact Brief Composer (Honest Local Validation + Mailto + Copy)
     ------------------------------------------------------------------------ */
  function setupBriefForm() {
    var form = document.getElementById("brief-form");
    var nameInput = document.getElementById("inq-name");
    var orgInput = document.getElementById("inq-org");
    var emailInput = document.getElementById("inq-email");
    var typeSelect = document.getElementById("inq-type");
    var notesInput = document.getElementById("inq-notes");
    var draftOutput = document.getElementById("draft-output");
    var draftTextEl = document.getElementById("draft-output-text");
    var mailtoLink = document.getElementById("draft-mailto-link");
    var copyBtn = document.getElementById("draft-copy-btn");
    var copyStatus = document.getElementById("draft-copy-status");

    function setError(input, errId, msg) {
      var errEl = document.getElementById(errId);
      errEl.textContent = msg;
      input.setAttribute("aria-invalid", msg ? "true" : "false");
    }

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var valid = true;
      var firstInvalid = null;

      var nameVal = nameInput.value.trim();
      var emailVal = emailInput.value.trim();
      var notesVal = notesInput.value.trim();

      if (!nameVal) {
        setError(nameInput, "inq-name-error", "Please enter your name so I know how to address a reply.");
        valid = false;
        firstInvalid = firstInvalid || nameInput;
      } else {
        setError(nameInput, "inq-name-error", "");
      }

      if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setError(emailInput, "inq-email-error", "Enter a valid reply email address (for example, editor@publication.example.com).");
        valid = false;
        firstInvalid = firstInvalid || emailInput;
      } else {
        setError(emailInput, "inq-email-error", "");
      }

      if (notesVal.length < 15) {
        setError(notesInput, "inq-notes-error", "Add a brief sentence about the scope or deadline (at least 15 characters).");
        valid = false;
        firstInvalid = firstInvalid || notesInput;
      } else {
        setError(notesInput, "inq-notes-error", "");
      }

      if (!valid) {
        draftOutput.hidden = true;
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var orgVal = orgInput.value.trim() || "Independent / Not listed";
      var subject = "[" + typeSelect.value + "] Inquiry from " + nameVal;
      var formatted =
        "To: " + data.profile.email + "\n" +
        "Subject: " + subject + "\n\n" +
        "From: " + nameVal + " (" + orgVal + ")\n" +
        "Reply email: " + emailVal + "\n" +
        "Commission type: " + typeSelect.value + "\n\n" +
        "Scope & notes:\n" + notesVal;

      draftTextEl.textContent = formatted;
      mailtoLink.href =
        "mailto:" +
        encodeURIComponent(data.profile.email) +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(
          "From: " + nameVal + " (" + orgVal + ")\nReply email: " + emailVal + "\nCommission type: " + typeSelect.value + "\n\n" + notesVal
        );

      copyStatus.textContent = "";
      draftOutput.hidden = false;
      mailtoLink.focus();
    });

    form.addEventListener("reset", function () {
      setError(nameInput, "inq-name-error", "");
      setError(emailInput, "inq-email-error", "");
      setError(notesInput, "inq-notes-error", "");
      draftOutput.hidden = true;
      copyStatus.textContent = "";
    });

    copyBtn.addEventListener("click", function () {
      copyText(draftTextEl.textContent, function (ok) {
        copyStatus.textContent = ok
          ? "Brief copied to clipboard."
          : "Clipboard blocked by browser; select the text above to copy manually.";
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Global Delegated Events & Controls
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Mobile nav toggle
    var navToggle = document.getElementById("nav-toggle");
    var navList = document.getElementById("nav-list");
    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape" || navToggle.getAttribute("aria-expanded") !== "true") return;
      event.preventDefault();
      navToggle.click();
      navToggle.focus();
    });
    navToggle.addEventListener("click", function () {
      var expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      navList.classList.toggle("is-open", !expanded);
    });

    navList.addEventListener("click", function (ev) {
      if (ev.target.tagName === "A" && navList.classList.contains("is-open")) {
        navToggle.setAttribute("aria-expanded", "false");
        navList.classList.remove("is-open");
      }
    });

    // Delegated clicks for opening Reading View or jumping to Copy Desk
    document.addEventListener("click", function (ev) {
      var sampleBtn = ev.target.closest("[data-open-sample]");
      if (sampleBtn) {
        openReader(sampleBtn.dataset.openSample, sampleBtn);
        return;
      }

      var deskBtn = ev.target.closest("[data-open-desk]");
      if (deskBtn) {
        var id = deskBtn.dataset.openDesk;
        for (var i = 0; i < data.copyDesk.length; i++) {
          if (data.copyDesk[i].id === id) {
            selectDeskPiece(i, true);
            setDeskMode("redline");
            var section = document.getElementById("copy-desk");
            section.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
            var tabEl = document.getElementById("desk-tab-" + id);
            if (tabEl) tabEl.focus({ preventScroll: true });
            break;
          }
        }
      }
    });

    // Copy Desk mode switcher
    document.querySelectorAll("[data-desk-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setDeskMode(btn.dataset.deskMode);
      });
    });

    // Copy Desk: Clean copy button & Sandbox live editor
    document.getElementById("copy-clean-btn").addEventListener("click", function () {
      var item = data.copyDesk[state.deskIndex];
      var status = document.getElementById("copy-clean-status");
      copyText(item.afterFull, function (ok) {
        status.textContent = ok ? "Copied finished prose." : "Copy unavailable; select text manually.";
      });
    });

    var sandboxArea = document.getElementById("sandbox-textarea");
    sandboxArea.addEventListener("input", function () {
      updateSandboxDiagnostics(sandboxArea.value);
    });

    document.getElementById("sandbox-reset-btn").addEventListener("click", function () {
      sandboxArea.value = data.copyDesk[state.deskIndex].beforeFull;
      updateSandboxDiagnostics(sandboxArea.value);
      sandboxArea.focus();
    });

    document.getElementById("sandbox-load-after-btn").addEventListener("click", function () {
      sandboxArea.value = data.copyDesk[state.deskIndex].afterFull;
      updateSandboxDiagnostics(sandboxArea.value);
      sandboxArea.focus();
    });

    // Reader controls
    document.getElementById("reader-close-btn").addEventListener("click", closeReader);
    document.getElementById("reader-return-btn").addEventListener("click", closeReader);

    document.getElementById("reader-size-btn").addEventListener("click", function (ev) {
      var btn = ev.currentTarget;
      var active = btn.getAttribute("aria-pressed") === "true";
      btn.setAttribute("aria-pressed", String(!active));
      readerArticle.classList.toggle("is-large-type", !active);
    });

    document.getElementById("reader-print-btn").addEventListener("click", function () {
      window.print();
    });

    document.getElementById("reader-prev-btn").addEventListener("click", function (ev) {
      openReader(ev.currentTarget.dataset.targetSample, null);
    });

    document.getElementById("reader-next-btn").addEventListener("click", function (ev) {
      openReader(ev.currentTarget.dataset.targetSample, null);
    });

    // Bio switcher & copy
    document.getElementById("bio-short-btn").addEventListener("click", function () {
      state.bioMode = "short";
      updateBioDisplay();
      document.getElementById("copy-bio-status").textContent = "";
    });

    document.getElementById("bio-long-btn").addEventListener("click", function () {
      state.bioMode = "long";
      updateBioDisplay();
      document.getElementById("copy-bio-status").textContent = "";
    });

    document.getElementById("copy-bio-btn").addEventListener("click", function () {
      var text = state.bioMode === "short" ? data.about.shortBio : data.about.longBio;
      var status = document.getElementById("copy-bio-status");
      copyText(text, function (ok) {
        status.textContent = ok
          ? (state.bioMode === "short" ? "Short bio copied." : "Long bio copied.")
          : "Copy unavailable; select the bio text manually.";
      });
    });

    // Copy email button
    document.getElementById("copy-email-btn").addEventListener("click", function () {
      var status = document.getElementById("copy-email-status");
      copyText(data.profile.email, function (ok) {
        status.textContent = ok
          ? "Copied " + data.profile.email
          : "Copy unavailable; use the direct mail link above.";
      });
    });
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  renderProfileAndLead();
  renderDeskTabs();
  renderDeskPanel(true);
  setDeskMode("redline");
  renderCaseStudies();
  renderReadingRoom();
  renderClipFilters();
  renderClipRows();
  renderSpecialtiesAndProcess();
  renderAbout();
  setupBriefForm();
  bindEvents();
  var linkedSample = new URLSearchParams(location.search).get("sample");
  if (linkedSample && data.samples.some(function (s) { return s.id === linkedSample; })) {
    openReader(linkedSample, document.getElementById("lead-read-btn"));
  }
})();
