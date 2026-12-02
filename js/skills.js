/* Skills Brain v3 — trimmed, de-duplicated capability map (27 nodes, 6 domains).
   Rendered with Three.js inside the dark "observatory frame". */
(function () {
  "use strict";
  var DOMAINS = [
    { id: "ld", name: "Learning design", color: "#D7C4A3" },
    { id: "teach", name: "Teaching & facilitation", color: "#E8B84A" },
    { id: "media", name: "Media & e-learning", color: "#E07A5F" },
    { id: "tech", name: "Learning technology", color: "#6F9BD8" },
    { id: "ai", name: "AI in learning", color: "#4EA8A0" },
    { id: "grow", name: "Growing next", color: "#8B93A7" }
  ];
  var NODES = [
    { id: "adult", d: "ld", hub: 1, name: "Adult learning principles", yrs: "2013 – present", ev: "The base of the practice: WSQ DACE (2013–14) and a Master in Adult Education (2019–21) shape curriculum, design and faculty work." },
    { id: "id", d: "ld", hub: 1, name: "Instructional design", yrs: "2013 – present", ev: "From Instructional Designer at ST e-Services to learning design at SIM: learner-centred, technology-enabled courseware built with subject experts." },
    { id: "curr", d: "ld", hub: 1, name: "Curriculum & assessment design", yrs: "2016 – present", ev: "WDA-compliant curriculum from needs analysis at Flight Centre; at SIM, led curriculum and assessment plans with faculty." },
    { id: "blend", d: "ld", name: "Blended & online learning", yrs: "2017 – present", ev: "Turns outcomes into classroom, blended and online lessons, activities and digital assets." },
    { id: "sme", d: "ld", name: "Faculty & SME partnership", yrs: "2013 – present", ev: "A constant method: designs are built with the people who will teach them, and coordinated so materials arrive on time." },
    { id: "eval", d: "ld", name: "Evaluation & improvement", yrs: "2013 – present", ev: "Graduate and stakeholder feedback reviews, course-effectiveness checks, and Kirkpatrick Level 1–2 evaluation of the chatbot pilot." },

    { id: "facil", d: "teach", hub: 1, name: "Training & facilitation", yrs: "From 2005", ev: "Has taught since the mid-2000s: school ICT and enrichment, software training, then lecturer and staff enablement." },
    { id: "enable", d: "teach", name: "Lecturer & staff enablement", yrs: "2016 – present", ev: "Trained lecturers at Flight Centre; at SIM, plans and runs training on teaching tools and platform features." },
    { id: "quals", d: "teach", name: "Adult-education qualifications", yrs: "2013 – 2021", ev: "WSQ Diploma in Adult and Continuing Education (IAL) and a Master in Adult Education (SUSS)." },
    { id: "lang", d: "teach", name: "English & Mandarin", yrs: "Professional use", ev: "Spoken and written, used across teaching, training and stakeholder work in Singapore." },

    { id: "video", d: "media", hub: 1, name: "Video production", yrs: "2005 – present", ev: "From event videography to leading SIM’s exam-briefing and module-introduction videos." },
    { id: "elearn", d: "media", name: "Rapid e-learning (Storyline, SCORM)", yrs: "2010 – present", ev: "Recordings, animated presentations and interactive modules, including Storyline and SCORM packages." },
    { id: "story", d: "media", name: "Storyboarding", yrs: "Across roles", ev: "Plans what the learner sees and does before anything is produced." },
    { id: "mm", d: "media", name: "Multimedia & Adobe suite", yrs: "2000 – present", ev: "Multimedia diploma and degree, then Photoshop, Illustrator and Premiere Pro across image, motion and video work." },

    { id: "lms", d: "tech", hub: 1, name: "LMS administration", yrs: "2005 – present", ev: "School LMS roll-outs (including Vietnam), LMS operations at ST e-Services, and LMS administration and repositories at SIM." },
    { id: "canvas", d: "tech", name: "D2L-to-Canvas migration support", yrs: "SIM", ev: "Supported — did not lead — the move to Canvas: content tracking, repositories, stakeholder coordination and staff onboarding." },
    { id: "vc", d: "tech", name: "Virtual & smart classrooms", yrs: "2010 – 2016", ev: "Managed the virtual training institute and smart classrooms at ST e-Services and trained users on them." },
    { id: "edtech", d: "tech", name: "EdTech evaluation", yrs: "2017 – present", ev: "Identifies, evaluates and recommends educational technology to meet delivery needs at SIM." },

    { id: "chatbot", d: "ai", hub: 1, name: "AI Chatbot for Learning", yrs: "2019 – 2021", ev: "Led SIM’s AI Chatbot for Learning project: conversational pathways, micro-videos and formative checks, piloted with 168 students." },
    { id: "genai", d: "ai", name: "Generative AI & prompting", yrs: "2026", ev: "Google AI Professional Certificate, Google AI Essentials, Google Prompting Essentials, Introduction to Generative AI, and Microsoft Copilot — all 2026." },
    { id: "agentic", d: "ai", name: "Agentic AI", yrs: "Aug 2026", ev: "Certified Agentic AI Professional (AgileAsia with SUTD): concepts for more autonomous AI workflows in learning design." },
    { id: "fluency", d: "ai", name: "AI fluency for educators", yrs: "Aug – Sep 2026", ev: "Anthropic Academy courses including Teaching AI Fluency and AI Fluency for Educators." },
    { id: "aivideo", d: "ai", name: "AI-assisted videography", yrs: "Jun 2026", ev: "WSQ Mastering the Art of Using AI in Videography — new tools on a long-standing video practice." },

    { id: "analytics", d: "grow", name: "Learning analytics", yrs: "Growing next", ev: "Turning evaluation and LMS traces into clearer evidence of learning." },
    { id: "python", d: "grow", name: "Python & data", yrs: "Growing next", ev: "Hands-on data work to support analytics and AI tooling." },
    { id: "ux", d: "grow", name: "Service design & UX", yrs: "Growing next", ev: "Journey mapping and workshop methods for learning-experience work." },
    { id: "teachp", d: "grow", name: "Lecturing practice", yrs: "Growing next", ev: "More direct teaching on top of the DACE and Master foundation." }
  ];
  var LINKS = [
    ["adult", "id"], ["adult", "curr"], ["adult", "facil"], ["adult", "quals"], ["id", "blend"], ["id", "sme"], ["id", "story"], ["id", "elearn"],
    ["curr", "eval"], ["curr", "sme"], ["curr", "chatbot"], ["blend", "lms"], ["blend", "chatbot"], ["eval", "chatbot"], ["eval", "analytics"],
    ["facil", "enable"], ["facil", "lang"], ["enable", "canvas"], ["enable", "fluency"], ["quals", "teachp"], ["facil", "teachp"],
    ["video", "story"], ["video", "mm"], ["video", "aivideo"], ["video", "chatbot"], ["elearn", "lms"], ["elearn", "mm"],
    ["lms", "canvas"], ["lms", "vc"], ["lms", "edtech"], ["edtech", "genai"], ["vc", "facil"],
    ["chatbot", "genai"], ["genai", "agentic"], ["genai", "fluency"], ["fluency", "enable"], ["genai", "python"], ["analytics", "python"], ["ux", "blend"], ["ux", "sme"]
  ];
  var byId = {}; NODES.forEach(function (n) { byId[n.id] = n; });
  var dom = {}; DOMAINS.forEach(function (d) { dom[d.id] = d; });

  // deterministic layout: domain clusters on a ring, nodes spiral around their centre
  var centres = {}, R = 5.8;
  DOMAINS.forEach(function (d, i) { var a = i / DOMAINS.length * Math.PI * 2 + 0.3; centres[d.id] = [Math.cos(a) * R, Math.sin(a * 2) * 1.3, Math.sin(a) * R * 0.38]; });
  var counts = {};
  NODES.forEach(function (n) {
    var k = counts[n.d] = (counts[n.d] || 0) + 1, c = centres[n.d];
    if (n.hub && k === 1) { n.p = c.slice(); return; }
    var a = k * 2.399, r = 1.25 + (k % 3) * 0.32;
    n.p = [c[0] + Math.cos(a) * r, c[1] + Math.sin(a * 1.7) * 1.0 + (k % 2 ? 0.6 : -0.6), c[2] + Math.sin(a) * r];
  });

  var frame = document.getElementById("brain-frame"), host = document.getElementById("brain-canvas"), labelsEl = document.getElementById("node-labels");
  var card = { k: document.getElementById("nc-kicker"), t: document.getElementById("nc-title"), y: document.getElementById("nc-years"), e: document.getElementById("nc-ev"), l: document.getElementById("nc-links") };
  var filterEl = document.getElementById("obs-filters");
  var active = "all", selected = null;

  // filters
  var fl = [{ id: "all", name: "All domains", color: "#F4EFE6" }].concat(DOMAINS);
  fl.forEach(function (d) {
    var b = document.createElement("button"); b.type = "button"; b.setAttribute("data-d", d.id); b.setAttribute("aria-pressed", d.id === "all" ? "true" : "false");
    b.innerHTML = '<i style="background:' + d.color + '"></i>' + d.name; filterEl.appendChild(b);
    b.addEventListener("click", function () { setFilter(d.id); });
  });

  function neighbours(id) { var out = []; LINKS.forEach(function (l) { if (l[0] === id) out.push(l[1]); else if (l[1] === id) out.push(l[0]); }); return out; }
  function showCard(n) {
    selected = n.id;
    card.k.textContent = dom[n.d].name + (n.hub ? " · hub skill" : "");
    card.k.style.color = dom[n.d].color;
    card.t.textContent = n.name; card.y.textContent = n.yrs; card.e.textContent = n.ev;
    card.l.innerHTML = "";
    var nb = neighbours(n.id);
    if (nb.length) {
      var h = document.createElement("div"); h.className = "mono"; h.style.marginBottom = "6px"; h.textContent = "Connects to"; card.l.appendChild(h);
      nb.forEach(function (id) { var b = document.createElement("button"); b.type = "button"; b.innerHTML = "→ <b></b>"; b.querySelector("b").textContent = byId[id].name; b.addEventListener("click", function () { showCard(byId[id]); }); card.l.appendChild(b); });
    }
    refresh();
  }

  var mats = {}, meshes = [], lines = [], labelEls = {};
  NODES.forEach(function (n) {
    var el = document.createElement("span"); el.className = "node-label" + (n.hub ? " hub" : ""); el.textContent = n.name; labelsEl.appendChild(el); labelEls[n.id] = el;
  });

  function setFilter(id) {
    active = id;
    filterEl.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-d") === id ? "true" : "false"); });
    if (id !== "all") { var first = NODES.filter(function (n) { return n.d === id; })[0]; if (first) showCard(first); }
    refresh();
  }
  function isLit(n) {
    if (active !== "all" && n.d !== active) return false;
    return true;
  }
  function refresh() {
    var nb = selected ? neighbours(selected) : [];
    meshes.forEach(function (m) {
      var n = m.userData.n, lit = isLit(n), sel = n.id === selected, near = nb.indexOf(n.id) >= 0;
      m.material.opacity = lit ? 1 : 0.14;
      m.scale.setScalar(sel ? 1.6 : (near ? 1.2 : 1));
      m.material.emissiveIntensity = sel ? 1.2 : (lit ? 0.55 : 0.1);
      labelEls[n.id].classList.toggle("dim", !lit && !sel);
    });
    lines.forEach(function (ln) {
      var a = byId[ln.userData.a], b = byId[ln.userData.b];
      var on = (isLit(a) || isLit(b)) && (active === "all" || a.d === active || b.d === active);
      var hot = selected && (a.id === selected || b.id === selected);
      ln.material.opacity = hot ? 0.85 : (on ? (active === "all" ? 0.22 : 0.4) : 0.04);
      ln.material.color.set(hot ? "#F4EFE6" : "#D7C4A3");
    });
  }

  if (typeof THREE === "undefined" || !(window.TBJ && window.TBJ.webgl)) {
    frame.classList.add("no-webgl"); showCard(byId.curr); return;
  }
  var w = host.clientWidth, h = host.clientHeight;
  var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); renderer.setSize(w, h); renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);
  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
  var group = new THREE.Group(); scene.add(group);
  function offset() { var W = host.clientWidth, H = host.clientHeight; if (W > 900) camera.setViewOffset(W, H, 235, -20, W, H); else camera.clearViewOffset(); }
  offset();
  scene.add(new THREE.AmbientLight(0xffffff, 0.6));
  var pl = new THREE.PointLight(0xFFF1DE, 1.2, 60); pl.position.set(6, 8, 10); scene.add(pl);

  // backdrop star dust
  var dust = new THREE.BufferGeometry(), dp = [];
  for (var i = 0; i < 400; i++) { dp.push((Math.random() - 0.5) * 40, (Math.random() - 0.5) * 24, (Math.random() - 0.5) * 30 - 6); }
  dust.setAttribute("position", new THREE.Float32BufferAttribute(dp, 3));
  scene.add(new THREE.Points(dust, new THREE.PointsMaterial({ color: 0xD7C4A3, size: 0.04, transparent: true, opacity: 0.4 })));

  NODES.forEach(function (n) {
    var c = new THREE.Color(dom[n.d].color);
    var m = new THREE.Mesh(new THREE.SphereGeometry(n.hub ? 0.34 : 0.2, 28, 20), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.55, roughness: 0.4, transparent: true }));
    m.position.set(n.p[0], n.p[1], n.p[2]); m.userData.n = n; group.add(m); meshes.push(m);
    if (n.hub) { var halo = new THREE.Mesh(new THREE.SphereGeometry(0.55, 20, 14), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.08, depthWrite: false })); m.add(halo); }
  });
  LINKS.forEach(function (l) {
    var a = byId[l[0]].p, b = byId[l[1]].p;
    var mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.6, (a[2] + b[2]) / 2];
    var curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3().fromArray(a), new THREE.Vector3().fromArray(mid), new THREE.Vector3().fromArray(b));
    var geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(20));
    var ln = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0xD7C4A3, transparent: true, opacity: 0.22 }));
    ln.userData = { a: l[0], b: l[1] }; group.add(ln); lines.push(ln);
  });

  var orbit = { theta: 0.15, phi: 1.3, r: 19.5, drag: false, px: 0, py: 0, moved: 0, idle: 0 };
  var reduced = window.TBJ.reduced;
  function place() { camera.position.set(orbit.r * Math.sin(orbit.phi) * Math.sin(orbit.theta), orbit.r * Math.cos(orbit.phi), orbit.r * Math.sin(orbit.phi) * Math.cos(orbit.theta)); camera.lookAt(0, 0, 0); }
  var cv = renderer.domElement;
  cv.addEventListener("pointerdown", function (e) { orbit.drag = true; orbit.px = e.clientX; orbit.py = e.clientY; orbit.moved = 0; cv.setPointerCapture(e.pointerId); cv.style.cursor = "grabbing"; });
  cv.addEventListener("pointermove", function (e) {
    if (orbit.drag) {
      orbit.theta -= (e.clientX - orbit.px) * 0.006; orbit.phi = Math.max(0.6, Math.min(2.2, orbit.phi - (e.clientY - orbit.py) * 0.005));
      orbit.moved += Math.abs(e.clientX - orbit.px) + Math.abs(e.clientY - orbit.py); orbit.px = e.clientX; orbit.py = e.clientY; orbit.idle = 0;
    } else { var hit = pick(e); cv.style.cursor = hit ? "pointer" : "grab"; }
  });
  cv.addEventListener("pointerup", function (e) { orbit.drag = false; cv.style.cursor = "grab"; if (orbit.moved < 5) { var hit = pick(e); if (hit) showCard(hit.userData.n); } });
  cv.addEventListener("wheel", function (e) { e.preventDefault(); orbit.r = Math.max(9, Math.min(24, orbit.r + e.deltaY * 0.01)); }, { passive: false });
  var ray = new THREE.Raycaster(), mv = new THREE.Vector2();
  function pick(e) { var r = cv.getBoundingClientRect(); mv.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(mv, camera); var hs = ray.intersectObjects(meshes, false); return hs.length ? hs[0].object : null; }
  window.addEventListener("resize", function () { var W = host.clientWidth, H = host.clientHeight; camera.aspect = W / H; offset(); camera.updateProjectionMatrix(); renderer.setSize(W, H); });
  var visible = true; new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(frame);
  var v = new THREE.Vector3();
  function tick() {
    requestAnimationFrame(tick);
    if (!visible) return;
    if (!orbit.drag && !reduced) { orbit.idle++; if (orbit.idle > 90) orbit.theta += 0.0012; }
    place(); renderer.render(scene, camera);
    var W = host.clientWidth, H = host.clientHeight;
    meshes.forEach(function (m) {
      m.getWorldPosition(v); v.project(camera);
      var el = labelEls[m.userData.n.id];
      el.style.left = ((v.x + 1) / 2 * W) + "px"; el.style.top = ((1 - v.y) / 2 * H) + "px";
      el.style.visibility = v.z < 1 ? "visible" : "hidden";
      el._x = (v.x + 1) / 2 * W; el._y = (1 - v.y) / 2 * H; el._z = v.z;
    });
    // simple label de-collision: hubs and the selected node win, nearer labels next
    var order = NODES.slice().sort(function (a, b) { var pa = (a.id === selected ? 0 : a.hub ? 1 : 2), pb = (b.id === selected ? 0 : b.hub ? 1 : 2); return pa - pb || labelEls[a.id]._z - labelEls[b.id]._z; });
    var placed = [];
    order.forEach(function (n) {
      var el = labelEls[n.id], wdt = n.name.length * 6.2, x0 = el._x - wdt / 2, y0 = el._y + 8, ok = true;
      for (var i = 0; i < placed.length; i++) { var p = placed[i]; if (x0 < p[0] + p[2] && x0 + wdt > p[0] && y0 < p[1] + 16 && y0 + 16 > p[1]) { ok = false; break; } }
      el.style.opacity = ok ? "" : "0";
      if (ok) placed.push([x0, y0, wdt]);
    });
  }
  showCard(byId.curr);
  place(); tick();
})();
