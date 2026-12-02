/* Home hero: Real Portrait → Stylised 3D Studio Avatar.
   Both layers are the same 1:1 framing (assets/tbj-portrait.webp and assets/hero-avatar.webp share
   eye line, chin and shoulders — checked numerically; fine-tune with --av-scale/--av-x/--av-y on .morph-stage
   if either image is ever replaced). One progress value v (0 = portrait, 1 = avatar) drives a diagonal
   clip-path seam. v is set by the slider, the seam handle and by scrolling the hero. The avatar
   tilts in 3D on hover/drag once revealed. Reduced motion: no scroll morph, no tilt, no scan shimmer. */
(function () {
  "use strict";
  var root = document.getElementById("morph");
  if (!root) return;
  var stage = root.querySelector(".morph-stage");
  var avatar = root.querySelector(".avatar-img");
  var handle = root.querySelector(".seam-handle");
  var line = root.querySelector(".seam line");
  var range = root.querySelector("#morph-range");
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var userV = 0, shownV = 0, scrollP = 0, seamDrag = false;
  var tilt = { rx: 0, ry: 0, tx: 0, ty: 0, hover: false, dragging: false, px: 0, py: 0 };

  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function apply(v) {
    var seamX = -8 + (1 - v) * 116;
    var top = seamX + 6, bot = seamX - 6;
    stage.style.setProperty("--cut-top", top + "%");
    stage.style.setProperty("--cut-bot", bot + "%");
    stage.style.setProperty("--seam", seamX + "%");
    stage.style.setProperty("--lattice", (0.75 * (1 - v) + 0.08).toFixed(3));
    stage.style.setProperty("--scan", (v > 0.02 && v < 0.98 && !reduced) ? "1" : "0");
    line.setAttribute("x1", top); line.setAttribute("x2", bot);
    handle.style.left = seamX + "%"; handle.style.top = "50%";
    handle.style.visibility = (seamX < -2 || seamX > 102) ? "hidden" : "visible";
    handle.setAttribute("aria-valuenow", Math.round(v * 100));
    stage.classList.toggle("avatar-live", v > 0.9);
  }
  function setUser(v) { userV = clamp(v, 0, 1); range.value = Math.round(userV * 100); }
  range.addEventListener("input", function () { userV = range.value / 100; scrollP = 0; });

  function vFromX(clientX) { var r = stage.getBoundingClientRect(); var pct = (clientX - r.left) / r.width * 100; return clamp(1 - (pct + 8) / 116, 0, 1); }
  handle.addEventListener("pointerdown", function (e) { seamDrag = true; handle.setPointerCapture(e.pointerId); e.preventDefault(); });
  handle.addEventListener("pointermove", function (e) { if (seamDrag) { setUser(vFromX(e.clientX)); scrollP = 0; } });
  handle.addEventListener("pointerup", function () { seamDrag = false; });
  handle.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") { setUser(userV + 0.05); e.preventDefault(); }
    if (e.key === "ArrowRight") { setUser(userV - 0.05); e.preventDefault(); }
  });

  if (!reduced) {
    window.addEventListener("scroll", function () { scrollP = clamp(window.scrollY / 520, 0, 1); }, { passive: true });
    // 3D tilt: follows the pointer over the stage; fades in as the avatar is revealed
    stage.addEventListener("pointermove", function (e) {
      if (seamDrag) return;
      var r = stage.getBoundingClientRect();
      var nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
      tilt.hover = true; tilt.tx = nx; tilt.ty = ny;
    });
    stage.addEventListener("pointerleave", function () { tilt.hover = false; tilt.tx = 0; tilt.ty = 0; });
  }

  var visible = true, raf = 0, t0 = performance.now();
  if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(stage);

  function tick(now) {
    raf = requestAnimationFrame(tick);
    if (!visible) return;
    var targetV = reduced ? userV : clamp(userV + scrollP * (1 - userV), 0, 1);
    shownV += (targetV - shownV) * (reduced ? 1 : 0.14);
    apply(shownV);
    if (!reduced) {
      var t = (now - t0) / 1000;
      var amt = clamp((shownV - 0.55) / 0.4, 0, 1);            // no tilt while the faces must line up
      var idleX = Math.sin(t * 0.6) * 0.18, idleY = Math.cos(t * 0.45) * 0.12;
      var gx = tilt.hover ? tilt.tx : idleX, gy = tilt.hover ? tilt.ty : idleY;
      tilt.ry += ((gx * 14 * amt) - tilt.ry) * 0.08;
      tilt.rx += ((-gy * 9 * amt) - tilt.rx) * 0.08;
      avatar.style.setProperty("--ry", tilt.ry.toFixed(2) + "deg");
      avatar.style.setProperty("--rx", tilt.rx.toFixed(2) + "deg");
      avatar.style.setProperty("--tilt-zoom", (1 + 0.04 * amt).toFixed(3));
    }
  }
  apply(0);
  raf = requestAnimationFrame(tick);
  if (reduced) { setUser(0.5); }
  else {
    var start = performance.now() + 500;
    (function intro(now) {
      if (now < start) { requestAnimationFrame(intro); return; }
      var k = clamp((now - start) / 1400, 0, 1), e = 1 - Math.pow(1 - k, 3);
      if (!seamDrag && userV < 0.5 * e) setUser(0.5 * e);
      if (k < 1) requestAnimationFrame(intro);
    })(performance.now());
  }
})();
