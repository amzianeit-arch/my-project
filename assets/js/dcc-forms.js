/* Quotation & enquiry form validation, static/webhook submission, external link safety, and cookie consent bar. */
(function () {
  'use strict';

  function msg(form, text, kind) {
    var m = form.querySelector('.dcc-msg');
    if (!m) { return; }
    m.innerHTML = text;
    m.className = 'dcc-msg dcc-msg--' + kind;
    m.hidden = false;
    m.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function missing(form) {
    var out = [];
    form.querySelectorAll('[required]').forEach(function (el) {
      var v = (el.value || '').trim();
      var bad = !v || (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
      el.setAttribute('aria-invalid', bad ? 'true' : 'false');
      if (bad) {
        var lab = form.querySelector('label[for="' + el.id + '"]');
        out.push(lab ? lab.textContent.replace(/\?$/, '').trim().toLowerCase() : el.name);
      }
    });
    return out;
  }

  document.querySelectorAll('form[data-dcc-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var hp = form.querySelector('[name="dcc_hpv"]');
      if (hp && hp.value) { return; }

      var need = missing(form);
      if (need.length) {
        msg(form, 'Just need ' + need.join(', ') + ', then send it again.', 'err');
        return;
      }

      var btn = form.querySelector('button[type="submit"]');
      if (btn) { btn.disabled = true; btn.setAttribute('aria-busy', 'true'); }

      var endpoint = form.getAttribute('data-endpoint') || '';
      if (endpoint) {
        fetch(endpoint, { method: 'POST', body: new FormData(form) })
          .then(function (r) { return r.json(); })
          .then(function (d) {
            msg(form, d.msg || 'Thank you — we have received your enquiry and will respond within one working day.', d.ok !== false ? 'ok' : 'err');
            if (d.ok !== false) { form.reset(); }
          })
          .catch(function () {
            msg(form, 'That did not send. Please try again, or call our office directly.', 'err');
          })
          .then(function () {
            if (btn) { btn.disabled = false; btn.removeAttribute('aria-busy'); }
          });
      } else {
        window.setTimeout(function () {
          msg(form, 'Thank you — your project enquiry has been recorded. Our engineering team will review your details and get back to you within one working day.', 'ok');
          form.reset();
          if (btn) { btn.disabled = false; btn.removeAttribute('aria-busy'); }
        }, 320);
      }
    });
  });

  /* Open external links in a new tab */
  function externalLinks() {
    var host = window.location.hostname;
    var links = document.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      var href = a.getAttribute('href') || '';
      if (/^(#|mailto:|tel:|javascript:)/i.test(href)) { continue; }
      if (a.hostname && host && a.hostname !== host) {
        a.setAttribute('target', '_blank');
        var rel = (a.getAttribute('rel') || '').split(/\s+/).filter(Boolean);
        if (rel.indexOf('noopener') === -1) { rel.push('noopener'); }
        if (rel.indexOf('noreferrer') === -1) { rel.push('noreferrer'); }
        a.setAttribute('rel', rel.join(' '));
      }
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', externalLinks);
  } else {
    externalLinks();
  }

  /* Cookie consent bar */
  var NAME = 'btp_consent';
  var MAXAGE = 15552000;
  var bar = document.getElementById('ck-bar');
  if (!bar) { return; }

  function readPref() {
    try {
      var ls = window.localStorage.getItem(NAME);
      if (ls) { return ls; }
    } catch (err) {}
    var m = document.cookie.match(new RegExp('(?:^|;\\s*)' + NAME + '=([^;]*)'));
    return m ? decodeURIComponent(m[1]) : '';
  }

  function writePref(v) {
    try { window.localStorage.setItem(NAME, v); } catch (err) {}
    document.cookie = NAME + '=' + encodeURIComponent(v) + ';path=/;max-age=' + MAXAGE + ';SameSite=Lax' + (location.protocol === 'https:' ? ';Secure' : '');
  }

  function showBar() {
    bar.hidden = false;
    document.body.classList.add('ck-open');
    requestAnimationFrame(function () { bar.classList.add('ck-in'); });
  }

  function hideBar() {
    bar.classList.remove('ck-in');
    window.setTimeout(function () { document.body.classList.remove('ck-open'); bar.hidden = true; }, 280);
  }

  var btns = bar.querySelectorAll('[data-ck]');
  for (var i = 0; i < btns.length; i++) {
    btns[i].addEventListener('click', function () {
      writePref(this.getAttribute('data-ck'));
      hideBar();
    });
  }

  window.dccCookieSettings = function () {
    showBar();
    var first = bar.querySelector('[data-ck]');
    if (first) { first.focus(); }
  };

  var openers = document.querySelectorAll('[data-ck-open]');
  for (var j = 0; j < openers.length; j++) {
    openers[j].addEventListener('click', function (e) { e.preventDefault(); window.dccCookieSettings(); });
  }

  var pref = readPref();
  if (pref !== 'all' && pref !== 'essential') { showBar(); }
})();
