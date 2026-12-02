/* Every page in the current design: the menu, blocks that come in on scroll, the homepage "approach" block,
   the day 0 / day 45 answer, the FAQ, the copy button, the currency next to prices, the story bar on phones
   and the analytics events.
   The page reads fine without this script: every block is visible and the FAQ is native <details>. */
(function () {
  'use strict';

  var doc = document.documentElement;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;
  var page = document.body.getAttribute('data-page') || 'home';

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
    window.addEventListener('resize', function () { if (window.innerWidth > 900 && !menu.hidden) setMenu(false); });
  }
  if (nav) {
    var ticking = false;
    var onScroll = function () { ticking = false; nav.classList.toggle('is-scrolled', window.pageYOffset > 8); };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();
  }

  /* ---------- Blocks come in as they are reached ---------- */
  if (doc.classList.contains('anim') && hasIO && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    $$('[data-reveal], [data-rail]').forEach(function (el) {
      // Neighbours in a row arrive one after another
      var row = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      if (el.hasAttribute('data-reveal')) {
        el.style.transitionDelay = Math.min(row, 4) * 80 + 'ms';
        // Once it has arrived, hover and other transitions on the block answer at once
        el.addEventListener('transitionend', function done(e) {
          if (e.target !== el || !el.classList.contains('is-in')) return;
          el.style.transitionDelay = '';
          el.removeEventListener('transitionend', done);
        });
      }
      io.observe(el);
    });
  } else {
    doc.classList.remove('anim');
  }
  // Tells the <head> failsafe that the script arrived
  window.__swReady = true;

  /* ---------- Moving pictures rest while they are off screen ---------- */
  if (hasIO) {
    var rest = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { en.target.classList.toggle('is-paused', !en.isIntersecting); });
    });
    $$('.hero__title, .wash, .strip__run, .stage, .board, .loop').forEach(function (el) { rest.observe(el); });
  }

  /* ---------- The approach: four points, one open, with its screen on the stage ---------- */
  $$('[data-tabs]').forEach(function (group) {
    var tabs = $$('[data-tab]', group);
    var shots = $$('[data-shot]', group);
    var stage = $('[data-stage]', group);
    var TIME = 7000;
    var timer = null, current = 0, auto = !reduceMotion, visible = false;
    function show(n, timed) {
      current = n;
      tabs.forEach(function (t, i) {
        t.classList.toggle('is-on', i === n);
        t.classList.toggle('is-timed', i === n && !!timed);
        $('.tab__head', t).setAttribute('aria-expanded', String(i === n));
      });
      shots.forEach(function (s, i) { s.classList.toggle('is-on', i === n); });
      if (stage && shots[n]) stage.setAttribute('data-tone', shots[n].getAttribute('data-tone'));
    }
    function stop() { if (timer) { clearTimeout(timer); timer = null; } }
    function run() {
      stop();
      if (!auto || !visible || document.hidden) { show(current, false); return; }
      show(current, true);
      timer = setTimeout(function () { current = (current + 1) % tabs.length; run(); }, TIME);
    }
    group.style.setProperty('--tab-time', TIME + 'ms');
    tabs.forEach(function (t, i) {
      $('.tab__head', t).addEventListener('click', function () {
        auto = false; stop(); show(i, false);
        track('approach_open', { item: i + 1, page: page });
      });
    });
    show(0, false);
    if (hasIO && auto) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; run(); }, { threshold: 0.35 }).observe(group);
      document.addEventListener('visibilitychange', run);
    }
  });

  /* ---------- FAQ: one answer open at a time ---------- */
  $$('[data-acc-group]').forEach(function (group) {
    var items = $$('details', group);
    items.forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (!d.open) return;
        items.forEach(function (other) { if (other !== d) other.open = false; });
        track('faq_open', { question: (d.querySelector('summary') || d).textContent.trim().slice(0, 100), index: Number(d.getAttribute('data-faq')), page: page });
      });
    });
  });

  /* ---------- The same AI answer on day 0 and day 45 ---------- */
  (function () {
    var fig = $('[data-answer]');
    if (!fig) return;
    var btns = $$('[data-answer-day]', fig);
    var timer = null, visible = !hasIO, touched = false;
    function show(day) {
      fig.setAttribute('data-day', day);
      btns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-answer-day') === day)); });
    }
    function flip() { show(fig.getAttribute('data-day') === '0' ? '45' : '0'); }
    function sync() {
      var play = !reduceMotion && !touched && visible && !document.hidden;
      if (play && !timer) timer = setInterval(flip, 4200);
      if (!play && timer) { clearInterval(timer); timer = null; }
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function () { touched = true; sync(); show(b.getAttribute('data-answer-day')); });
    });
    show(fig.getAttribute('data-day') || '0');
    if (hasIO) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; sync(); }, { threshold: 0.4 }).observe(fig);
    document.addEventListener('visibilitychange', sync);
    sync();
  })();

  /* ---------- Copy the llms.txt address ---------- */
  $$('[data-copy]').forEach(function (btn) {
    var label = $('[data-copy-label]', btn);
    var text = label ? label.textContent : '';
    var back = null;
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-copy');
      var done = function (ok) {
        if (!label) return;
        label.textContent = ok ? 'Copied' : value;
        clearTimeout(back);
        back = setTimeout(function () { label.textContent = text; }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(value).then(function () { done(true); }, function () { done(false); });
      else done(false);
      track('llms_copy', { page: page });
    });
  });

  /* ---------- Currency, next to the starting prices (solution pages and the blog) ----------
     Every currency is in the HTML; <html data-cur> picks the one shown. The <head> script has already
     settled it from the link, this visit or the time zone. */
  var CURRENCIES = { usd: 1, eur: 1, gbp: 1 };
  function cur() { var c = doc.getAttribute('data-cur'); return CURRENCIES[c] ? c : 'usd'; }
  var curButtons = $$('[data-cur-btn]');
  function syncCur() {
    curButtons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-cur-btn') === cur())); });
    // Quote buttons carry the plan and the currency to the order form
    $$('[data-plan-cta]').forEach(function (a) { a.setAttribute('href', '/start/?plan=' + a.getAttribute('data-plan-cta') + '&cur=' + cur()); });
  }
  function setCur(c) {
    if (!CURRENCIES[c] || c === cur()) return;
    doc.setAttribute('data-cur', c);
    try { sessionStorage.setItem('sw_cur', c); } catch (e) { /* private mode: the address still carries it */ }
    syncCur();
    // The choice lives in the address too (?cur=gbp), so a shared link opens with the same prices
    try { var u = new URL(location.href); u.searchParams.set('cur', c); history.replaceState(history.state, '', u.pathname + u.search + u.hash); } catch (e) { /* old browsers */ }
    track('currency_switch', { currency: c, page: page });
  }
  curButtons.forEach(function (b) { b.addEventListener('click', function () { setCur(b.getAttribute('data-cur-btn')); }); });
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
  syncCur();

  /* ---------- A story on a phone: a bar with the next step, once the reader is past the top ---------- */
  (function () {
    var bar = $('[data-stickybar]');
    if (!bar || !hasIO) return;
    var top = document.getElementById('top');
    var end = document.getElementById('start');
    var pastTop = false, atEnd = false;
    function sync() { var on = pastTop && !atEnd; bar.hidden = !on; bar.classList.toggle('is-on', on); }
    if (top) new IntersectionObserver(function (en) { pastTop = !en[0].isIntersecting; sync(); }).observe(top);
    // The closing section has its own buttons, so the bar steps aside there
    if (end) new IntersectionObserver(function (en) { atEnd = en[0].isIntersecting; sync(); }, { rootMargin: '0px 0px -80px 0px' }).observe(end);
  })();

  /* ---------- Analytics on links ---------- */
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
})();
