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

  /* ---------- Clients: the scroll scene ----------
     On a wide screen the block is pinned while the page scrolls past it: the statements change, the column of
     logos turns, then the deep teal band fades out and the logos land in a wall around the number. The last
     logo of the column flies to its own place in the wall. Everywhere else the block is a plain layout. */
  (function () {
    var sec = $('[data-clients]');
    if (!sec || !hasIO || reduceMotion || !window.matchMedia) return;
    var wide = matchMedia('(min-width: 1000px) and (min-height: 620px)');
    var stage = $('.clients__stage', sec), bg = $('.clients__bg', sec), says = $('.says', sec);
    var sayEls = $$('[data-say]', sec), items = $$('.wheel li', sec), wall = $('.clients__wall', sec);
    var wallItems = $$('.wall li', sec), mid = $('.wall__mid', sec);
    var flyer = items[items.length - 1];
    var target = flyer ? $('.wall li[data-logo="' + flyer.getAttribute('data-logo') + '"]', sec) : null;
    if (!stage || !items.length || !flyer || !target) return;
    var DARK_END = 0.6, FADE = 0.22;
    var on = false, ticking = false, visible = false, step = -1;
    var m = { row: 92, dx: 0, dy: 0, scale: 1, delays: [] };
    var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
    var ease = function (t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };

    function measure() {
      m.row = parseFloat(getComputedStyle($('.wheel', sec)).getPropertyValue('--row')) || 92;
      // where the flyer sits when the column has turned all the way, and where its place in the wall is
      items.forEach(function (li, i) { li.style.transform = 'translateY(' + (i - (items.length - 1)) * m.row + 'px)'; });
      flyer.style.transform = 'none';
      wallItems.forEach(function (li) { li.style.transform = 'none'; });
      var a = $('img', flyer).getBoundingClientRect(), b = $('img', target).getBoundingClientRect();
      m.dx = (b.left + b.width / 2) - (a.left + a.width / 2);
      m.dy = (b.top + b.height / 2) - (a.top + a.height / 2);
      m.scale = a.height ? b.height / a.height : 1;
      // the wall fills in from the middle outwards
      var wr = wall.getBoundingClientRect(), cx = wr.left + wr.width / 2, cy = wr.top + wr.height / 2, far = 1;
      var d = wallItems.map(function (li) { var r = li.getBoundingClientRect(); var v = Math.hypot(r.left + r.width / 2 - cx, r.top + r.height / 2 - cy); far = Math.max(far, v); return v; });
      m.delays = d.map(function (v) { return v / far; });
    }

    function frame() {
      ticking = false;
      if (!on) return;
      var total = sec.offsetHeight - stage.offsetHeight;
      // how far the pinned stage has travelled down its section, 0 to 1
      var p = clamp((stage.getBoundingClientRect().top - sec.getBoundingClientRect().top) / Math.max(total, 1), 0, 1);
      var dark = clamp(p / DARK_END, 0, 1);
      var t = clamp((p - DARK_END) / FADE, 0, 1), e = ease(t);
      // statements: one at a time while the band is dark
      var s = dark < 0.5 ? 0 : 1;
      if (s !== step) { step = s; sayEls.forEach(function (el, i) { el.classList.toggle('is-on', i === s); }); }
      says.style.opacity = String(1 - clamp(t * 2.4, 0, 1));
      bg.style.opacity = String(1 - e);
      // the column of logos turns with the scroll; the one in the middle is bright
      var pos = ease(dark) * (items.length - 1);
      items.forEach(function (li, i) {
        if (li === flyer) return;
        var d = Math.abs(i - pos);
        li.style.transform = 'translateY(' + ((i - pos) * m.row) + 'px) scale(' + (1 - Math.min(d, 2) * 0.05) + ')';
        li.style.opacity = String(Math.max(0, 1 - d * 0.6) * (1 - clamp(t * 2.4, 0, 1)) + (d < 3 ? 0.06 : 0) * (1 - t));
      });
      var fd = Math.abs(items.length - 1 - pos);
      var base = 'translateY(' + ((items.length - 1 - pos) * m.row) + 'px)';
      flyer.style.transform = t > 0
        ? 'translate(' + m.dx * e + 'px,' + m.dy * e + 'px) scale(' + (1 + (m.scale - 1) * e) + ')'
        : base + ' scale(' + (1 - Math.min(fd, 2) * 0.05) + ')';
      flyer.style.opacity = String(t > 0 ? 1 : Math.max(0.06, 1 - fd * 0.6));
      // white on the dark band, dark in the wall
      $('img', flyer).style.filter = 'brightness(0) invert(' + (1 - e) + ')';
      $('img', flyer).style.opacity = String(1 - 0.2 * e);
      // the wall arrives from the middle outwards
      wallItems.forEach(function (li, i) {
        if (li === target) return;
        var o = clamp((t - m.delays[i] * 0.5) / 0.45, 0, 1);
        li.style.opacity = String(o);
        li.style.transform = 'translateY(' + (1 - o) * 14 + 'px) scale(' + (0.94 + 0.06 * o) + ')';
      });
      mid.style.opacity = String(clamp((t - 0.25) / 0.5, 0, 1));
      mid.style.transform = 'translateY(' + (1 - clamp((t - 0.25) / 0.5, 0, 1)) * 16 + 'px)';
      wall.classList.toggle('is-on', t > 0.7);
    }
    function request() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
    function clear() {
      [].concat(items, wallItems, [mid, says, bg, $('img', flyer)]).forEach(function (el) { el.style.transform = ''; el.style.opacity = ''; el.style.filter = ''; });
      sayEls.forEach(function (el, i) { el.classList.toggle('is-on', i === 0); });
      step = -1;
    }
    function set() {
      var want = wide.matches;
      if (want === on) { if (on) { measure(); request(); } return; }
      on = want;
      sec.classList.toggle('is-scene', on);
      clear();
      if (on) { measure(); request(); }
    }
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible) request(); }).observe(sec);
    window.addEventListener('scroll', function () { if (visible) request(); }, { passive: true });
    window.addEventListener('resize', set);
    // logos load lazily; measure again once they are in
    $$('img', sec).forEach(function (img) { if (!img.complete) img.addEventListener('load', function () { if (on) { measure(); request(); } }, { once: true }); });
    set();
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
