/**
 * easter.js — quiet notes terminal.
 */
(function () {
  'use strict';

  const term     = document.getElementById('term');
  const termBody = document.getElementById('termBody');
  const termForm = document.getElementById('termForm');
  const termIn   = document.getElementById('termInput');
  const termClose= document.getElementById('termClose');
  if (!term || !termForm) return;

  function log(text, type) {
    const d = document.createElement('div');
    d.className = 'tline' + (type ? ' ' + type : '');
    d.textContent = text;
    termBody.appendChild(d);
    termBody.scrollTop = termBody.scrollHeight;
  }
  function open()  { term.classList.add('is-open'); termIn.focus(); log('notes open. type "help".', 'ok'); }
  function closeFn(){ term.classList.remove('is-open'); }

  const cmds = {
    help:     () => 'commands: help · about · work · skills · process · contact · clear · exit',
    about:    () => 'Darshan Ingalagi — full-stack · ai/ml · devops · cloud',
    work:     () => (window.DI_PROJECTS || []).map(p => '· ' + p.id + ' ' + p.name + ' (' + p.year + ')').join('\n'),
    skills:   () => (window.DI_SKILLS  || []).map(s => '· ' + s.label + ' — ' + s.children.map(c => c.label).join(', ')).join('\n'),
    process:  () => 'write · test · containerise · automate · watch',
    contact:  () => 'use the contact form in section 06, or the channels beside it.',
    clear:    () => { termBody.innerHTML = ''; return ''; },
    exit:     () => { closeFn(); return 'closed.'; }
  };

  termForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = termIn.value.trim().toLowerCase();
    if (!v) return;
    log('› ' + v);
    const fn = cmds[v];
    if (fn) { const out = fn(); if (out) out.split('\n').forEach(l => log(l, 'ok')); }
    else { log('not found: ' + v); }
    termIn.value = '';
  });
  termClose.addEventListener('click', closeFn);

  document.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (e.key === '`' || e.key === '~' || e.key === '\\') {
      e.preventDefault();
      if (term.classList.contains('is-open')) closeFn(); else open();
    }
  });
})();
