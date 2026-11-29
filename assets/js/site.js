/* The homepage, the solution pages (/sprint/, /monthly/, /pages/) and the blog: the menu, blocks that
   fade in on scroll, accordions, the currency switch next to the starting prices, the hero's before/after
   answer, the quote bar on phones and the analytics events. Every page reads fine without this script:
   prices are plain HTML in all three currencies and accordions are native <details>. */
(function () {
  'use strict';

  var doc = document.documentElement;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CURRENCIES = { usd: 1, eur: 1, gbp: 1 };
  var page = document.body.getAttribute('data-page') || 'home';

  function ss(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* private mode: the URL still carries it */ } }

  /* Events go to GTM / GA4 through the tracking script, after consent where it is needed. */
  function track(name, params) {
    try {
      if (window.acTrack && window.acTrack.event) window.acTrack.event(name, params || {});
    } catch (e) { /* analytics never breaks the page */ }
  }

  /* ---------- Menu ---------- */
  var nav = $('[data-nav]');
  var toggle = $('.nav__toggle');
  var menu = $('#mobile-menu');
  function setMenu(open) {
    if (!menu || !nav) return;
    menu.hidden = !open;
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  if (toggle && menu) {
    toggle.addEventListener('click', function () { setMenu(menu.hidden); });
    menu.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); toggle.focus(); } });
    window.addEventListener('resize', function () { if (window.innerWidth > 1100 && !menu.hidden) setMenu(false); });
  }
  if (nav) {
    var ticking = false;
    var onScroll = function () { ticking = false; nav.classList.toggle('is-scrolled', window.pageYOffset > 8); };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();
  }

  /* ---------- Blocks fade in as they come into view ---------- */
  var reveals = $$('[data-reveal]');
  if (doc.classList.contains('anim') && 'IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    reveals.forEach(function (el, i) {
      // Neighbours in a row arrive one after another
      var row = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.style.transitionDelay = Math.min(row, 5) * 70 + 'ms';
      io.observe(el);
    });
  } else {
    doc.classList.remove('anim');
  }
  // Tells the <head> failsafe that the script arrived
  window.__swReady = true;

  /* ---------- Accordions: one open at a time; the steps also light up their row in the picture ---------- */
  $$('[data-acc-group]').forEach(function (group) {
    var items = $$('details', group);
    var rows = $$('[data-step-row]', group.closest('[data-steps]') || document.createElement('div'));
    function sync() {
      var open = -1;
      items.forEach(function (d, i) { if (d.open && open === -1) open = i; });
      rows.forEach(function (r, i) { r.classList.toggle('is-on', i === open); });
    }
    items.forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (d.open) items.forEach(function (other) { if (other !== d) other.open = false; });
        sync();
      });
    });
    sync();
  });

  /* ---------- Currency (solution pages and the blog's price cards) ---------- */
  function cur() { var c = doc.getAttribute('data-cur'); return CURRENCIES[c] ? c : 'usd'; }
  var curButtons = $$('[data-cur-btn]');
  function syncButtons() {
    curButtons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-cur-btn') === cur())); });
  }
  /* Quote buttons carry the plan and the currency to the order form */
  function syncCtas() {
    $$('[data-plan-cta]').forEach(function (a) {
      a.setAttribute('href', '/start/?plan=' + a.getAttribute('data-plan-cta') + '&cur=' + cur());
    });
  }
  /* The choice lives in the address too (?cur=gbp), so a link opens with the same prices. */
  function syncUrl() {
    try {
      var u = new URL(location.href);
      u.searchParams.set('cur', cur());
      history.replaceState(history.state, '', u.pathname + u.search + u.hash);
    } catch (e) { /* old browsers: the session still remembers it */ }
  }
  function setCur(c) {
    if (!CURRENCIES[c] || c === cur()) return;
    doc.setAttribute('data-cur', c);
    ss('sw_cur', c);
    syncButtons();
    syncCtas();
    syncUrl();
    track('currency_switch', { currency: c, page: page });
  }
  curButtons.forEach(function (b) {
    b.addEventListener('click', function () { setCur(b.getAttribute('data-cur-btn')); });
  });
  $$('.curswitch').forEach(function (group) {
    group.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      var btns = $$('button', group);
      var i = btns.indexOf(document.activeElement);
      if (i === -1) return;
      var next = btns[(i + (e.key === 'ArrowRight' ? 1 : btns.length - 1)) % btns.length];
      next.focus();
      next.click();
      e.preventDefault();
    });
  });

  /* ---------- Analytics on links and toggles ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target : null;
    if (!t) return;
    var cta = t.closest('[data-plan-cta]');
    if (cta) track('plan_cta_click', { plan_id: cta.getAttribute('data-plan-cta'), currency: cur(), page: page });
    var sol = t.closest('[data-solution]');
    if (sol) track('solution_click', { solution: sol.getAttribute('data-solution'), page: page });
    var check = t.closest('[data-ai-check]');
    if (check) track('ai_check_start', { location: check.getAttribute('data-ai-check'), page: page });
    var book = t.closest('[data-booking]');
    if (book) track('booking_click', { location: book.getAttribute('data-booking'), page: page });
  });
  $$('details[data-faq]').forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) track('faq_open', { question: (d.querySelector('summary') || d).textContent.trim().slice(0, 100), index: Number(d.getAttribute('data-faq')), page: page });
    });
  });

  /* ---------- Homepage hero: the same AI answer on day 0 and day 45 ---------- */
  (function () {
    var fig = $('[data-answer]');
    if (!fig) return;
    var btns = $$('[data-answer-day]', fig);
    var timer = null, visible = true, touched = false;
    function show(day) {
      fig.setAttribute('data-day', day);
      btns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-answer-day') === day)); });
    }
    function flip() { show(fig.getAttribute('data-day') === '0' ? '45' : '0'); }
    function sync() {
      var play = !reduceMotion && !touched && visible && !document.hidden;
      if (play && !timer) timer = setInterval(flip, 3600);
      if (!play && timer) { clearInterval(timer); timer = null; }
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function () { touched = true; sync(); show(b.getAttribute('data-answer-day')); });
    });
    show(fig.getAttribute('data-day') || '0');
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; sync(); }, { threshold: 0.3 }).observe(fig);
    }
    document.addEventListener('visibilitychange', sync);
    // First move after a short pause, so the visitor sees the "before" first
    setTimeout(function () { if (!touched && !reduceMotion) flip(); sync(); }, 1600);
  })();

  /* ---------- A story on a phone: a bar with the next step, once the reader is past the top of the page ---------- */
  (function () {
    var bar = $('[data-stickybar]');
    if (!bar || !('IntersectionObserver' in window)) return;
    var top = document.getElementById('top');
    var end = document.getElementById('start');
    var pastTop = false, atEnd = false;
    function sync() {
      var on = pastTop && !atEnd;
      bar.hidden = !on;
      bar.classList.toggle('is-on', on);
    }
    if (top) new IntersectionObserver(function (en) { pastTop = !en[0].isIntersecting; sync(); }).observe(top);
    // The closing section has its own button, so the bar steps aside there
    if (end) new IntersectionObserver(function (en) { atEnd = en[0].isIntersecting; sync(); }, { rootMargin: '0px 0px -80px 0px' }).observe(end);
  })();

  /* ---------- Start ---------- */
  syncButtons();
  syncCtas();
})();
