/* Studio page: 3-step Learning Design Studio walkthrough + sunlit Three.js studio desk.
   Adapted from Portfolio v2 for the v3 multi-page layout. Walkthrough content is an
   illustrative seminar scenario with demo figures — not a real class or institutional data. */
(function () {
  "use strict";
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
  /* ---------- walkthrough ---------- */
  var step = 1;
  var chosenStance = "";
  var visitorText = "";
  var submitted = false;
  var PEERS = [
    { name: "Learner A", stance: "immediate", label: "Immediate", text: "I need comments while I can still remember why I made each choice.", first: false },
    { name: "Learner B", stance: "delayed", label: "Delayed", text: "When feedback lands too fast, I defend the work instead of learning from it.", first: false },
    { name: "Learner C", stance: "depends", label: "It depends", text: "A short skills drill wants instant notes; a messy case needs a pause.", first: false },
    { name: "Learner D", stance: "delayed", label: "Delayed", text: "I rarely speak in seminars, but I can write a clearer view if I have a minute first.", first: true }
  ];
  var STANCE_LABEL = { immediate: "Immediate", delayed: "Delayed", depends: "It depends" };
  var CLUSTERS = [
    { id: "immediate", title: "Timing while the work is warm", desc: "Learners want comments before they have moved on." },
    { id: "delayed", title: "Space to notice first", desc: "A pause helps people hear the feedback instead of defending the work." },
    { id: "depends", title: "It depends on the task", desc: "Routine skills may want instant notes; judgement-heavy work may not." }
  ];
  var QUIET_IDEA = PEERS[3].text;

  function setStep(n) {
    n = Number(n);
    if (n < 1 || n > 3) return;
    step = n;
    var pill = document.getElementById("step-pill");
    if (pill) pill.style.transform = "translateX(" + (n - 1) * 100 + "%)";
    document.querySelectorAll('.switcher button[role="tab"]').forEach(function (b) {
      var on = Number(b.getAttribute("data-step")) === n;
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    document.querySelectorAll(".panel").forEach(function (p, i) {
      var on = i + 1 === n;
      p.classList.toggle("active", on);
      if (on) p.removeAttribute("hidden");
      else p.setAttribute("hidden", "");
    });
    document.querySelectorAll(".note-body").forEach(function (el) {
      el.classList.toggle("on", Number(el.getAttribute("data-note")) === n);
    });
    document.querySelectorAll(".strip-item").forEach(function (b) {
      if (Number(b.getAttribute("data-step")) === n) b.setAttribute("aria-current", "step");
      else b.removeAttribute("aria-current");
    });
    if (n === 2) renderWall();
    if (n === 3) renderInsights();
  }

  document.querySelectorAll("[data-step], [data-go-step]").forEach(function (el) {
    el.addEventListener("click", function () {
      var n = el.getAttribute("data-go-step") || el.getAttribute("data-step");
      if (n) setStep(n);
    });
  });

  document.querySelectorAll(".stance").forEach(function (btn) {
    btn.addEventListener("click", function () {
      chosenStance = btn.getAttribute("data-stance");
      document.querySelectorAll(".stance").forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
    });
  });

  function applyStance(id) {
    chosenStance = id;
    document.querySelectorAll(".stance").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-stance") === id ? "true" : "false");
    });
  }

  function submitActivity(text, stance, auto) {
    var reply = document.getElementById("reply");
    var s = stance || chosenStance;
    var t = (text != null ? text : (reply && reply.value || "")).trim();
    if (!s) {
      flashHelp("Choose a stance first — or tap a sample chip.");
      return;
    }
    if (!t) {
      flashHelp("Add one sentence, or tap a sample chip.");
      return;
    }
    if (reply) reply.value = t;
    applyStance(s);
    visitorText = t;
    chosenStance = s;
    submitted = true;
    renderWall();
    if (auto !== "stay") setTimeout(function () { setStep(3); }, reduced ? 0 : 550);
  }

  function flashHelp(msg) {
    var help = document.querySelector("#panel-2 .help");
    if (!help) return;
    var prev = help.getAttribute("data-orig") || help.textContent;
    help.setAttribute("data-orig", prev);
    help.textContent = msg;
    help.style.color = "#8a4e1d";
    setTimeout(function () {
      help.textContent = prev;
      help.style.color = "";
    }, 2600);
  }

  document.getElementById("submit-activity").addEventListener("click", function () {
    submitActivity(null, chosenStance, "stay");
  });
  document.querySelectorAll(".chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      submitActivity(chip.getAttribute("data-text"), chip.getAttribute("data-chip"), "go");
    });
  });

  function peerCard(p, isYou) {
    var el = document.createElement("div");
    el.className = "peer" + (isYou ? " you" : "");
    el.innerHTML = '<div class="peer-top"><span class="peer-name"></span><span></span></div><p></p>';
    el.querySelector(".peer-name").textContent = isYou ? "You" : p.name;
    var tags = el.querySelector(".peer-top span:last-child");
    var st = document.createElement("span");
    st.className = "tag stance";
    st.textContent = p.label || STANCE_LABEL[p.stance];
    tags.appendChild(st);
    if (p.first) {
      var f = document.createElement("span");
      f.className = "tag first";
      f.textContent = "First-time contributor";
      f.style.marginLeft = "6px";
      tags.appendChild(f);
    }
    if (isYou) {
      var y = document.createElement("span");
      y.className = "tag you";
      y.textContent = "Your response";
      y.style.marginLeft = "6px";
      tags.appendChild(y);
    }
    el.querySelector("p").textContent = p.text;
    return el;
  }

  function renderWall() {
    var wall = document.getElementById("peer-wall");
    if (!wall) return;
    wall.innerHTML = "";
    PEERS.forEach(function (p) { wall.appendChild(peerCard(p, false)); });
    if (submitted) {
      wall.insertBefore(peerCard({ name: "You", stance: chosenStance, label: STANCE_LABEL[chosenStance], text: visitorText, first: false }, true), wall.firstChild);
    }
  }

  function renderInsights() {
    var pulse = document.getElementById("pulse-num");
    var amber = document.getElementById("amber-callout");
    if (submitted) {
      pulse.innerHTML = '25 <span>/ 27 submitted</span>';
      amber.textContent = "2 first-time contributors have written ideas ready — and your response is now in the room. Invite the writing, not the person.";
    } else {
      pulse.innerHTML = '24 <span>/ 26 submitted</span>';
      amber.textContent = "2 first-time contributors have written ideas ready — invite the writing, not the person, into the room.";
    }
    var root = document.getElementById("clusters");
    root.innerHTML = "";
    CLUSTERS.forEach(function (c) {
      var div = document.createElement("div");
      div.className = "cluster";
      var h = document.createElement("h4");
      h.textContent = c.title;
      var p = document.createElement("p");
      p.textContent = c.desc;
      div.appendChild(h);
      div.appendChild(p);
      if (submitted && chosenStance === c.id) {
        var yours = document.createElement("div");
        yours.className = "your-card";
        var tag = document.createElement("span");
        tag.className = "tag you";
        tag.textContent = "Your response";
        yours.appendChild(tag);
        yours.appendChild(document.createTextNode(" “" + visitorText + "”"));
        div.appendChild(yours);
      } else if (!submitted && c.id === "immediate") {
        var hint = document.createElement("p");
        hint.style.marginTop = "8px";
        hint.style.color = "var(--caption)";
        hint.textContent = "Your response will appear in a cluster after you submit a stance in Step 02.";
        div.appendChild(hint);
      }
      root.appendChild(div);
    });
    document.getElementById("facilitator-prompt").textContent =
      "Before we open the floor, I want to start from a written idea that came in from a first-time contributor: “" + QUIET_IDEA + "” How does this sit with the other views in the room?";
  }

  renderWall();
  renderInsights();

  /* ---------- 3D studio island ---------- */
  var studioVisible = true;
  var dolly = 0;
  var hotspots = {};

  function initStudio() {
    var host = document.getElementById("studio-canvas");
    var fallback = document.getElementById("webgl-fallback");
    if (typeof THREE === "undefined") {
      fallback.classList.add("on");
      return;
    }
    var width = host.clientWidth || window.innerWidth;
    var height = host.clientHeight || window.innerHeight;
    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch (err) {
      fallback.classList.add("on");
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    host.appendChild(renderer.domElement);

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 80);
    var target = new THREE.Vector3(0, 0.35, 0);
    var orbit = { theta: 0.62, phi: 0.92, radius: 7.6, auto: !reduced, dragging: false, px: 0, py: 0, resume: 0 };

    function placeCam() {
      var r = orbit.radius - dolly * 1.5;
      var x = r * Math.sin(orbit.phi) * Math.cos(orbit.theta);
      var y = r * Math.cos(orbit.phi);
      var z = r * Math.sin(orbit.phi) * Math.sin(orbit.theta);
      camera.position.set(target.x + x, target.y + y, target.z + z);
      camera.lookAt(target);
    }
    placeCam();

    scene.add(new THREE.HemisphereLight(0xFFFBF2, 0xD8CEBE, 1.1));
    var key = new THREE.DirectionalLight(0xFFF5E4, 1.4);
    key.position.set(4.2, 7.2, 3.4);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 20;
    key.shadow.camera.left = -6;
    key.shadow.camera.right = 6;
    key.shadow.camera.top = 6;
    key.shadow.camera.bottom = -6;
    key.shadow.radius = 4;
    scene.add(key);
    var rim = new THREE.DirectionalLight(0xDCE8F5, 0.55);
    rim.position.set(-5.5, 3.2, -4.2);
    scene.add(rim);

    var island = new THREE.Group();
    scene.add(island);

    function mesh(geo, mat, x, y, z, shadow) {
      var m = new THREE.Mesh(geo, mat);
      m.position.set(x || 0, y || 0, z || 0);
      m.castShadow = shadow !== false;
      m.receiveShadow = true;
      return m;
    }

    var oak = new THREE.MeshStandardMaterial({ color: 0xC9A679, roughness: 0.68, metalness: 0.04 });
    var oakEdge = new THREE.MeshStandardMaterial({ color: 0xB89366, roughness: 0.7, metalness: 0.04 });
    var stone = new THREE.MeshStandardMaterial({ color: 0xE6DFD3, roughness: 0.82, metalness: 0.02 });
    var stoneDark = new THREE.MeshStandardMaterial({ color: 0xD8D0C3, roughness: 0.8, metalness: 0.02 });
    var paperMat = new THREE.MeshStandardMaterial({ color: 0xFAF7F0, roughness: 0.86, metalness: 0 });
    var paper2 = new THREE.MeshStandardMaterial({ color: 0xF1ECE2, roughness: 0.88, metalness: 0 });
    var brass = new THREE.MeshStandardMaterial({ color: 0x9A7442, roughness: 0.4, metalness: 0.35 });
    var ink = new THREE.MeshStandardMaterial({ color: 0x1F242D, roughness: 0.4, metalness: 0.2 });
    var charcoal = new THREE.MeshStandardMaterial({ color: 0x232834, roughness: 0.55, metalness: 0.12 });
    var tealGlow = new THREE.MeshStandardMaterial({ color: 0xE7F4F2, emissive: 0x1F7A73, emissiveIntensity: 0.45, roughness: 0.35, metalness: 0.08 });

    var top = mesh(new THREE.BoxGeometry(4.4, 0.14, 2.55), oak, 0, 0.55, 0);
    var chamfer = mesh(new THREE.BoxGeometry(4.2, 0.08, 2.38), oakEdge, 0, 0.44, 0);
    var base = mesh(new THREE.BoxGeometry(3.7, 0.22, 2.05), stone, 0, 0.28, 0);
    var pedestal = mesh(new THREE.BoxGeometry(1.15, 0.7, 0.85), stoneDark, 0, -0.18, 0);
    var plinth = mesh(new THREE.BoxGeometry(1.55, 0.08, 1.2), stone, 0, -0.56, 0);
    island.add(top, chamfer, base, pedestal, plinth);

    // soft contact shadow
    var sc = document.createElement("canvas");
    sc.width = sc.height = 256;
    var ctx = sc.getContext("2d");
    var grd = ctx.createRadialGradient(128, 128, 16, 128, 128, 128);
    grd.addColorStop(0, "rgba(24,28,36,0.14)");
    grd.addColorStop(0.55, "rgba(24,28,36,0.05)");
    grd.addColorStop(1, "rgba(24,28,36,0)");
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, 256, 256);
    var shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(7.2, 4.6),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -1.22;
    scene.add(shadow);

    function makeHot(id, group, y) {
      group.userData = { id: id, baseY: y, lift: 0 };
      group.traverse(function (ch) { ch.userData.id = id; });
      island.add(group);
      hotspots[id] = group;
      return group;
    }

    // 1. Top-left — Lecturer's Worksheet
    var sheets = new THREE.Group();
    var s1 = mesh(new THREE.BoxGeometry(0.95, 0.02, 1.22), paperMat, -1.35, 0.71, -0.55);
    var s2 = mesh(new THREE.BoxGeometry(0.95, 0.02, 1.22), paper2, -1.32, 0.735, -0.58);
    s2.rotation.y = 0.04;
    var s3 = mesh(new THREE.BoxGeometry(0.95, 0.02, 1.22), paperMat, -1.37, 0.76, -0.52);
    s3.rotation.y = -0.05;
    var pen = mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.72, 12), ink, -0.92, 0.79, -0.28);
    pen.rotation.z = Math.PI / 2;
    pen.rotation.y = 0.45;
    var nib = mesh(new THREE.ConeGeometry(0.025, 0.08, 8), brass, -0.58, 0.79, -0.42);
    nib.rotation.z = -Math.PI / 2;
    nib.rotation.y = 0.45;
    sheets.add(s1, s2, s3, pen, nib);
    makeHot("worksheet", sheets, 0);

    // 2. Center-left / front — Learning Tablet
    var tab = new THREE.Group();
    var body = mesh(new THREE.BoxGeometry(1.15, 0.06, 0.78), charcoal, -0.55, 0.78, 0.7);
    var screen = mesh(new THREE.BoxGeometry(1.02, 0.01, 0.66), tealGlow, -0.55, 0.815, 0.7);
    var bezel = mesh(new THREE.BoxGeometry(1.15, 0.02, 0.78), charcoal, -0.55, 0.75, 0.7);
    tab.add(body, bezel, screen);
    tab.rotation.x = -0.22;
    tab.rotation.y = -0.28;
    makeHot("tablet", tab, 0);
    var tabLight = new THREE.PointLight(0x1F7A73, 0.4, 2.2);
    tabLight.position.set(-0.55, 0.95, 0.7);
    tab.add(tabLight);

    // 3. Top-right — Glass Neural Orb on a brushed-bronze ring pedestal
    var orbG = new THREE.Group();
    var glass = new THREE.MeshPhysicalMaterial({
      color: 0xf3efe6,
      metalness: 0.08,
      roughness: 0.12,
      transparent: true,
      opacity: 0.4,
      depthWrite: false
    });
    var ox = 1.38, oz = -0.62;
    var ring = mesh(new THREE.TorusGeometry(0.17, 0.028, 14, 40), brass, ox, 0.69, oz);
    ring.rotation.x = Math.PI / 2;
    var disc = mesh(new THREE.CylinderGeometry(0.15, 0.18, 0.07, 28), brass, ox, 0.655, oz);
    var ball = mesh(new THREE.SphereGeometry(0.32, 48, 32), glass, ox, 1.08, oz);
    var wire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.22, 1),
      new THREE.MeshBasicMaterial({ color: 0x9A7442, wireframe: true, transparent: true, opacity: 0.75 })
    );
    wire.position.set(ox, 1.08, oz);
    var core = mesh(new THREE.SphereGeometry(0.07, 16, 12), new THREE.MeshStandardMaterial({ color: 0x1F7A73, emissive: 0x1F7A73, emissiveIntensity: 0.55, roughness: 0.3 }), ox, 1.08, oz, false);
    var orbLight = new THREE.PointLight(0x9A7442, 0.45, 2.4);
    orbLight.position.set(ox, 1.1, oz);
    orbG.add(ring, disc, ball, wire, core, orbLight);
    orbG.userData.wire = wire;
    makeHot("orb", orbG, 0);

    // 4. Bottom-right — Archival ledger, clearly separated from the orb
    var book = new THREE.Group();
    var lx = 1.32, lz = 0.68;
    var cover = mesh(new THREE.BoxGeometry(0.72, 0.14, 1.05), new THREE.MeshStandardMaterial({ color: 0x262C3A, roughness: 0.7, metalness: 0.08 }), lx, 0.72, lz);
    var pages = mesh(new THREE.BoxGeometry(0.64, 0.12, 1.0), paper2, lx + 0.02, 0.72, lz);
    var spine = mesh(new THREE.BoxGeometry(0.08, 0.16, 1.05), new THREE.MeshStandardMaterial({ color: 0x1a1f2a, roughness: 0.55, metalness: 0.1 }), lx - 0.34, 0.72, lz);
    var mark = mesh(new THREE.BoxGeometry(0.12, 0.005, 0.62), new THREE.MeshStandardMaterial({ color: 0xD7C4A3, roughness: 0.5, metalness: 0.1 }), lx + 0.02, 0.795, lz, false);
    book.add(cover, pages, spine, mark);
    book.rotation.y = 0.22;
    makeHot("ledger", book, 0);

    var routes = {
      worksheet: function () { document.getElementById("walkthrough").scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" }); setStep(1); },
      tablet: function () { document.getElementById("walkthrough").scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" }); setStep(2); },
      orb: function () { window.location.href = "skills.html"; },
      ledger: function () { window.location.href = "work.html#timeline"; }
    };
    document.querySelectorAll(".hot-label, .hot-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-hot");
        if (routes[id]) routes[id]();
      });
    });

    var ray = new THREE.Raycaster();
    var mouse = new THREE.Vector2();
    var hovered = null;

    function setHover(id) {
      hovered = id;
      Object.keys(hotspots).forEach(function (k) {
        var g = hotspots[k];
        g.userData.lift = k === id ? 1 : 0;
        g.traverse(function (ch) {
          if (ch.isMesh && ch.material && ch.material.emissive && ch.material !== tealGlow && !ch.material.transmission) {
            if (k === id) {
              ch.userData._em = ch.userData._em || ch.material.emissive.getHex();
              ch.material.emissive.setHex(0xd7c4a3);
              ch.material.emissiveIntensity = 0.18;
            } else if (ch.userData._em != null) {
              ch.material.emissive.setHex(ch.userData._em);
              ch.material.emissiveIntensity = ch.userData._emi || 0;
            }
          }
        });
      });
      document.querySelectorAll(".hot-label").forEach(function (l) {
        l.classList.toggle("on", l.getAttribute("data-hot") === id);
      });
      renderer.domElement.style.cursor = id ? "pointer" : (orbit.dragging ? "grabbing" : "grab");
    }

    function pick(ev) {
      var rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      ray.setFromCamera(mouse, camera);
      var hits = ray.intersectObjects(island.children, true);
      for (var i = 0; i < hits.length; i++) {
        if (hits[i].object.userData && hits[i].object.userData.id) return hits[i].object.userData.id;
      }
      return null;
    }

    renderer.domElement.style.cursor = "grab";
    renderer.domElement.addEventListener("pointermove", function (ev) {
      if (orbit.dragging) {
        var dx = ev.clientX - orbit.px;
        var dy = ev.clientY - orbit.py;
        orbit.px = ev.clientX;
        orbit.py = ev.clientY;
        orbit.theta -= dx * 0.005;
        orbit.phi = Math.max(0.42, Math.min(1.18, orbit.phi - dy * 0.005));
        return;
      }
      setHover(pick(ev));
    });
    renderer.domElement.addEventListener("pointerdown", function (ev) {
      if (ev.button !== 0) return;
      orbit.dragging = true;
      orbit.auto = false;
      orbit.px = ev.clientX;
      orbit.py = ev.clientY;
      orbit.downX = ev.clientX;
      orbit.downY = ev.clientY;
      orbit.clickId = pick(ev);
      renderer.domElement.style.cursor = "grabbing";
      renderer.domElement.setPointerCapture(ev.pointerId);
    });
    renderer.domElement.addEventListener("pointerup", function (ev) {
      var id = orbit.clickId;
      var moved = Math.abs(ev.clientX - (orbit.downX || ev.clientX)) + Math.abs(ev.clientY - (orbit.downY || ev.clientY));
      orbit.dragging = false;
      orbit.resume = performance.now() + 2800;
      renderer.domElement.style.cursor = "grab";
      if (id && pick(ev) === id && moved < 8 && routes[id]) routes[id]();
    });
    renderer.domElement.addEventListener("pointerleave", function () {
      if (!orbit.dragging) setHover(null);
    });

    window.addEventListener("keydown", function (ev) {
      if (ev.target && /INPUT|TEXTAREA|SELECT/.test(ev.target.tagName)) return;
      var used = false;
      if (ev.key === "ArrowLeft") { orbit.theta += 0.12; orbit.auto = false; orbit.resume = performance.now() + 2800; used = true; }
      if (ev.key === "ArrowRight") { orbit.theta -= 0.12; orbit.auto = false; orbit.resume = performance.now() + 2800; used = true; }
      if (ev.key === "ArrowUp") { orbit.phi = Math.max(0.42, orbit.phi - 0.08); orbit.auto = false; orbit.resume = performance.now() + 2800; used = true; }
      if (ev.key === "ArrowDown") { orbit.phi = Math.min(1.18, orbit.phi + 0.08); orbit.auto = false; orbit.resume = performance.now() + 2800; used = true; }
      if (used) ev.preventDefault();
    });

    var vis = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { studioVisible = en.isIntersecting; });
    }, { threshold: 0.02 });
    vis.observe(document.getElementById("studio"));

    function projectLabels() {
      var w = host.clientWidth, h = host.clientHeight;
      var v = new THREE.Vector3();
      document.querySelectorAll(".hot-label").forEach(function (label) {
        var id = label.getAttribute("data-hot");
        var g = hotspots[id];
        if (!g) return;
        if (!g.userData.centre) { var bb = new THREE.Box3().setFromObject(g); g.userData.centre = bb.getCenter(new THREE.Vector3()); g.userData.centre.y = bb.max.y + 0.08; g.worldToLocal(g.userData.centre); }
        v.copy(g.userData.centre);
        g.localToWorld(v);
        v.project(camera);
        var x = (v.x * 0.5 + 0.5) * w;
        var y = (-v.y * 0.5 + 0.5) * h;
        label.style.left = x + "px";
        label.style.top = y + "px";
        var onScreen = v.z < 1 && x > 40 && x < w - 40 && y > 60 && y < h - 20;
        var active = hovered === id || document.activeElement === label;
        label.classList.toggle("show", onScreen);
      });
    }

    var clock = new THREE.Clock();
    function tick() {
      requestAnimationFrame(tick);
      var t = clock.getElapsedTime();
      var dt = Math.min(clock.getDelta ? 0.05 : 0.016, 0.05);
      // Clock.getDelta already consumed after getElapsedTime in r160? Use fixed dt from t
      if (!studioVisible) return;
      if (!reduced) {
        if (!orbit.auto && performance.now() > orbit.resume && !orbit.dragging) orbit.auto = true;
        if (orbit.auto && !orbit.dragging) orbit.theta += 0.08 * 0.016;
        island.position.y = Math.sin(t * 0.55) * 0.05;
        shadow.position.y = -1.22;
        shadow.material.opacity = 0.9 + Math.sin(t * 0.55) * 0.06;
        if (hotspots.orb && hotspots.orb.userData.wire) {
          hotspots.orb.userData.wire.rotation.y = t * 0.25;
          hotspots.orb.userData.wire.rotation.x = Math.sin(t * 0.3) * 0.2;
        }
      }
      Object.keys(hotspots).forEach(function (k) {
        var g = hotspots[k];
        var dest = reduced ? 0 : (g.userData.lift ? 0.11 : 0);
        var cur = g.position.y;
        g.position.y = cur + (dest - cur) * (reduced ? 1 : 0.12);
      });
      var hero = document.getElementById("studio");
      var tDolly = 0;
      if (hero && !reduced) {
        tDolly = Math.max(0, Math.min(1, window.scrollY / Math.max(1, hero.offsetHeight * 0.85)));
      }
      dolly += (tDolly - dolly) * (reduced ? 1 : 0.08);
      var copy = document.querySelector(".hero-copy");
      if (copy) copy.style.opacity = "1";
      placeCam();
      projectLabels();
      renderer.render(scene, camera);
    }
    renderer.domElement.addEventListener("webglcontextlost", function (e) {
      e.preventDefault();
      fallback.classList.add("on");
    });
    window.addEventListener("resize", function () {
      var w = host.clientWidth, h = host.clientHeight;
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    tick();
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", initStudio);
  } else {
    // three.js is loaded in a previous script tag; it should already be present
    if (typeof THREE === "undefined") {
      window.addEventListener("load", initStudio);
    } else {
      initStudio();
    }
  }
})();
