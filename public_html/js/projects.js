/**
 * projects.js — renders the work list and the modal.
 */
(function () {
  'use strict';

  const data = window.DI_PROJECTS || [];
  const list = document.getElementById('workList');
  if (!list || !data.length) return;

  // ---- list rows ----
  data.forEach(p => {
    const li = document.createElement('li');
    li.className = 'work-row';
    li.setAttribute('data-cursor', 'open');
    li.setAttribute('role', 'button');
    li.setAttribute('tabindex', '0');
    li.dataset.id = p.id;
    li.innerHTML = `
      <span class="wr-id">${p.id}</span>
      <h3 class="wr-name">${escapeHtml(p.name)}</h3>
      <p class="wr-summary">${escapeHtml(p.summary)}</p>
      <span class="wr-tech">${escapeHtml((p.tech[0] || '').toUpperCase())}${p.tech[1] ? ' · ' + escapeHtml(p.tech[1].toUpperCase()) : ''}</span>
      <span class="wr-arrow">→</span>
    `;
    list.appendChild(li);
    li.addEventListener('click', () => openModal(p));
    li.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(p); } });
  });

  // ---- modal ----
  const modal   = document.getElementById('projectModal');
  const mCanvas = document.getElementById('modalCanvas');
  const mClose  = document.getElementById('modalClose');
  if (!modal || !mCanvas) return;

  const mId = document.getElementById('mId');
  const mTitle = document.getElementById('mTitle');
  const mMeta = document.getElementById('mMeta');
  const mProblem = document.getElementById('mProblem');
  const mSolution = document.getElementById('mSolution');
  const mResult = document.getElementById('mResult');
  const mTech = document.getElementById('mTech');

  let mRenderer, mScene, mCamera, mFrame, mRunning = false;

  function openModal(p) {
    if (typeof modal.showModal !== 'function') return;
    mId.textContent = p.id;
    mTitle.textContent = p.name;
    mMeta.innerHTML = `
      <li><b>Year</b><span>${escapeHtml(p.year)}</span></li>
      <li><b>Role</b><span>${escapeHtml(p.role)}</span></li>
      <li><b>Status</b><span>Shipped</span></li>
    `;
    mProblem.textContent = p.problem;
    mSolution.textContent = p.solution;
    mResult.textContent = p.result;
    mTech.innerHTML = p.tech.map(t => `<span>${escapeHtml(t)}</span>`).join('');
    modal.showModal();

    if (mRenderer) mRenderer.dispose();
    const rect = mCanvas.getBoundingClientRect();
    mRenderer = new THREE.WebGLRenderer({ canvas: mCanvas, antialias: true, alpha: true });
    mRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    mRenderer.setSize(rect.width, rect.height, false);
    mRenderer.setClearColor(0x11141b, 1);

    mScene = new THREE.Scene();
    mCamera = new THREE.PerspectiveCamera(40, rect.width / rect.height, 0.1, 50);
    mCamera.position.set(0, 1, 6);

    mScene.add(new THREE.AmbientLight(0xb6c4d8, 0.35));
    const key = new THREE.DirectionalLight(0xffffff, 0.55); key.position.set(2, 3, 4);
    mScene.add(key);
    const fill = new THREE.PointLight(new THREE.Color(p.accent || 0xffb74d), 0.5, 30); fill.position.set(-2, 1, 2);
    mScene.add(fill);

    buildScene(p).forEach(o => mScene.add(o));

    mRunning = true;
    cancelAnimationFrame(mFrame);
    const step = (t) => {
      if (!mRunning) return;
      mFrame = requestAnimationFrame(step);
      mScene.children.forEach(c => { if (c.userData && c.userData.anim) c.userData.anim(t / 1000); });
      mScene.rotation.y = t * 0.0004;
      mRenderer.render(mScene, mCamera);
    };
    mFrame = requestAnimationFrame(step);
  }

  function closeModal() {
    mRunning = false;
    if (mRenderer) { mRenderer.dispose(); mRenderer = null; }
    if (modal.open) modal.close();
  }
  mClose.addEventListener('click', closeModal);
  modal.addEventListener('cancel', (e) => { e.preventDefault(); closeModal(); });
  modal.addEventListener('close',  closeModal);

  // ---- scenes (small vignettes per project) ----
  function buildScene(p) {
    switch (p.scene) {
      case 'clinic':     return clinicScene();
      case 'aers':       return aersScene();
      case 'analytics':  return analyticsScene();
      case 'enterprise': return enterpriseScene();
      default:           return [defaultScene()];
    }
  }
  function defaultScene() {
    return [new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ color: 0xffb74d, wireframe: true, emissive: 0xff8a3d, emissiveIntensity: 0.3 }))];
  }
  function clinicScene() {
    const grp = new THREE.Group();
    const wall = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.4, 1.2), new THREE.MeshStandardMaterial({ color: 0x2a3140, roughness: 0.7, metalness: 0.2 }));
    grp.add(wall);
    const trim = new THREE.MeshStandardMaterial({ color: 0xffb74d, emissive: 0xff8a3d, emissiveIntensity: 0.4 });
    const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.18, 0.06), trim);
    const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.6, 0.06), trim);
    crossH.position.z = 0.61; crossV.position.z = 0.61;
    grp.add(crossH, crossV);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const node = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 16), new THREE.MeshStandardMaterial({ color: 0x8a93a4, emissive: 0x4a5160, emissiveIntensity: 0.3 }));
      node.userData = { angle: a, radius: 1.8 };
      grp.add(node);
    }
    grp.userData.anim = () => {
      grp.children.forEach(c => {
        if (c.userData && c.userData.angle !== undefined) {
          c.userData.angle += 0.004;
          c.position.set(Math.cos(c.userData.angle) * c.userData.radius, Math.sin(c.userData.angle) * 0.6, Math.sin(c.userData.angle) * c.userData.radius);
        }
      });
    };
    return [grp];
  }
  function aersScene() {
    const grp = new THREE.Group();
    const city = new THREE.MeshStandardMaterial({ color: 0x4a5160, emissive: 0x1e232e, emissiveIntensity: 0.3 });
    for (let i = 0; i < 30; i++) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.4 + Math.random() * 0.6, 0.1), city);
      m.position.set((Math.random() - 0.5) * 4, -0.6, (Math.random() - 0.5) * 4);
      grp.add(m);
    }
    const hosp = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.5, 24), new THREE.MeshStandardMaterial({ color: 0x7af0c0, emissive: 0x7af0c0, emissiveIntensity: 0.4 }));
    hosp.position.set(-1.6, 0.1, 0); grp.add(hosp);
    const amb = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.18, 0.18), new THREE.MeshStandardMaterial({ color: 0x8a93a4, emissive: 0x4a5160, emissiveIntensity: 0.4 }));
    amb.userData = { angle: 0 }; grp.add(amb);
    const caller = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 16), new THREE.MeshStandardMaterial({ color: 0xffb74d, emissive: 0xff8a3d, emissiveIntensity: 0.5 }));
    caller.position.set(1.5, 0.4, -0.5); grp.add(caller);
    grp.userData.anim = () => {
      amb.userData.angle += 0.02;
      amb.position.set(Math.cos(amb.userData.angle) * 1.4, 0.1, Math.sin(amb.userData.angle) * 1.4);
    };
    return [grp];
  }
  function analyticsScene() {
    const grp = new THREE.Group();
    const matB = new THREE.MeshStandardMaterial({ color: 0xffb74d, emissive: 0xff8a3d, emissiveIntensity: 0.35 });
    const bars = [];
    for (let i = 0; i < 7; i++) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1, 0.18), matB);
      m.position.set(-1.2 + i * 0.4, 0, 0);
      bars.push(m); grp.add(m);
    }
    const pts = []; for (let i = 0; i < 16; i++) pts.push(new THREE.Vector3(-1.6 + i * 0.22, 0.2 + Math.sin(i * 0.6) * 0.4, -0.6));
    grp.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x8a93a4 })));
    grp.userData.anim = (t) => {
      bars.forEach((b, i) => {
        const k = 0.4 + Math.abs(Math.sin(t * 0.6 + i * 0.5)) * 1.6;
        b.scale.y = k; b.position.y = k / 2 - 0.6;
      });
    };
    return [grp];
  }
  function enterpriseScene() {
    const grp = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: 0x4a5160, metalness: 0.5, roughness: 0.5 });
    for (let i = 0; i < 4; i++) {
      const rack = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.2, 0.4), mat);
      rack.position.set((i - 1.5) * 0.7, 0, 0); grp.add(rack);
      for (let j = 0; j < 6; j++) {
        const led = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.04), new THREE.MeshStandardMaterial({ color: 0xffb74d, emissive: 0xff8a3d, emissiveIntensity: 0.5 }));
        led.position.set((i - 1.5) * 0.7 + 0.18, -0.4 + j * 0.16, 0.21);
        led.userData = { blink: Math.random() };
        grp.add(led);
      }
    }
    grp.userData.anim = (t) => {
      grp.children.forEach(c => {
        if (c.userData && c.userData.blink !== undefined) c.material.emissiveIntensity = (Math.sin(t * 3 + c.userData.blink * 10) + 1) * 0.4;
      });
    };
    return [grp];
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[c]));
  }
})();
