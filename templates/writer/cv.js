/**
 * Hydrates cv.html directly from content.js so editing one file updates
 * both the portfolio and the printable CV. Derives publication word counts
 * and reading times (200 words/minute) directly from sample body text.
 */

(function () {
  "use strict";

  var data = window.WRITER_PORTFOLIO_CONTENT;
  if (!data || !data.cv) return;

  var WORDS_PER_MINUTE = 200;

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

  var p = data.profile;
  var cv = data.cv;

  document.title = "Curriculum Vitae — " + p.name;
  document.getElementById("cv-name").textContent = p.name;
  document.getElementById("cv-headline").textContent = cv.headline || p.role;
  document.getElementById("cv-location").textContent = p.location;
  var emailEl = document.getElementById("cv-email");
  emailEl.textContent = p.email;
  emailEl.href = "mailto:" + p.email;
  document.getElementById("cv-site").textContent = p.websiteDisplay;
    document.getElementById("cv-availability").textContent = p.availability;
  document.getElementById("cv-disclosure").textContent = p.disclosure;
  document.getElementById("cv-summary").textContent = cv.summary;

  var expList = document.getElementById("cv-exp-list");
  expList.innerHTML = "";
  cv.experience.forEach(function (job) {
    var block = el("article", "cv-exp-item");
    var head = el("div", "cv-exp-head");
    head.appendChild(el("h3", "cv-exp-role", job.role));
    head.appendChild(el("span", "cv-exp-period", job.period));
    block.appendChild(head);
    block.appendChild(el("p", "cv-exp-org", job.organization + " · " + job.location));

    var ul = el("ul", "cv-exp-points");
    job.points.forEach(function (pt) {
      ul.appendChild(el("li", "", pt));
    });
    block.appendChild(ul);
    expList.appendChild(block);
  });

  // Derive Selected Samples & Publications directly from data.samples
  var pubBody = document.getElementById("cv-pub-tbody");
  pubBody.innerHTML = "";
  (data.samples || []).forEach(function (sample) {
    var words = getSampleWordCount(sample);
    var mins = Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
    var tr = el("tr");
    tr.appendChild(el("td", "", sample.year));
    var titleCell = el("td");
    var link = el("a", "", sample.title);
    link.href = "./index.html?sample=" + encodeURIComponent(sample.id);
    titleCell.appendChild(link);
    tr.appendChild(titleCell);
    tr.appendChild(el("td", "", sample.publication + " · " + sample.issue));
    tr.appendChild(el("td", "", sample.credit + " (" + words + " words · " + mins + " min)"));
    pubBody.appendChild(tr);
  });

  var capList = document.getElementById("cv-cap-list");
  capList.innerHTML = "";
  cv.capabilities.forEach(function (cap) {
    capList.appendChild(el("li", "", cap));
  });

  var eduList = document.getElementById("cv-edu-list");
  eduList.innerHTML = "";
  cv.education.forEach(function (edu) {
    var item = el("div", "cv-edu-item");
    item.appendChild(el("p", "cv-edu-cred", edu.credential));
    item.appendChild(el("p", "cv-edu-meta", edu.institution + " · " + edu.period));
    eduList.appendChild(item);
  });

  var printBtn = document.getElementById("cv-print-btn");
  if (printBtn) {
    printBtn.addEventListener("click", function () {
      window.print();
    });
  }
})();
