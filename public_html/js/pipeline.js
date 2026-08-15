/**
 * pipeline.js — the "How I ship" rail.
 *
 * A horizontal SVG pipeline with five nodes (one per step) and a light
 * pulse that travels left-to-right. Each `<li>` reveals in step order.
 *
 * Conventions borrowed from ai-lab.js: IIFE, reduced-motion short-circuit,
 * IntersectionObserver pause on the parent section, visibilitychange pause
 * with start-time reset to absorb the pause gap. No global teardown — the
 * element-level data-pipeInit guard prevents double-init on re-runs.
 */
(function () {
  'use strict';

  var wrap = document.getElementById('pipeline');
  var list = document.getElementById('pipelineSteps');
  if (!wrap || !list || wrap.dataset.pipeInit === '1') return;
  wrap.dataset.pipeInit = '1';

  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items  = Array.prototype.slice.call(list.querySelectorAll('li[data-step]'));

  if (reduce) {
    items.forEach(function (li) { li.classList.add('is-in'); });
    return;
  }

  var nodes  = Array.prototype.slice.call(wrap.querySelectorAll('.pipeline-node'));
  var pulses = Array.prototype.slice.call(wrap.querySelectorAll('.pipeline-pulse'));

  // Staggered text reveal (data-reveal-delay is currently a no-op).
  items.forEach(function (li) {
    var step = parseInt(li.getAttribute('data-step'), 10) || 0;
    setTimeout(function () { li.classList.add('is-in'); }, (step - 1) * 140 + 240);
  });

  // Pause when the tab is hidden.
  var hidden = false;
  document.addEventListener('visibilitychange', function () {
    hidden = document.hidden;
    if (!hidden) start = performance.now();
  });

  // Pause when the section scrolls out of view.
  var section = wrap.closest('.zone-process') || wrap.closest('section');
  var inView = false;
  if ('IntersectionObserver' in window && section) {
    new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      if (inView) start = performance.now();
    }, { threshold: 0.15 }).observe(section);
  } else {
    inView = true;
  }

  // Rail geometry — viewBox space, mirrors the SVG markup.
  var NODE_X = [100, 280, 460, 640, 820];
  var RAIL_START = 40;
  var RAIL_END   = 960;
  var CYCLE      = 3.5;       // seconds per pulse traversal
  var ACTIVATE_RADIUS = 14;   // viewBox units — distance from node centre that triggers is-active

  var start = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    if (hidden || !inView) return;

    var t = (now - start) / 1000;
    var p = (t % CYCLE) / CYCLE;            // 0..1
    var x = RAIL_START + p * (RAIL_END - RAIL_START);

    for (var i = 0; i < nodes.length; i++) {
      var active = Math.abs(x - NODE_X[i]) < ACTIVATE_RADIUS;
      if (active !== nodes[i]._wasActive) {
        nodes[i].classList.toggle('is-active', active);
        nodes[i]._wasActive = active;
      }
    }

    for (var j = 0; j < pulses.length; j++) {
      var trail = j === 0 ? 0 : (j === 1 ? 18 : 32);
      var cx = Math.max(RAIL_START, x - trail);
      pulses[j].setAttribute('cx', cx);
      pulses[j].setAttribute('opacity', p < 0.95 ? 1 : 0);
    }
  }

  requestAnimationFrame(frame);
})();