/**
 * main.js — channels, contact form.
 */
(function () {
  'use strict';

  const cfg = window.DI_CONFIG || {};
  const social = cfg.social || {};
  const setHref = (id, href) => { const el = document.getElementById(id); if (el) el.href = href; };
  setHref('chEmail',    'mailto:' + (social.email || ''));
  setHref('chPhone',    'tel:' + (social.phone || ''));
  setHref('chGithub',   'https://github.com/' + (social.github || ''));
  setHref('chLinkedin', 'https://www.linkedin.com/in/' + (social.linkedin || ''));
  const gh = document.getElementById('chGithub');
  if (gh && social.github)   gh.textContent = 'github.com/' + social.github;
  const li = document.getElementById('chLinkedin');
  if (li && social.linkedin) li.textContent = 'linkedin.com/in/' + social.linkedin;
  const em = document.getElementById('chEmail');
  if (em && social.email)    em.textContent = social.email;
  const ph = document.getElementById('chPhone');
  if (ph && social.phone)    ph.textContent = social.phone;

  // contact form
  const form   = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const submit = document.getElementById('contactSubmit');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const payload = {
        name:    String(data.get('name')    || '').trim(),
        email:   String(data.get('email')   || '').trim(),
        message: String(data.get('message') || '').trim(),
        company_website: String(data.get('company_website') || '')
      };
      if (!payload.name || !payload.email || !payload.message) { status.textContent = 'Please fill all fields.'; status.className = 'form-status is-err'; return; }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(payload.email))    { status.textContent = 'That email does not look right.'; status.className = 'form-status is-err'; return; }
      if (payload.message.length < 8)                           { status.textContent = 'A few more words, please.'; status.className = 'form-status is-err'; return; }

      submit.disabled = true;
      status.className = 'form-status';
      status.textContent = 'Sending…';

      try {
        const res = await fetch('api/contact.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        const out = await res.json().catch(() => ({ ok: false, error: 'BAD_RESPONSE' }));
        if (res.ok && out.ok) { status.textContent = 'Message sent. Thank you.'; status.className = 'form-status is-ok'; form.reset(); }
        else { status.textContent = 'Could not send. Please try again.'; status.className = 'form-status is-err'; }
      } catch (err) {
        status.textContent = 'Network error. Please try again.'; status.className = 'form-status is-err';
      } finally {
        submit.disabled = false;
      }
    });
  }

  document.documentElement.classList.add('is-ready');
})();
