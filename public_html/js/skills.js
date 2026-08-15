/**
 * skills.js — renders skills as a quiet editorial index.
 * No 3D here. Just rows of {name, desc, tags}.
 */
(function () {
  'use strict';

  const data = window.DI_SKILLS || [];
  const list = document.getElementById('skillsList');
  if (!list || !data.length) return;

  data.forEach(s => {
    const li = document.createElement('li');
    li.className = 'skill-row';
    li.setAttribute('data-cursor', 'view');
    const tags = s.children.map(c => c.label).join(' · ');
    li.innerHTML = `
      <h3 class="sr-name">${escapeHtml(s.label)}</h3>
      <div>
        <p class="sr-desc">${escapeHtml(s.desc)}</p>
        <div class="sr-tags">${escapeHtml(tags)}</div>
      </div>
    `;
    list.appendChild(li);
  });

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[c]));
  }
})();
