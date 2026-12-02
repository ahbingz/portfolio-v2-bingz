/* Badges & Credentials — "Decorated General".
   The polished 3D avatar render (assets/decorated-avatar.webp) sits in a sunlit stage with a subtle
   perspective tilt. Hotspots are positioned in % of the image: brass pin = WSQ DACE, shoulder bars =
   Principal Learning Designer, lapel ribbon block = five 2026 AI credentials (enlarged in the loupe).
   Clicking a row / card ↔ highlights the insignia; clicking an insignia ↔ highlights the row. */
(function () {
  "use strict";
  var DATA = {
    gaipc:   { k: "Lapel ribbon 01 · 2026", t: "Google AI Professional Certificate", d: "Google, via Coursera · 2026. Eight courses: AI fundamentals, research, writing, content creation, data analysis and app building." },
    gaie:    { k: "Lapel ribbon 02 · 2026", t: "Google AI Essentials", d: "Google, via Coursera · 2026. Practical, responsible use of AI tools at work." },
    gpe:     { k: "Lapel ribbon 03 · 2026", t: "Google Prompting Essentials", d: "Google, via Coursera · 2026. Writing clear, iterative prompts for research, writing and analysis." },
    genai:   { k: "Lapel ribbon 04 · 2026", t: "Introduction to Generative AI Learning Path", d: "Google Cloud, via Coursera · 2026. Foundations of generative AI and large language models." },
    copilot: { k: "Lapel ribbon 05 · 2026", t: "Microsoft Copilot: Your Everyday AI Companion", d: "Microsoft, via Coursera · 2026. Everyday productivity with Microsoft Copilot." },
    dace:    { k: "Brass pin · Foundational teaching credential", t: "WSQ Diploma in Adult and Continuing Education (DACE)", d: "Institute for Adult Learning · 2013–2014. The formal base for an adult-learning practice." },
    career:  { k: "Shoulder bars · Career milestone", t: "Principal Learning Designer", d: "SIM Global Education, since 2024 (Learning Designer Specialist from Apr 2017). 15+ years in learning, facilitation and instructional design, 2005 – present." }
  };
  // ribbon cell positions on the avatar image (% of image) for the ring that marks the selected ribbon
  var CELL = { gaipc: [57.8, 28.66], gaie: [59.55, 30.0], gpe: [59.55, 29.33], genai: [61.3, 29.33], copilot: [61.3, 28.66] };
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var detail = { k: document.getElementById("dt-k"), t: document.getElementById("dt-t"), d: document.getElementById("dt-d") };
  var rows = document.querySelectorAll(".cred-row[data-key], .cred-pair [data-key]");
  var hots = document.querySelectorAll(".hot[data-key], .cell[data-key]");
  var ring = document.getElementById("cell-ring");
  var selected = null;
  function groupOf(k) { return k === "dace" ? "pin" : k === "career" ? "bars" : "ribbons"; }

  function select(key, fromStage) {
    selected = key;
    rows.forEach(function (r) { r.setAttribute("aria-pressed", r.getAttribute("data-key") === key ? "true" : "false"); });
    hots.forEach(function (h) { h.classList.toggle("on", h.getAttribute("data-key") === key || (h.classList.contains("block") && groupOf(key) === "ribbons")); });
    document.querySelectorAll(".leader").forEach(function (l) { l.classList.toggle("on", l.getAttribute("data-group") === groupOf(key)); });
    document.querySelectorAll("[data-line]").forEach(function (l) { l.classList.toggle("on", l.getAttribute("data-line") === groupOf(key)); });
    document.querySelector(".loupe").classList.toggle("on", groupOf(key) === "ribbons");
    if (CELL[key]) { ring.style.left = CELL[key][0] + "%"; ring.style.top = CELL[key][1] + "%"; ring.classList.add("show"); } else ring.classList.remove("show");
    var x = DATA[key]; detail.k.textContent = x.k; detail.t.textContent = x.t; detail.d.textContent = x.d;
    if (fromStage) { var row = document.querySelector('.cred-row[data-key="' + key + '"]'); if (row && window.innerWidth < 1024 && row.scrollIntoView) row.scrollIntoView({ block: "nearest" }); }
  }
  rows.forEach(function (r) { r.addEventListener("click", function () { select(r.getAttribute("data-key")); }); });
  hots.forEach(function (h) { h.addEventListener("click", function () {
    var k = h.getAttribute("data-key");
    if (h.classList.contains("block")) k = (selected && groupOf(selected) === "ribbons") ? selected : "gaipc";
    select(k, true);
  }); });
  document.querySelectorAll(".leader").forEach(function (l) { l.addEventListener("click", function () {
    var g = l.getAttribute("data-group");
    select(g === "pin" ? "dace" : g === "bars" ? "career" : (selected && groupOf(selected) === "ribbons" ? selected : "gaipc"), true);
  }); });

  // subtle 3D tilt on hover / drag (disabled for reduced motion)
  var stage = document.getElementById("general-stage"), tiltEl = document.getElementById("tilt");
  if (!reduced) {
    var cur = { x: 0, y: 0 }, goal = { x: 0, y: 0 }, t0 = performance.now(), hover = false, raf = 0;
    stage.addEventListener("pointermove", function (e) {
      var r = stage.getBoundingClientRect(); hover = true;
      goal.x = ((e.clientX - r.left) / r.width - 0.5); goal.y = ((e.clientY - r.top) / r.height - 0.5);
    });
    stage.addEventListener("pointerleave", function () { hover = false; goal.x = 0; goal.y = 0; });
    (function tick(now) {
      raf = requestAnimationFrame(tick);
      var t = (now - t0) / 1000, gx = hover ? goal.x : Math.sin(t * 0.5) * 0.16, gy = hover ? goal.y : Math.cos(t * 0.4) * 0.08;
      cur.x += (gx - cur.x) * 0.08; cur.y += (gy - cur.y) * 0.08;
      tiltEl.style.transform = "perspective(1200px) scale(1.03) rotateY(" + (cur.x * 8).toFixed(2) + "deg) rotateX(" + (-cur.y * 5).toFixed(2) + "deg)";
    })(performance.now());
  }
  select("gaipc");
})();
