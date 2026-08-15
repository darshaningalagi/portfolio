/**
 * cursor.js — minimal custom cursor.
 */
(function () {
  'use strict';
  const isTouch = matchMedia('(hover: none)').matches || ('ontouchstart' in window);
  if (isTouch) { document.body.classList.add('is-touch'); return; }

  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  const lab  = document.getElementById('cursorLabel');
  if (!dot || !ring || !lab) return;

  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, label = '';
  addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });

  function setLabel(t) { if (t === label) return; label = t; lab.textContent = t; }

  addEventListener('pointerover', (e) => {
    const t = e.target.closest('[data-cursor], a, button, [data-zone], canvas#world');
    if (!t) { ring.classList.remove('is-active'); setLabel(''); return; }
    ring.classList.add('is-active');
    if (t.dataset && t.dataset.cursor)    setLabel(t.dataset.cursor.toUpperCase());
    else if (t.tagName === 'A')           setLabel('OPEN');
    else if (t.tagName === 'BUTTON')      setLabel('CLICK');
    else if (t.id === 'world')            setLabel('EXPLORE');
    else                                  setLabel('ENTER');
  });
  addEventListener('pointerout', (e) => {
    const t = e.target.closest('[data-cursor], a, button, [data-zone], canvas#world');
    if (t) { ring.classList.remove('is-active'); setLabel(''); }
  });

  function loop() {
    dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%,-50%)`;
    rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
  }
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) loop();
})();
