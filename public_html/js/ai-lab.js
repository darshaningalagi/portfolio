/**
 * ai-lab.js — small, dedicated neural-net scene for the AI Lab section.
 *
 * A tighter, more focused version of three-scene.js — fewer nodes, more
 * emphasis on the readout panel. Pulses travel at a calm cadence. Hovering
 * the canvas speeds them up.
 */
(function () {
  'use strict';

  const canvas = document.getElementById('aiCanvas');
  if (!canvas || typeof THREE === 'undefined') return;

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    canvas.classList.add('webgl-disabled'); return;
  }

  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); }
  catch (e) { canvas.classList.add('webgl-disabled'); return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0x000000, 0);

  const wrap = canvas.parentElement;
  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.set(0, 0, 7);

  scene.add(new THREE.AmbientLight(0xb6c4d8, 0.4));
  const key = new THREE.PointLight(0xffb74d, 1.0, 16); key.position.set(0, 0, 0);
  scene.add(key);

  const root = new THREE.Group();
  scene.add(root);

  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.45, 1),
    new THREE.MeshStandardMaterial({ color: 0xffb74d, emissive: 0xff8a3d, emissiveIntensity: 1.2, flatShading: true })
  );
  root.add(core);

  // nodes on a 3D ring around the core
  const nodes = [];
  const N = 18;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    const r = 2.0 + (i % 3) * 0.25;
    const y = Math.sin(a * 2) * 0.6;
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(0.06, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0xe6e9ef, emissive: 0x4a5160, emissiveIntensity: 0.4 })
    );
    m.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
    m.userData = { base: m.position.clone(), phase: Math.random() * Math.PI * 2 };
    root.add(m);
    nodes.push(m);
  }

  // edges from core to every node
  const positions = [];
  nodes.forEach((n) => {
    positions.push(0, 0, 0, n.position.x, n.position.y, n.position.z);
  });
  // ring edges
  for (let i = 0; i < N; i++) {
    const a = nodes[i].position, b = nodes[(i + 1) % N].position;
    positions.push(a.x, a.y, a.z, b.x, b.y, b.z);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  root.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x4a5160, transparent: true, opacity: 0.5 })));
  root.add(new THREE.LineSegments(g.clone(), new THREE.LineBasicMaterial({ color: 0xffb74d, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending })));

  // pulses
  const edges = [];
  for (let i = 0; i < positions.length; i += 6) {
    edges.push({ from: new THREE.Vector3(positions[i], positions[i + 1], positions[i + 2]),
                 to:   new THREE.Vector3(positions[i + 3], positions[i + 4], positions[i + 5]) });
  }
  const pulses = [];
  for (let i = 0; i < 8; i++) {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(0.05, 8, 6),
      new THREE.MeshBasicMaterial({ color: 0xffb74d, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending })
    );
    m.userData = { edge: edges[Math.floor(Math.random() * edges.length)], t: Math.random(), speed: 0.18 };
    root.add(m); pulses.push(m);
  }

  let hover = false;
  wrap.addEventListener('pointerenter', () => hover = true);
  wrap.addEventListener('pointerleave', () => hover = false);

  function size() {
    const w = wrap.clientWidth, h = wrap.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  size();
  window.addEventListener('resize', size);

  const clock = new THREE.Clock();
  function tick() {
    const dt = Math.min(clock.getDelta(), 0.05);
    const t  = clock.elapsedTime;

    root.rotation.y = t * 0.12;
    root.rotation.x = Math.sin(t * 0.3) * 0.1;

    const s = 1 + Math.sin(t * 1.6) * 0.05;
    core.scale.setScalar(s);

    for (const n of nodes) {
      const d = n.userData;
      n.position.x = d.base.x + Math.sin(t * 0.6 + d.phase) * 0.04;
      n.position.y = d.base.y + Math.cos(t * 0.5 + d.phase) * 0.06;
      n.position.z = d.base.z + Math.sin(t * 0.4 + d.phase) * 0.04;
    }

    const speed = hover ? 0.4 : 0.2;
    for (const p of pulses) {
      const d = p.userData;
      d.t += dt * speed;
      if (d.t > 1) { d.t = 0; d.edge = edges[Math.floor(Math.random() * edges.length)]; }
      const e = d.edge;
      p.position.set(
        e.from.x + (e.to.x - e.from.x) * d.t,
        e.from.y + (e.to.y - e.from.y) * d.t,
        e.from.z + (e.to.z - e.from.z) * d.t,
      );
      p.material.opacity = 0.3 + Math.sin(d.t * Math.PI) * 0.7;
    }

    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  }

  let visible = true;
  document.addEventListener('visibilitychange', () => {
    visible = !document.hidden;
    if (visible) { clock.getDelta(); tick(); }
  });

  // pause when off-screen
  const io = new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    if (visible) { clock.getDelta(); tick(); }
  }, { threshold: 0 });
  io.observe(wrap);

  tick();
})();