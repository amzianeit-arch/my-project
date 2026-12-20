/* DC Carpentry & Construction, job 1821. Mockup behaviour only.
   Nothing here injects content: every word is in the HTML source (GEO rule). */
(function () {
  'use strict';

  /* Hero entrance.
     Armed only once the hero image has actually decoded, so the staggered
     reveal never plays over an empty box on a cold or throttled load. No
     timer anywhere: if the image errors, the error listener still releases it,
     and if this script never runs the CSS leaves every step visible. */
  var hero = document.querySelector('.hero');
  if (hero) {
    var heroImg = hero.querySelector('.hero__panel img');
    var arm = function () { hero.classList.add('is-ready'); };
    if (!heroImg || (heroImg.complete && heroImg.naturalWidth)) {
      arm();
    } else {
      (heroImg.decode ? heroImg.decode() : Promise.reject())
        .then(arm)
        .catch(function () {
          if (heroImg.complete) { arm(); return; }
          heroImg.addEventListener('load', arm, { once: true });
          heroImg.addEventListener('error', arm, { once: true });
        });
    }
  }

  /* Sticky header border */
  var hdr = document.querySelector('.hdr');
  if (hdr) {
    var onScroll = function () { hdr.classList.toggle('is-stuck', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* Mobile nav */
  var burger = document.querySelector('.burger');
  var mnav = document.querySelector('.mnav');
  if (burger && mnav) {
    burger.addEventListener('click', function () {
      var open = mnav.classList.toggle('is-open');
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mnav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        mnav.classList.remove('is-open');
        burger.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  /* Desktop services dropdown, keyboard + touch */
  document.querySelectorAll('.nav__drop').forEach(function (drop) {
    var btn = drop.querySelector('button');
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var open = drop.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', function (e) {
      if (!drop.contains(e.target)) {
        drop.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
    drop.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        drop.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
        btn.focus();
      }
    });
  });

  /* Project filters, on the projects hub only.
     The row ships hidden and is revealed here, so a visitor without
     JavaScript never sees a control that cannot do anything. Filtering only
     ever hides cards that are already in the HTML; nothing is injected. */
  var filters = document.getElementById('filters');
  var grid = document.getElementById('proj-grid');
  if (filters && grid) {
    var cards = Array.prototype.slice.call(grid.querySelectorAll('[data-tags]'));
    var none = document.getElementById('proj-none');
    var fbtns = Array.prototype.slice.call(filters.querySelectorAll('button[data-filter]'));
    filters.removeAttribute('hidden');
    filters.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-filter]');
      if (!btn) return;
      var want = btn.getAttribute('data-filter');
      var shown = 0;
      fbtns.forEach(function (b) {
        var on = b === btn;
        b.setAttribute('aria-pressed', String(on));
        b.classList.toggle('btn--primary', on);
        b.classList.toggle('btn--ghost', !on);
      });
      cards.forEach(function (card) {
        var tags = (card.getAttribute('data-tags') || '').trim().split(' ');
        var on = want === 'all' || tags.indexOf(want) > -1;
        card.hidden = !on;
        if (on) shown++;
      });
      if (none) none.hidden = shown > 0;
      if (window.__awRefreshCarousels) window.__awRefreshCarousels();
    });
  }

  /* ====================================================================
     Mobile carousels.

     ONE shared nav helper for every carousel on the site. Do not re-implement
     the greying or the stepping per carousel: the two things a hand-rolled
     version always gets wrong are both handled here.

     1. Greying comes from REAL CARD GEOMETRY, not scrollLeft against a
        computed max. With mandatory snap, scrollLeft never reliably equals
        scrollWidth - clientWidth, so "next.disabled = scrollLeft >= max"
        never fires.
     2. A chevron lands on a REAL snap point, read live from the DOM each
        click, clamped to [0, maxScroll]. A blind scrollBy(cardWidth + gap)
        drifts off the snap grid and mandatory snap then yanks it back.

     There is deliberately NO drag-to-scroll. On a phone the native scroller
     already does it, and a pointer-capture version swallows the click on a
     card, which silently stops the card linking anywhere. It also keeps
     vertical panning native: a finger swiping UP over a card scrolls the
     page, because nothing here calls preventDefault on a touch.
     ==================================================================== */
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function wireCarouselNav(track, prev, next) {
    var live = function () {
      return Array.prototype.filter.call(track.children, function (c) {
        return !c.hidden && c.offsetWidth > 0;
      });
    };

    var update = function () {
      var cards = live();
      if (!cards.length || getComputedStyle(track).overflowX !== 'auto') {
        prev.disabled = true; next.disabled = true; return;
      }
      var t = track.getBoundingClientRect();
      var first = cards[0].getBoundingClientRect();
      var last = cards[cards.length - 1].getBoundingClientRect();
      prev.disabled = first.left >= t.left - 1;
      next.disabled = last.right <= t.right + 1;
    };

    var go = function (dir) {
      var cards = live();
      if (!cards.length) return;
      var t = track.getBoundingClientRect();
      var mid = t.left + t.width / 2;
      var curr = 0, best = Infinity;
      cards.forEach(function (c, i) {
        var r = c.getBoundingClientRect();
        var d = Math.abs(r.left + r.width / 2 - mid);
        if (d < best) { best = d; curr = i; }
      });
      var i = Math.max(0, Math.min(cards.length - 1, curr + dir));
      var max = track.scrollWidth - track.clientWidth;
      var target;
      if (i === 0) target = 0;
      else if (i === cards.length - 1) target = max;
      else {
        var r = cards[i].getBoundingClientRect();
        target = track.scrollLeft + (r.left - t.left) - (track.clientWidth - r.width) / 2;
      }
      track.scrollTo({
        left: Math.max(0, Math.min(max, target)),
        behavior: reduceMotion.matches ? 'auto' : 'smooth'
      });
      setTimeout(update, 450);
    };

    prev.addEventListener('click', function () { go(-1); });
    next.addEventListener('click', function () { go(1); });
    track.addEventListener('scroll', update, { passive: true });
    return update;
  }

  var refreshers = [];
  Array.prototype.forEach.call(document.querySelectorAll('[data-carousel]'), function (track) {
    var nav = track.nextElementSibling;
    if (!nav || !nav.classList.contains('cnav')) return;
    var prev = nav.querySelector('[data-dir="prev"]');
    var next = nav.querySelector('[data-dir="next"]');
    if (!prev || !next) return;
    refreshers.push(wireCarouselNav(track, prev, next));
  });

  /* A scroll container needs a name and a keyboard affordance, but only while
     it is actually a scroll container. On desktop it is a grid, and a grid
     must not be a tab stop. */
  var narrow = window.matchMedia('(max-width: 760px)');
  var syncCarouselRoles = function () {
    Array.prototype.forEach.call(document.querySelectorAll('[data-carousel]'), function (track) {
      if (narrow.matches) {
        track.setAttribute('tabindex', '0');
        track.setAttribute('role', 'region');
        track.setAttribute('aria-label', 'Cards, scrollable sideways');
      } else {
        track.removeAttribute('tabindex');
        track.removeAttribute('role');
        track.removeAttribute('aria-label');
      }
    });
    refreshers.forEach(function (fn) { fn(); });
  };
  syncCarouselRoles();
  (narrow.addEventListener ? narrow.addEventListener.bind(narrow, 'change') : narrow.addListener.bind(narrow))(syncCarouselRoles);
  window.addEventListener('resize', function () { refreshers.forEach(function (fn) { fn(); }); });

  /* Filtering changes which cards exist, so the chevrons have to be recomputed
     and the track sent back to the start. */
  window.__awRefreshCarousels = function () {
    Array.prototype.forEach.call(document.querySelectorAll('[data-carousel]'), function (t) { t.scrollLeft = 0; });
    refreshers.forEach(function (fn) { fn(); });
  };

  /* Reveal on scroll.
     Waits for images inside the element to decode before revealing, so a
     reveal never fades in an empty box on a cold or throttled load. */
  var items = Array.prototype.slice.call(document.querySelectorAll('.rv'));
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in'); });
    return;
  }

  /* Only ever wait for images the viewer is about to SEE.
   *
   * ⚠⚠ This gate used to wait for every <img> inside the element, which is
   * correct for a grid and fatal for a horizontal carousel. In a carousel all
   * but the first card sit off to the right, their images are loading="lazy",
   * so they never load, so the promise never settles, so `is-in` is never
   * added and THE WHOLE TRACK STAYS AT opacity:0. On a real phone the cards
   * simply did not appear. Same family as the known `img.decode()` hang on a
   * lazy image that never entered the viewport.
   *
   * An image that is off-screen cannot be the empty box this gate exists to
   * prevent, so it is not worth waiting for.
   *
   * ⚠ A one-off geometry test at reveal time is NOT enough, and the first fix
   * for this only did that. An image can be on screen at the instant its
   * section is observed and gone a moment later, if the reader flicks past, and
   * then the wait hangs for ever exactly as before. So the wait is RACED
   * against the image leaving the viewport. Both sides are real events; there
   * is no timeout anywhere in here. */
  var settled = function (img) {
    if (img.complete) return Promise.resolve();
    return new Promise(function (res) {
      var io = null;
      var done = function () { if (io) io.disconnect(); res(); };
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
      if (!('IntersectionObserver' in window)) return;
      // Fires immediately with the current state: if the image is already out
      // of view we stop waiting at once, and if it scrolls out later we stop
      // waiting then. A quarter-viewport margin keeps the next card covered.
      io = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) done();
      }, { rootMargin: '25%' });
      io.observe(img);
    });
  };

  var reveal = function (el) {
    var imgs = Array.prototype.slice.call(el.querySelectorAll('img'));
    if (!imgs.length) { el.classList.add('is-in'); return; }
    Promise.all(imgs.map(settled)).then(function () { el.classList.add('is-in'); });
  };

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      io.unobserve(entry.target);
      reveal(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.04 });

  items.forEach(function (el) { io.observe(el); });

  /* Safety net. The observer is the primary path and handles everything in
   * normal use, but it was seen to miss an element about once in three fast
   * scroll-throughs, leaving that section at opacity:0 for good. A section
   * that never appears is the worst failure this file can have, and it has
   * already happened once on this build, so it does not rest on one mechanism.
   *
   * This sweeps anything still unrevealed that is genuinely on screen. It is
   * passive, it is driven by real scroll events rather than a timer, and it
   * removes itself the moment every section has revealed, so there is no
   * lasting cost. */
  var sweep = function () {
    var left = items.filter(function (el) { return !el.classList.contains('is-in'); });
    if (!left.length) {
      window.removeEventListener('scroll', sweep);
      window.removeEventListener('resize', sweep);
      return;
    }
    left.forEach(function (el) {
      var r = el.getBoundingClientRect();
      /* ⚠ The test is `top < innerHeight` ALONE, deliberately. An earlier
         version also required `bottom > 0`, which means "currently on screen",
         and that left the exact hole it was written to close: if the observer
         missed a section while the reader scrolled PAST it, the section is
         then above the viewport, fails `bottom > 0` for ever, and never
         reveals. Anything at or above the fold has been reached, so reveal it. */
      if (r.height && r.top < window.innerHeight) {
        io.unobserve(el);
        reveal(el);
      }
    });
  };
  window.addEventListener('scroll', sweep, { passive: true });
  window.addEventListener('resize', sweep);
  sweep();
})();
