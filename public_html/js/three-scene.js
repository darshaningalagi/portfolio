/**
 * three-scene.js — a neural network core, suspended in space.
 *
 * A central glowing amber core. Concentric rings rotate around it. Branching
 * connections radiate outward from the core to floating data nodes that drift
 * in formation. Pulses travel along the connections. The whole thing reads
 * as a "thinking machine" — calm, not theatrical. It moves slowly and
 * reacts gently to the cursor. Click pulses a shock-wave from the core.
 */
(function () {
  'use strict';

  const canvas = document.getElementById('world');
  if (!canvas || typeof THREE === 'undefined') return;

  const isTouch = matchMedia('(hover: none)').matches;
  const reduce  = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { canvas.classList.add('webgl-disabled'); return; }

  const dpr = Math.min(window.devicePixelRatio || 1, isTouch ? 1.25 : 1.75);

  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: !isTouch, alpha: true, powerPreference: 'high-performance' }); }
  catch (e) { canvas.classList.add('webgl-disabled'); return; }
  renderer.setPixelRatio(dpr);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.setClearColor(0x000000, 0);

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0.4, 8);

  // ---- Lighting: cool ambient + amber rim ----
  scene.add(new THREE.AmbientLight(0xb6c4d8, 0.35));

  const key = new THREE.PointLight(0xffb74d, 1.2, 24, 1.6);
  key.position.set(0, 0, 0);                    // inside the core
  scene.add(key);

  const rim = new THREE.DirectionalLight(0x88aaff, 0.35);
  rim.position.set(-3, 2, 4); scene.add(rim);

  const fill = new THREE.DirectionalLight(0xffd9a8, 0.18);
  fill.position.set(4, -2, 3); scene.add(fill);

  // ---- Root group: everything rotates as one slow system ----
  const root = new THREE.Group();
  scene.add(root);

  // ---- The CORE — an amber icosahedron with a softer glow shell ----
  const coreMat   = new THREE.MeshStandardMaterial({
    color: 0xffb74d, emissive: 0xff8a3d, emissiveIntensity: 1.2,
    roughness: 0.4, metalness: 0.2, flatShading: true,
  });
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.55, 1), coreMat);
  root.add(core);

  const halo = new THREE.Mesh(
    new THREE.SphereGeometry(0.85, 24, 16),
    new THREE.MeshBasicMaterial({ color: 0xffb74d, transparent: true, opacity: 0.06, side: THREE.BackSide })
  );
  root.add(halo);

  // ---- Concentric rings (the "halo" of the core) ----
  const rings = [];
  [
    { r: 1.15, tube: 0.012, color: 0xffb74d, opacity: 0.55, tilt: [0.4, 0, 0.2] },
    { r: 1.55, tube: 0.008, color: 0x8a93a4, opacity: 0.35, tilt: [-0.3, 0.5, 0] },
    { r: 2.10, tube: 0.006, color: 0x4a5160, opacity: 0.45, tilt: [1.0, 0.2, 0.6] },
  ].forEach((cfg) => {
    const geom = new THREE.TorusGeometry(cfg.r, cfg.tube, 8, 96);
    const mat  = new THREE.MeshBasicMaterial({ color: cfg.color, transparent: true, opacity: cfg.opacity });
    const m    = new THREE.Mesh(geom, mat);
    m.rotation.set(cfg.tilt[0], cfg.tilt[1], cfg.tilt[2]);
    root.add(m);
    rings.push(m);
  });

  // ---- Branching network: data nodes + edges from the core ----
  const NODE_COUNT = 28;
  const MAX_DIST   = 4.2;

  const nodes = [];
  // place nodes on a roughly spherical shell, biased to the upper hemisphere
  for (let i = 0; i < NODE_COUNT; i++) {
    const phi   = Math.acos(1 - 2 * (i + 0.5) / NODE_COUNT);          // Fibonacci-ish
    const theta = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5);
    const r     = 1.7 + (i % 5) * 0.45 + Math.random() * 0.4;

    const x = r * Math.sin(phi) * Math.cos(theta);
    const y = r * Math.cos(phi) * 0.9;                                // squash vertically a bit
    const z = r * Math.sin(phi) * Math.sin(theta);

    const size = 0.025 + Math.random() * 0.05;
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(size, 10, 8),
      new THREE.MeshStandardMaterial({
        color: 0xe6e9ef, emissive: 0x4a5160, emissiveIntensity: 0.6,
        roughness: 0.5, metalness: 0.3,
      })
    );
    m.position.set(x, y, z);
    m.userData = { base: m.position.clone(), phase: Math.random() * Math.PI * 2, speed: 0.4 + Math.random() * 0.6 };
    root.add(m);
    nodes.push(m);
  }

  // Edges — connect each node to its 1–2 nearest neighbours AND to the core.
  // We render them as a single LineSegments mesh for performance.
  const edgePositions = [];
  const corePos = new THREE.Vector3(0, 0, 0);

  // (a) every node → core
  nodes.forEach((n) => {
    edgePositions.push(corePos.x, corePos.y, corePos.z, n.position.x, n.position.y, n.position.z);
  });

  // (b) nearest-neighbour connections (top 2 by distance for each node)
  nodes.forEach((a, i) => {
    const distances = nodes
      .map((b, j) => ({ j, d: a.position.distanceTo(b.position) }))
      .filter((x) => x.j !== i)
      .sort((p, q) => p.d - q.d)
      .slice(0, 2);
    distances.forEach(({ j, d }) => {
      if (d > 2.4) return;                                               // only connect nearby
      if (j > i) {                                                       // dedupe
        edgePositions.push(a.position.x, a.position.y, a.position.z,
                           nodes[j].position.x, nodes[j].position.y, nodes[j].position.z);
      }
    });
  });

  const edgeGeom = new THREE.BufferGeometry();
  edgeGeom.setAttribute('position', new THREE.Float32BufferAttribute(edgePositions, 3));
  const edgeMat  = new THREE.LineBasicMaterial({
    color: 0x4a5160, transparent: true, opacity: 0.55,
  });
  const edges = new THREE.LineSegments(edgeGeom, edgeMat);
  root.add(edges);

  // A second, additive "glow" set on top in amber for accent lines
  const glowMat = new THREE.LineBasicMaterial({
    color: 0xffb74d, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending,
  });
  const glowEdges = new THREE.LineSegments(edgeGeom.clone(), glowMat);
  glowEdges.scale.setScalar(1.001);
  root.add(glowEdges);

  // ---- Travelling pulses along edges (visual heartbeat) ----
  const PULSE_COUNT = 14;
  const pulses = [];
  const edgeIndexList = [];
  for (let i = 0; i < edgePositions.length; i += 6) {
    edgeIndexList.push({
      from: new THREE.Vector3(edgePositions[i],     edgePositions[i + 1], edgePositions[i + 2]),
      to:   new THREE.Vector3(edgePositions[i + 3], edgePositions[i + 4], edgePositions[i + 5]),
    });
  }

  for (let i = 0; i < PULSE_COUNT; i++) {
    const e = edgeIndexList[Math.floor(Math.random() * edgeIndexList.length)];
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 8, 6),
      new THREE.MeshBasicMaterial({ color: 0xffb74d, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending })
    );
    m.userData = { edge: e, t: Math.random(), speed: 0.18 + Math.random() * 0.25 };
    root.add(m);
    pulses.push(m);
  }

  // ---- Shockwave ring on click ----
  let shockwave = null;
  function spawnShockwave() {
    if (shockwave) { root.remove(shockwave.geometry ? shockwave.geometry : shockwave); shockwave = null; }
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.55, 0.62, 64),
      new THREE.MeshBasicMaterial({ color: 0xffb74d, transparent: true, opacity: 0.85, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })
    );
    ring.userData = { t: 0, life: 1.0 };
    ring.lookAt(camera.position);
    root.add(ring);
    shockwave = ring;
  }

  canvas.addEventListener('click', spawnShockwave);

  // ---- Cursor parallax ----
  const target = { x: 0, y: 0 };
  const current = { x: 0, y: 0 };

  if (!isTouch) {
    window.addEventListener('mousemove', (e) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });
  }

  // ---- Resize ----
  function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight, false);
  }
  window.addEventListener('resize', onResize, { passive: true });

  // ---- Render loop ----
  const clock = new THREE.Clock();
  let frame = 0;

  function tick() {
    const dt = Math.min(clock.getDelta(), 0.05);
    const t  = clock.elapsedTime;
    frame++;

    // smooth cursor follow
    current.x += (target.x - current.x) * 0.06;
    current.y += (target.y - current.y) * 0.06;

    // root tilts gently toward the cursor
    root.rotation.y = current.x * 0.35 + t * 0.04;
    root.rotation.x = -current.y * 0.25 + Math.sin(t * 0.3) * 0.04;

    // rings spin independently
    rings[0].rotation.z += 0.0035;
    rings[1].rotation.z -= 0.0025;
    rings[2].rotation.z += 0.0018;
    rings[0].rotation.x += 0.0007;

    // core gentle pulse
    const pulse = 1 + Math.sin(t * 1.6) * 0.04;
    core.scale.setScalar(pulse);
    halo.scale.setScalar(1 + Math.sin(t * 1.1) * 0.06);
    coreMat.emissiveIntensity = 1.0 + Math.sin(t * 1.6) * 0.3;

    // nodes breathe + drift slightly
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const d = n.userData;
      n.position.x = d.base.x + Math.sin(t * d.speed + d.phase) * 0.04;
      n.position.y = d.base.y + Math.cos(t * d.speed * 0.9 + d.phase) * 0.05;
      n.position.z = d.base.z + Math.sin(t * d.speed * 0.7 + d.phase * 1.3) * 0.04;
    }

    // travelling pulses
    for (const p of pulses) {
      const d = p.userData;
      d.t += dt * d.speed;
      if (d.t > 1) {
        d.t = 0;
        // pick a new edge occasionally
        const e = edgeIndexList[Math.floor(Math.random() * edgeIndexList.length)];
        d.edge = e;
      }
      const e = d.edge;
      p.position.set(
        e.from.x + (e.to.x - e.from.x) * d.t,
        e.from.y + (e.to.y - e.from.y) * d.t,
        e.from.z + (e.to.z - e.from.z) * d.t
      );
      p.material.opacity = 0.4 + Math.sin(d.t * Math.PI) * 0.6;
    }

    // shockwave
    if (shockwave) {
      shockwave.userData.t += dt * 1.2;
      const s = 1 + shockwave.userData.t * 6;
      shockwave.scale.setScalar(s);
      shockwave.material.opacity = Math.max(0, 0.85 * (1 - shockwave.userData.t));
      shockwave.lookAt(camera.position);
      if (shockwave.userData.t >= 1) {
        root.remove(shockwave);
        shockwave = null;
      }
    }

    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  }

  // pause when off-screen to save battery
  let visible = true;
  document.addEventListener('visibilitychange', () => {
    visible = !document.hidden;
    if (visible) { clock.getDelta(); tick(); }
  });

  // initial pulse so it doesn't sit still on first paint
  setTimeout(spawnShockwave, 600);

  tick();
})();