// What every page in the current design shares: the nav, the footer, the <head>, the closing block, the
// platform board, the FAQ, the clients scroll block and the small drawing kit the product screens are made of.
// The look is in assets/css/next.css, the behaviour in assets/js/next.js.
//
// The drawing kit: a page shows the work as small product screens (a window, a table, a chain of steps, a
// lead notification), with examples from different high-value niches.

import { SITE, SOLUTIONS, AGENTS, PEOPLE, TEAM_BENEFITS, BOOKING_URL } from '../../data/solutions.js';
import { CLIENTS, CLIENT_STORY } from '../../data/clients.js';
import { esc, icon, ind, pad2, startUrl, headScriptBlock, spriteBlock, BLOG } from './shared.mjs';
import { publishedStories } from './content.mjs';

export const arrow = icon('arrow', 'ico');
export const dots = '<span class="dots"><i></i><i></i><i></i></span>';
export const sq = (name, tone = 'blue') => `<i class="sq sq--${tone}">${icon(name)}</i>`;
export const tag = (text, tone = '') => `<em class="tagx${tone ? ` tagx--${tone}` : ''}">${text}</em>`;

// Icons on top of the shared sprite
const S = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
export const EXTRA_SPRITE = [
  `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden">`,
  `<symbol id="i-copy" viewBox="0 0 24 24"><g ${S}><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15"/></g></symbol>`,
  `<symbol id="i-phone" viewBox="0 0 24 24"><path ${S} d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2Z"/></symbol>`,
  `<symbol id="i-form" viewBox="0 0 24 24"><g ${S}><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h8M8 17h4"/></g></symbol>`,
  `<symbol id="i-bolt" viewBox="0 0 24 24"><path ${S} d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z"/></symbol>`,
  `<symbol id="i-doc" viewBox="0 0 24 24"><g ${S}><path d="M7.5 3.5H14l4 4V19a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 19V5a1.5 1.5 0 0 1 1.5-1.5Z"/><path d="M14 3.5V8h4M9 12.5h6M9 16h4"/></g></symbol>`,
  `<symbol id="i-pen" viewBox="0 0 24 24"><g ${S}><path d="m4 20 1-4.5L16.5 4a2.1 2.1 0 0 1 3 3L8 18.5 4 20Z"/><path d="m14.5 6 3 3"/></g></symbol>`,
  `<symbol id="i-chart" viewBox="0 0 24 24"><path ${S} d="M5 20v-8M12 20V4M19 20v-5"/></symbol>`,
  `<symbol id="i-loop" viewBox="0 0 24 24"><g ${S}><path d="M20 12a8 8 0 0 1-14.3 4.9M4 12a8 8 0 0 1 14.3-4.9"/><path d="M18.5 3.5v4h-4M5.5 20.5v-4h4"/></g></symbol>`,
  `<symbol id="i-link" viewBox="0 0 24 24"><g ${S}><path d="M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></g></symbol>`,
  `<symbol id="i-layers" viewBox="0 0 24 24"><g ${S}><path d="M12 3.5 3.5 8l8.5 4.5L20.5 8 12 3.5Z"/><path d="m3.5 12 8.5 4.5 8.5-4.5M3.5 16l8.5 4.5 8.5-4.5"/></g></symbol>`,
  `<symbol id="i-lock" viewBox="0 0 24 24"><g ${S}><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></g></symbol>`,
  `<symbol id="i-eye" viewBox="0 0 24 24"><g ${S}><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.8"/></g></symbol>`,
  `<symbol id="i-send" viewBox="0 0 24 24"><path ${S} d="M20.5 3.5 10 14m10.5-10.5L14 20.5l-4-6.5-6.5-4 17-6.5Z"/></symbol>`,
  `<symbol id="i-shield" viewBox="0 0 24 24"><g ${S}><path d="M12 3.5 5 6v5.5c0 4.4 3 7.6 7 9 4-1.4 7-4.6 7-9V6l-7-2.5Z"/><path d="m9 12 2 2 4-4"/></g></symbol>`,
  `<symbol id="i-map" viewBox="0 0 24 24"><g ${S}><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.4"/></g></symbol>`,
  `<symbol id="i-scale" viewBox="0 0 24 24"><g ${S}><path d="M12 4v16M7 20h10M5 8h14"/><path d="m5 8-2.5 6a3 3 0 0 0 5 0L5 8ZM19 8l-2.5 6a3 3 0 0 0 5 0L19 8Z"/></g></symbol>`,
  `<symbol id="i-tag" viewBox="0 0 24 24"><g ${S}><path d="M3.5 12.5V5a1.5 1.5 0 0 1 1.5-1.5h7.5l8 8-9 9-8-8Z"/><circle cx="8" cy="8" r="1.4"/></g></symbol>`,
  `<symbol id="i-grid" viewBox="0 0 24 24"><g ${S}><rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/></g></symbol>`,
  `<symbol id="i-image" viewBox="0 0 24 24"><g ${S}><rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="m4 17 5-4.5 4 3.5 3-2.5 4 3.5"/></g></symbol>`,
  `<symbol id="i-swap" viewBox="0 0 24 24"><path ${S} d="M7 4 3.5 7.5 7 11M3.5 7.5H18M17 13l3.5 3.5L17 20m3.5-3.5H6"/></symbol>`,
  `<symbol id="i-help" viewBox="0 0 24 24"><g ${S}><circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.5a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.1-2.4 3.6M12 17h.01"/></g></symbol>`,
  `</svg>`
].join('\n');

/* ------------------------------------------------------------------ nav and footer */

const hasStories = () => publishedStories().length > 0;

/** `current`: null on the homepage, otherwise the id of the page's nav link (a solution id, "insights", "stories") or any other string. */
export function nav(current) {
  const home = current === null;
  const p = home ? '' : '/';
  const cur = (id) => (id && id === current ? ' aria-current="page"' : '');
  const links = [
    ...SOLUTIONS.map((s) => `<a href="${s.url}" data-solution="${s.id}"${cur(s.id)}>${esc(s.short)}</a>`),
    `<a href="${p}#platform">Platform</a>`,
    `<a href="${p}#how">How it works</a>`,
    `<a href="${BLOG.cases}"${cur('cases')}>Case studies</a>`,
    `<a href="${BLOG.insights}"${cur('insights')}>Insights</a>`,
    ...(hasStories() ? [`<a href="${BLOG.stories}"${cur('stories')}>Success stories</a>`] : [])
  ];
  return [
    `<header class="nav" data-nav>`,
    `  <div class="wrap nav__bar">`,
    `    <a class="logo" href="${home ? '#top' : '/'}" aria-label="${home ? 'SearchWin.ai, back to top' : 'SearchWin.ai home'}">searchwin<span>.ai</span></a>`,
    `    <nav class="nav__links" aria-label="Main">`,
    ...links.map((l) => `      ${l}`),
    `    </nav>`,
    `    <a class="nav__book" href="${BOOKING_URL}" target="_blank" rel="noopener" data-booking="nav">Book a call</a>`,
    `    <a class="btn btn--sm nav__cta" href="/ai-check/" data-ai-check="nav">Free AI check</a>`,
    `    <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu"><span></span><span></span></button>`,
    `  </div>`,
    `  <div class="nav__menu" id="mobile-menu" hidden>`,
    ...links.map((l) => `    ${l}`),
    `    <a class="btn" href="/ai-check/" data-ai-check="menu">Run a free AI check</a>`,
    `  </div>`,
    `</header>`
  ].join('\n');
}

export function footer(current) {
  const p = current === null ? '' : '/';
  const col = (title, items) => [
    `      <div>`,
    `        <p class="footer__label">${title}</p>`,
    `        <ul>`,
    ...items.map((i) => `          <li>${i}</li>`),
    `        </ul>`,
    `      </div>`
  ];
  return [
    `<footer class="footer">`,
    `  <div class="wrap">`,
    `    <div class="footer__top">`,
    `      <div class="footer__brand">`,
    `        <a class="logo" href="${current === null ? '#top' : '/'}" aria-label="${current === null ? 'SearchWin.ai, back to top' : 'SearchWin.ai home'}">searchwin<span>.ai</span></a>`,
    `        <p>Organic lead generation for the AI search era.</p>`,
    `        <a class="btn btn--sm" href="/ai-check/" data-ai-check="footer-brand">Free AI check</a>`,
    `      </div>`,
    ...col('Solutions', SOLUTIONS.map((s) => `<a href="${s.url}" data-solution="${s.id}">${esc(s.name)}</a>`)),
    ...col('Platform', [
      `<a href="${p}#platform">People + AI agents</a>`,
      `<a href="${p}#approach">Built for leads</a>`,
      `<a href="${p}#how">How it works</a>`,
      `<a href="${p}#who">Who it’s for</a>`,
      `<a href="${p}#faq">FAQ</a>`
    ]),
    ...col('Blog', [
      `<a href="${BLOG.insights}">Insights</a>`,
      `<a href="${BLOG.cases}">Case studies</a>`,
      `<a href="${BLOG.webStories}">Web stories</a>`,
      ...(hasStories() ? [`<a href="${BLOG.stories}">Success stories</a>`] : []),
      `<a href="${BLOG.hub}">All posts</a>`
    ]),
    ...col('Start', [
      `<a href="/ai-check/" data-ai-check="footer">Free AI check</a>`,
      `<a href="${BOOKING_URL}" target="_blank" rel="noopener" data-booking="footer">Book a call</a>`,
      `<a href="mailto:hi@searchwin.ai">hi@searchwin.ai</a>`
    ]),
    `    </div>`,
    `    <div class="footer__bottom">`,
    `      <p>© 2026 SearchWin.ai</p>`,
    `      <p><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a><a href="/llms.txt">llms.txt</a></p>`,
    `    </div>`,
    `  </div>`,
    `  <p class="footer__mark" aria-hidden="true">searchwin.ai</p>`,
    `</footer>`
  ].join('\n');
}

/* ------------------------------------------------------------------ the page */

const FONTS = ['outfit', 'geist', 'geist-mono'];

/**
 * A whole page: <head>, icon sprites, nav, <main>, footer and scripts.
 *   title, description, url (path), og (social title, without the site name), ogType
 *   robots     defaults to index, follow
 *   head       extra lines for <head>
 *   schema     the JSON-LD <script>, or nothing
 *   page       goes to <body data-page>, the analytics events carry it
 *   nav        null on the homepage, otherwise the id of the current nav link
 *   main       the HTML inside <main>
 *   after      HTML between </main> and the footer
 *   source     where the content comes from, for the comment at the top
 *   image      the social card picture: { src: '/assets/img/…', w, h }; defaults to /assets/img/og.png
 */
export function shell(o) {
  const url = `${SITE}${o.url}`;
  const og = `${o.og || o.title.replace(/ \| searchwin\.ai$/, '')} | searchwin.ai`;
  const image = o.image || { src: '/assets/img/og.png', w: 1200, h: 630 };
  return [
    `<!doctype html>`,
    `<html lang="en">`,
    `<head>`,
    `  <!-- Written by scripts/build-site.mjs from ${o.source}. Edit the source, then run npm run build:home. -->`,
    `  <meta charset="utf-8">`,
    `  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`,
    `  <title>${esc(o.title)}</title>`,
    `  <meta name="description" content="${esc(o.description)}">`,
    `  <link rel="canonical" href="${url}">`,
    `  <meta name="robots" content="${o.robots || 'index, follow, max-image-preview:large'}">`,
    `  <meta name="theme-color" content="#FBFBF8">`,
    ``,
    `  <meta property="og:type" content="${o.ogType || 'website'}">`,
    `  <meta property="og:site_name" content="SearchWin.ai">`,
    `  <meta property="og:title" content="${esc(og)}">`,
    `  <meta property="og:description" content="${esc(o.description)}">`,
    `  <meta property="og:url" content="${url}">`,
    `  <meta property="og:image" content="${SITE}${image.src}">`,
    `  <meta property="og:image:width" content="${image.w}">`,
    `  <meta property="og:image:height" content="${image.h}">`,
    `  <meta name="twitter:card" content="summary_large_image">`,
    `  <meta name="twitter:title" content="${esc(og)}">`,
    `  <meta name="twitter:description" content="${esc(o.description)}">`,
    `  <meta name="twitter:image" content="${SITE}${image.src}">`,
    ``,
    `  <link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">`,
    `  <link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">`,
    `  <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM-readable summary">`,
    ...(o.head ? o.head.split('\n').map((l) => `  ${l}`) : []),
    ``,
    ...FONTS.map((f) => `  <link rel="preload" href="/assets/fonts/${f}-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>`),
    `  <link rel="stylesheet" href="/assets/css/next.css">`,
    ``,
    ind(headScriptBlock(), 2),
    ...(o.schema ? [``, ind(o.schema, 2)] : []),
    `</head>`,
    ``,
    `<body data-page="${o.page}">`,
    spriteBlock(),
    EXTRA_SPRITE,
    ``,
    `<a class="skip-link" href="#main">Skip to content</a>`,
    ``,
    nav(o.nav),
    ``,
    `<main id="main">`,
    ``,
    o.main,
    ``,
    `</main>`,
    ...(o.after ? [``, o.after] : []),
    ``,
    footer(o.nav),
    ``,
    `<script src="/assets/js/ai-check-tracking.js" defer></script>`,
    `<script src="/assets/js/next.js" defer></script>`,
    `</body>`,
    `</html>`,
    ``
  ].join('\n');
}

/* ------------------------------------------------------------------ blocks used on several pages */

/** The free check as it runs: three questions asked live. */
export const checkScreen = () => [
  `<div class="win check" data-mock aria-hidden="true">`,
  `  <div class="win__bar">${dots}<p class="win__title">free AI check · roofing company · denver</p></div>`,
  `  <ul class="check__rows">`,
  `    <li style="--r:0">${sq('search', 'ink')}<p><b>“best roofing company in denver”</b><small>Asked on ChatGPT, live</small></p>${tag('Not mentioned', 'no')}</li>`,
  `    <li style="--r:1">${sq('search', 'ink')}<p><b>“roof replacement cost denver”</b><small>Asked on ChatGPT, live</small></p>${tag('Not mentioned', 'no')}</li>`,
  `    <li style="--r:2">${sq('search', 'ink')}<p><b>“your company vs Summit Peak Roofing”</b><small>Asked on ChatGPT, live</small></p>${tag('Named', 'sky')}</li>`,
  `  </ul>`,
  `  <p class="win__foot"><span>3 questions · 3 answers · about 2 minutes</span></p>`,
  `</div>`
].join('\n');

/** A quote as it arrives: the scope in writing, nothing charged until it is approved. */
export const quoteScreen = (s) => [
  `<div class="win check" data-mock aria-hidden="true">`,
  `  <div class="win__bar">${dots}<p class="win__title">your quote · ${esc(s.short.toLowerCase())}</p></div>`,
  `  <ul class="check__rows">`,
  ...s.offers[0].covers.slice(0, 3).map((c, n) => `    <li style="--r:${n}">${sq('check', 'lime')}<p><b>${esc(c)}</b><small>In the scope</small></p></li>`),
  `  </ul>`,
  `  <p class="win__foot"><span>Fixed price, in writing</span><span class="fbtn">Approve</span></p>`,
  `</div>`
].join('\n');

/** The closing block of every page, on the gradient: the free check first, then a quote or a call. */
export function finalCta({ title, text = 'Free, 2 minutes, no email needed.', location, quote, screen }) {
  return [
    `<section class="sec sec--last" id="start" aria-labelledby="cta-title">`,
    `  <div class="final" data-reveal>`,
    `    <div class="wash wash--side" aria-hidden="true"><i></i><i></i><i></i></div>`,
    `    <div class="wrap final__grid">`,
    `      <div class="final__text">`,
    `        <h2 class="h-xl" id="cta-title">${esc(title)}</h2>`,
    `        <p class="lead">${esc(text)}</p>`,
    `        <div class="final__actions">`,
    `          <a class="btn btn--lg btn--white" href="/ai-check/" data-ai-check="${location}">${icon('search', 'ico')}Run a free AI check</a>`,
    ...(quote
      ? [`          <a class="btn btn--lg btn--glass" href="${startUrl(quote)}" data-plan-cta="${quote}">Get a fixed quote</a>`,
        `        </div>`,
        `        <p class="final__more"><a href="${BOOKING_URL}" target="_blank" rel="noopener" data-booking="${location}">Prefer to talk? Book a 15-minute call${arrow}</a></p>`]
      : [`          <a class="btn btn--lg btn--glass" href="${BOOKING_URL}" target="_blank" rel="noopener" data-booking="${location}">Book a call</a>`,
        `        </div>`]),
    `      </div>`,
    ind(screen || checkScreen(), 6),
    `    </div>`,
    `  </div>`,
    `</section>`
  ].join('\n');
}

const AGENT_ICON = { context: 'layers', research: 'search', check: 'eye', content: 'pen', authority: 'link', conversion: 'bolt' };
const AGENT_STATE = { context: 'Done', research: 'Done', check: 'Done', content: 'Running', authority: 'Queued', conversion: 'Queued' };
const PEOPLE_ICON = { strategist: 'star', editor: 'pen', outreach: 'send', lead: 'user' };

/** People + AI agents: one run of a page on a board, with the three benefits under it. */
export function platformBlock({ id = 'platform', title = 'People + AI agents. One team.', lead = 'Agents do the volume. People make the calls. You approve every page.' }) {
  const agent = (a, k) => [
    `            <li class="node${AGENT_STATE[a.id] === 'Running' ? ' is-run' : AGENT_STATE[a.id] === 'Queued' ? ' is-wait' : ''}" style="--n:${k}">`,
    `              ${sq(AGENT_ICON[a.id], 'blue')}`,
    `              <p class="node__t"><b>${esc(a.name)}</b><small>${esc(a.text)}</small></p>`,
    `              <span class="node__st" aria-hidden="true">${tag(AGENT_STATE[a.id], AGENT_STATE[a.id] === 'Done' ? 'ok' : AGENT_STATE[a.id] === 'Running' ? 'run' : 'no')}</span>`,
    `            </li>`
  ];
  const person = (x, k) => [
    `            <li class="node" style="--n:${k}">`,
    `              ${sq(PEOPLE_ICON[x.id], 'lav')}`,
    `              <p class="node__t"><b>${esc(x.name)}</b><small>${esc(x.text)}</small></p>`,
    `            </li>`
  ];
  return [
    `<section class="sec sec--block" id="${id}" aria-labelledby="${id}-title">`,
    `  <div class="block block--deep">`,
    `    <div class="wash wash--deep" aria-hidden="true"><i></i><i></i><i></i></div>`,
    `    <div class="wrap">`,
    `      <header class="head head--center" data-reveal>`,
    `        <h2 class="h-lg" id="${id}-title">${esc(title)}</h2>`,
    `        <p class="lead">${esc(lead)}</p>`,
    `      </header>`,
    `      <div class="win board" data-reveal data-board>`,
    `        <div class="win__bar">${dots}<p class="win__title">run · page for “best solar installer in phoenix”</p>${tag('Live', 'live')}</div>`,
    `        <div class="board__grid">`,
    `          <div class="board__col board__col--agents">`,
    `            <p class="board__head"><b>AI agents</b><span class="lbl">do the volume</span></p>`,
    `            <ul>`,
    ...AGENTS.flatMap(agent),
    `            </ul>`,
    `          </div>`,
    `          <p class="board__link" aria-hidden="true"><i></i><span>hand off</span><i></i></p>`,
    `          <div class="board__col board__col--people">`,
    `            <p class="board__head"><b>People</b><span class="lbl">make the calls</span></p>`,
    `            <ul>`,
    ...PEOPLE.flatMap(person),
    `            </ul>`,
    `            <p class="board__you">${icon('check')}You approve every page before it goes live</p>`,
    `          </div>`,
    `        </div>`,
    `      </div>`,
    `      <ul class="trio" data-reveal>`,
    ...TEAM_BENEFITS.map((b, k) => `        <li>${sq(['bolt', 'pen', 'chart'][k], ['blue', 'lav', 'lime'][k])}<h3 class="h-sm">${esc(b.title)}</h3><p>${esc(b.text)}</p></li>`),
    `      </ul>`,
    `    </div>`,
    `  </div>`,
    `</section>`
  ].join('\n');
}

/** Questions and answers: a heading on the left, one answer open at a time on the right. */
export function faqBlock({ list, lead = true }) {
  return [
    `<section class="sec" id="faq" aria-labelledby="faq-title">`,
    `  <div class="wrap faq">`,
    `    <header class="head" data-reveal>`,
    `      <h2 class="h-lg" id="faq-title">Frequently asked questions</h2>`,
    ...(lead ? [`      <p class="lead">Something else? <a class="link" href="mailto:hi@searchwin.ai">hi@searchwin.ai</a></p>`] : []),
    `    </header>`,
    `    <div class="qa" data-acc-group data-reveal>`,
    ...list.flatMap((f, k) => [
      `      <details data-faq="${k + 1}"${k === 0 ? ' open' : ''}>`,
      `        <summary>${esc(f.q)}${icon('plus')}</summary>`,
      `        <p>${esc(f.a)}</p>`,
      `      </details>`
    ]),
    `    </div>`,
    `  </div>`,
    `</section>`
  ].join('\n');
}

/** A breadcrumb trail; the last item is the page itself and is not linked. */
export const crumbs = (items) => [
  `<nav class="crumbs" aria-label="Breadcrumb">`,
  `  <ol>${items.map((it) => `<li><a href="${it.href}">${esc(it.label)}</a></li>`).join('')}</ol>`,
  `</nav>`
].join('\n');

/* ------------------------------------------------------------------ clients */

// Every logo gets the same visual weight: the same area, within a height and a width limit
function logoSize(ratio, area, maxW) {
  let h = Math.sqrt(area / ratio);
  h = Math.min(Math.max(h, 12), 46);
  let w = h * ratio;
  if (w > maxW) { w = maxW; h = w / ratio; }
  return { w: Math.round(w), h: Math.round(h) };
}
const logoImg = (c, area, maxW, alt = true) => {
  const { w, h } = logoSize(c.ratio, area, maxW);
  return `<img src="/assets/img/clients/${c.file}" alt="${alt ? esc(c.name) : ''}" width="${w}" height="${h}" style="--w:${w}px;--h:${h}px" loading="lazy" decoding="async">`;
};

/**
 * Clients, after floqer.com: on a deep teal band the statements and numbers change as the page scrolls while
 * a column of client logos turns like a wheel; then the band fades out and the logos land in a wall around
 * the number of businesses. assets/js/next.js runs the scene on wide screens; everywhere else, and without
 * the script, the band and the wall simply sit one under the other.
 */
export function clientsBlock() {
  const half = Math.ceil(CLIENTS.length / 2);
  const wall = (list, cls) => [
    `      <ul class="wall ${cls}">`,
    ...list.map((c) => `        <li data-logo="${c.id}">${logoImg(c, 3000, 150)}</li>`),
    `      </ul>`
  ];
  return [
    `<section class="clients" id="clients" aria-labelledby="clients-title" data-clients>`,
    `  <div class="clients__stage">`,
    `    <div class="clients__band">`,
    `      <div class="clients__bg" aria-hidden="true"><div class="wash wash--deep"><i></i><i></i><i></i></div></div>`,
    `      <div class="wrap clients__inner">`,
    `        <div class="says">`,
    ...CLIENT_STORY.flatMap((x, k) => [
      `          <div class="say${k === 0 ? ' is-on' : ''}" data-say="${k}">`,
      `            <div class="say__text">`,
      `              <h3 class="say__title">${esc(x.title)}</h3>`,
      `              <p>${esc(x.text)}</p>`,
      `              <a class="say__link" href="${x.link.href}"${x.link.solution ? ` data-solution="${x.link.solution}"` : ''}>${esc(x.link.text)}${arrow}</a>`,
      `            </div>`,
      `            <p class="say__num"><b>${esc(x.stat)}</b><span>${esc(x.label)}</span></p>`,
      `          </div>`
    ]),
    `        </div>`,
    `        <ul class="wheel" aria-hidden="true">`,
    ...CLIENTS.map((c) => `          <li data-logo="${c.id}">${logoImg(c, 7000, 230, false)}</li>`),
    `        </ul>`,
    `      </div>`,
    `    </div>`,
    `    <div class="wrap clients__wall">`,
    ...wall(CLIENTS.slice(0, half), 'wall--l'),
    `      <div class="wall__mid">`,
    `        <h2 class="wall__head" id="clients-title"><b>150+</b><span>businesses get found and get leads with searchwin.ai</span></h2>`,
    `        <a class="more" href="/ai-check/" data-ai-check="clients">Run a free AI check${arrow}</a>`,
    `      </div>`,
    ...wall(CLIENTS.slice(half), 'wall--r'),
    `    </div>`,
    `  </div>`,
    `</section>`
  ].join('\n');
}
