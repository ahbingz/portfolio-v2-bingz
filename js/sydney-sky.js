/* Decorative low-poly floating islands for the Sydney Sky case page. Not the live planner. */
(function () {
  "use strict";
  var stage = document.getElementById("island-stage");
  var canvas = document.getElementById("island-canvas");
  if (!stage || !canvas || typeof THREE === "undefined") return;
  var reduced = window.TBJ && TBJ.reduced;
  var webgl = window.TBJ ? TBJ.webgl : true;
  if (!webgl) return;

  var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(32, 1, 0.1, 80);
  camera.position.set(0, 5.2, 11);
  camera.lookAt(0, 0.4, 0);

  scene.add(new THREE.AmbientLight(0xf7f1e4, 0.9));
  var sun = new THREE.DirectionalLight(0xfff4e0, 1.15);
  sun.position.set(6, 10, 4);
  scene.add(sun);
  var fill = new THREE.DirectionalLight(0xc9ddd8, 0.35);
  fill.position.set(-6, 3, -4);
  scene.add(fill);

  function disc(r, color, y) {
    var g = new THREE.CylinderGeometry(r, r * 0.86, 0.38, 7);
    var m = new THREE.MeshStandardMaterial({ color: color, roughness: 0.72, metalness: 0.04, flatShading: true });
    var mesh = new THREE.Mesh(g, m);
    mesh.position.y = y;
    return mesh;
  }
  function rock(r, color) {
    var g = new THREE.CylinderGeometry(r * 0.72, r * 0.95, 1.1, 6);
    var m = new THREE.MeshStandardMaterial({ color: color, roughness: 0.85, metalness: 0, flatShading: true });
    var mesh = new THREE.Mesh(g, m);
    mesh.position.y = -0.7;
    return mesh;
  }
  function island(x, z, r, top, stone, delay) {
    var g = new THREE.Group();
    g.add(disc(r, top, 0.12));
    g.add(rock(r, stone));
    g.position.set(x, 0, z);
    g.userData = { delay: delay, baseY: 0 };
    scene.add(g);
    return g;
  }

  var islands = [
    island(-3.2, 1.4, 1.15, 0x9fb7a0, 0x7a6a5f, 0),
    island(0.2, -0.2, 1.55, 0xc4b48a, 0x8a7358, 0.8),
    island(3.1, 1.1, 1.05, 0x8fa7c2, 0x6d655c, 1.4),
    island(-1.4, -2.2, 0.85, 0xd2a07a, 0x7a6a5f, 2.1),
    island(1.8, -2.4, 0.7, 0xb7c9a4, 0x6f675c, 2.7)
  ];

  function size() {
    var w = stage.clientWidth, h = stage.clientHeight;
    if (w < 2 || h < 2) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  size();
  window.addEventListener("resize", size);

  var clock = new THREE.Clock();
  var running = !reduced;
  function frame() {
    if (!running) return;
    var t = clock.getElapsedTime();
    islands.forEach(function (g) {
      g.position.y = g.userData.baseY + Math.sin(t * 0.7 + g.userData.delay) * 0.18;
      g.rotation.y = Math.sin(t * 0.15 + g.userData.delay) * 0.08;
    });
    camera.position.x = Math.sin(t * 0.08) * 0.4;
    camera.lookAt(0, 0.4, 0);
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  if (reduced) {
    renderer.render(scene, camera);
  } else {
    requestAnimationFrame(frame);
  }
})();
