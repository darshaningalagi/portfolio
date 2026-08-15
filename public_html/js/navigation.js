/**
 * navigation.js — masthead, scroll-driven state, title sync.
 */
(function () {
  'use strict';

  const items = Array.from(document.querySelectorAll('#hudMenu li'));
  const sections = Array.from(document.querySelectorAll('section.zone'));
  if (!sections.length) return;

  const clock = document.getElementById('hudClock');
  // Update the meta line with the current year on load (set server-side already,
  // but a client-side tick keeps it dynamic for visitors in different years).
  if (clock && !clock.dataset.locked) {
    // Initial state: keep the static "Open to work · 2026" text.
  }

  items.forEach(li => {
    li.addEventListener('click', () => {
      const z = li.dataset.zone;
      const sec = sections.find(s => s.dataset.zone === z);
      if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  document.querySelectorAll('[data-jump]').forEach(b => {
    b.addEventListener('click', () => {
      const z = b.dataset.jump;
      const sec = sections.find(s => s.dataset.zone === z);
      if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  function onScroll() {
    const y = window.scrollY + window.innerHeight * 0.35;
    let active = sections[0];
    for (const s of sections) if (s.offsetTop <= y) active = s;
    const z = active.dataset.zone;
    items.forEach(li => li.classList.toggle('is-active', li.dataset.zone === z));
    if (active.dataset.title) document.title = 'Darshan Ingalagi — ' + active.dataset.title;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
