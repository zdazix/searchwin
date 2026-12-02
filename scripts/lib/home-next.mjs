// The new homepage, as a design preview at /preview/ (not linked, not indexed, not in the sitemap).
// One design system: assets/css/next.css and assets/js/next.js. The page is written whole from the
// same data as the live site (data/solutions.js, data/faq.js, the latest Insight), so the two never disagree.
//
// How it is drawn: large gradient panels, big type and rounded cards hold the page together; inside them
// every block shows the work itself as a small product screen (a window, a table, a chain of steps, a lead
// notification). Every such screen is marked data-mock and says "Illustrative example".

import { SOLUTIONS, AGENTS, PEOPLE, TEAM_BENEFITS, AUDIENCES, BOOKING_URL } from '../../data/solutions.js';
import { FAQ } from '../../data/faq.js';
import { esc, icon, ind, pad2, headScriptBlock, spriteBlock } from './shared.mjs';
import { publishedInsights } from './content.mjs';

export const PREVIEW_FILE = 'preview/index.html';

const TITLE = 'Organic Lead Generation for the AI Search Era | searchwin.ai';
const DESCRIPTION = 'A human + AI agents platform that gets your business found on high-intent questions in ChatGPT, Gemini and Google, and turns those visits into calls, forms and bookings.';

const sol = (id) => SOLUTIONS.find((s) => s.id === id);
const NOTE = '<span class="note">Illustrative example</span>';
const arrow = icon('arrow', 'ico');
const dots = '<span class="dots"><i></i><i></i><i></i></span>';
const sq = (name, tone = 'blue') => `<i class="sq sq--${tone}">${icon(name)}</i>`;
const tag = (text, tone = '') => `<em class="tagx${tone ? ` tagx--${tone}` : ''}">${text}</em>`;
const eyebrow = (n, text) => `<p class="eyebrow"><b>${pad2(n)}</b>${text}</p>`;

// The question every example on the page is built around
const Q = 'best dentist in austin for implants';
const ENGINES = [['openai', 'ChatGPT'], ['gemini', 'Gemini'], ['google', 'Google AI Overviews'], ['perplexity', 'Perplexity'], ['claude', 'Claude'], ['copilot', 'Copilot'], ['grok', 'Grok'], ['metaai', 'Meta AI']];

// Icons this page needs on top of the shared sprite
const S = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
const EXTRA_SPRITE = [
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
  `</svg>`
].join('\n');

/* ------------------------------------------------------------------ nav and footer */

function nav() {
  const links = [
    ...SOLUTIONS.map((s) => `<a href="${s.url}" data-solution="${s.id}">${esc(s.short)}</a>`),
    `<a href="#platform">Platform</a>`,
    `<a href="#how">How it works</a>`,
    `<a href="/blog/insights/">Insights</a>`
  ];
  return [
    `<header class="nav" data-nav>`,
    `  <div class="wrap nav__bar">`,
    `    <a class="logo" href="#top" aria-label="SearchWin.ai, back to top">searchwin<span>.ai</span></a>`,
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

function footer() {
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
    `        <a class="logo" href="#top" aria-label="SearchWin.ai, back to top">searchwin<span>.ai</span></a>`,
    `        <p>Organic lead generation for the AI search era.</p>`,
    `        <a class="btn btn--sm" href="/ai-check/" data-ai-check="footer-brand">Free AI check</a>`,
    `      </div>`,
    ...col('Solutions', SOLUTIONS.map((s) => `<a href="${s.url}" data-solution="${s.id}">${esc(s.name)}</a>`)),
    ...col('Platform', [
      `<a href="#platform">People + AI agents</a>`,
      `<a href="#approach">Built for leads</a>`,
      `<a href="#how">How it works</a>`,
      `<a href="#who">Who it’s for</a>`,
      `<a href="#faq">FAQ</a>`
    ]),
    ...col('Blog', [`<a href="/blog/insights/">Insights</a>`, `<a href="/blog/">All posts</a>`]),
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

/* ------------------------------------------------------------------ 1 · hero */

// The headline reads as plain text for a screen reader; the three small pictures between its words are decoration.
function hero() {
  const latest = publishedInsights()[0];
  let i = 0;
  const w = (word) => `<span class="w" style="--i:${i++}">${word}</span>`;
  const slot = (name, inner) => `<span class="slot slot--${name}" style="--i:${i++}" aria-hidden="true">${inner}</span>`;

  const answer = [
    `<span class="mini-eng"><span class="cyc cyc--glyph">${['openai', 'gemini', 'perplexity'].map((g) => icon(g)).join('')}</span></span>`,
    `<span class="mini-list"><i></i><i></i><i class="you">${icon('check')}</i></span>`
  ].join('');
  const pageClick = [
    `<span class="mini-page"><i></i><i></i><i></i><b></b></span>`,
    icon('cursor', 'mini-cursor')
  ].join('');
  const lead = [
    `<span class="mini-lead__top"><span class="cyc cyc--word"><span>Booking</span><span>Call</span><span>Form</span></span><em>+1</em></span>`,
    `<span class="mini-lead__via"><span class="cyc cyc--glyph">${['openai', 'gemini', 'google'].map((g) => icon(g)).join('')}</span><span class="cyc cyc--word"><span>ChatGPT</span><span>Gemini</span><span>Google</span></span></span>`
  ].join('');

  const title = [
    w('Get'), w('found'), slot('answer', answer), w('in'), w('AI'), w('search.'),
    `<br class="br-d">`,
    w('Turn'), w('it'), slot('page', pageClick), w('into'), slot('lead', lead), w('leads.')
  ].join(' ');

  // The answer: three names and a reason for each. On day 45 your business is one of them.
  const row = (cls, p0, p45, name, why, extra = '') =>
    `                <li${cls ? ` class="${cls}"` : ''} style="--p0:${p0};--p45:${p45}"><b>${name}</b><span>${why}</span>${extra}</li>`;
  const step = (n, ico, title, d0, d45, st0, st45) => [
    `          <div class="node node--step" style="--n:${n}">`,
    `            ${sq(ico, 'ink')}`,
    `            <p class="node__t"><b>${title}</b><small><span class="d0">${d0}</span><span class="d45">${d45}</span></small></p>`,
    `            <span class="node__st"><span class="d0">${st0}</span><span class="d45">${st45}</span></span>`,
    `          </div>`
  ];

  return [
    `<section class="hero" id="top" aria-labelledby="hero-title">`,
    `  <div class="hero__panel">`,
    `    <div class="wash" aria-hidden="true"><i></i><i></i><i></i></div>`,
    `    <div class="wrap hero__top">`,
    ...(latest ? [`      <a class="pill" href="${latest.url}"><span class="pill__tag">New</span><span class="pill__text">${esc(latest.title)}</span>${arrow}</a>`] : []),
    `      <h1 class="hero__title" id="hero-title">${title}</h1>`,
    `      <p class="hero__lead">Organic lead generation for the AI search era, run by people and AI agents.</p>`,
    `      <div class="hero__ctas">`,
    `        <a class="btn btn--lg btn--white" href="/ai-check/" data-ai-check="hero">${icon('search', 'ico')}Run a free AI check</a>`,
    `        <a class="btn btn--lg btn--glass" href="#solutions">See the solutions</a>`,
    `      </div>`,
    `      <p class="hero__micro"><span><b>Free, 2 minutes.</b> No email needed.</span> <span>For AI agents: <button class="copy" type="button" data-copy="https://searchwin.ai/llms.txt" aria-label="Read searchwin.ai/llms.txt: copy the address"><span data-copy-label>Read searchwin.ai/llms.txt</span>${icon('copy')}</button></span></p>`,
    `    </div>`,
    ``,
    `    <!-- The same question on day 0 and on day 45, and what the answer led to -->`,
    `    <div class="wrap hero__demo">`,
    `      <figure class="win console" data-answer data-day="0" data-mock>`,
    `        <div class="win__bar">`,
    `          ${dots}`,
    `          <p class="win__title">answer check</p>`,
    `          ${NOTE}`,
    `          <span class="seg" role="group" aria-label="Show the AI answer on"><button type="button" data-answer-day="0">Day 0</button><button type="button" data-answer-day="45">Day 45</button></span>`,
    `        </div>`,
    `        <div class="console__grid" aria-hidden="true">`,
    `          <div class="chat">`,
    `            <p class="chat__q">Who’s the best dentist in Austin for implants?</p>`,
    `            <div class="chat__a">`,
    `              <p class="chat__who">${icon('openai')}<b>ChatGPT</b><span class="lbl">answers</span></p>`,
    `              <p class="chat__lead">For implants in Austin, three clinics stand out:</p>`,
    `              <div class="rank">`,
    `                <ol class="rank__nums"><li>1</li><li>2</li><li>3</li><li>–</li></ol>`,
    `                <ul class="rank__rows">`,
    row('', 0, 0, 'Northwind Dental', 'Implant-only practice, long track record'),
    row('', 1, 2, 'Globex Dental Studio', 'Sedation options, weekend hours'),
    row('rank__out45', 2, 3, 'Initech Dental', 'Financing plans, two locations', tag('Not mentioned', 'no')),
    row('rank__you', 3, 1, 'Your business', 'Clear cost guide, strong reviews', tag('Not mentioned', 'no st--out') + tag('Recommended', 'ok st--in')),
    `                </ul>`,
    `              </div>`,
    `              <p class="chat__src"><span class="lbl">Sources</span><i>northwinddental.com</i><i class="src-you">yourbusiness.com/implants-austin</i><i class="src-out">initechdental.com</i><i>Google reviews</i></p>`,
    `            </div>`,
    `          </div>`,
    `          <div class="trail">`,
    `            <p class="lbl">What this answer led to</p>`,
    ...step(0, 'eye', 'Named in the answer', 'Three other clinics', 'Second of three', tag('No', 'no'), tag('Yes', 'ok')),
    `            <i class="link-v" style="--n:0"></i>`,
    ...step(1, 'cursor', 'Visit to your page', 'No page on this question', '/implants-austin', tag('0', 'no'), tag('via ChatGPT', 'blue')),
    `            <i class="link-v" style="--n:1"></i>`,
    ...step(2, 'calendar', 'Enquiry', 'None yet', 'New booking request', tag('0', 'no'), tag('+1', 'ok')),
    `          </div>`,
    `        </div>`,
    `        <div class="ruler" aria-hidden="true"><span>Day 0</span><i class="ruler__track"><b></b></i><span>Day 45</span></div>`,
    `        <figcaption class="sr-only">Illustrative example. Day 0: asked for the best dentist in Austin for implants, ChatGPT names three other clinics and not your business, so there is no visit and no enquiry. Day 45: it names your business second and recommends it, a visitor opens your implants page from ChatGPT, and a booking request arrives.</figcaption>`,
    `      </figure>`,
    `    </div>`,
    `  </div>`,
    ``,
    `  <div class="wrap strip" data-reveal>`,
    `    <p class="strip__label">Where your buyers ask who to choose</p>`,
    `    <div class="strip__run">`,
    `      <ul>`,
    ...ENGINES.map(([id, name]) => `        <li>${icon(id)}${name}</li>`),
    `      </ul>`,
    `      <ul aria-hidden="true">`,
    ...ENGINES.map(([id, name]) => `        <li>${icon(id)}${name}</li>`),
    `      </ul>`,
    `    </div>`,
    `  </div>`,
    `</section>`
  ].join('\n');
}

/* ------------------------------------------------------------------ 2 · the shift */

function problem() {
  const hit = (cls = '') => `<li${cls ? ` class="${cls}"` : ''}><i></i><b></b><i></i><i></i></li>`;
  return [
    `<section class="sec" id="problem" aria-labelledby="problem-title">`,
    `  <div class="wrap">`,
    `    <header class="head head--center head--wide" data-reveal>`,
    `      ${eyebrow(1, 'The shift')}`,
    `      <h2 class="h-xl" id="problem-title">Buyers ask AI who to choose.<br class="br-d"> AI names three.</h2>`,
    `      <p class="lead">Not ten links to compare. A short list and a reason for each. The rest are never considered.</p>`,
    `    </header>`,
    `    <div class="shift">`,
    `      <figure class="cell cell--old" data-reveal aria-hidden="true">`,
    `        <p class="cell__cap"><span class="lbl">Before</span><b>Ten links to compare</b></p>`,
    `        <div class="serp">`,
    `          <p class="serp__q">${icon('search')}<span>${Q}</span></p>`,
    `          <ul>${hit()}${hit()}${hit()}${hit()}${hit()}${hit('is-cut')}</ul>`,
    `        </div>`,
    `        <p class="cell__foot"><span class="lbl">The buyer opens five tabs and compares</span></p>`,
    `      </figure>`,
    `      <figure class="cell cell--new" data-reveal data-mock aria-hidden="true">`,
    `        <p class="cell__cap"><span class="lbl">Now</span><b>One answer, three names</b></p>`,
    `        <div class="aio">`,
    `          <p class="aio__head">${icon('gemini')}<b>AI answer</b><span class="lbl">top of the page</span></p>`,
    `          <ol>`,
    `            <li><b>Northwind Dental</b><span>Implant-only practice, long track record</span></li>`,
    `            <li><b>Globex Dental Studio</b><span>Sedation options, weekend hours</span></li>`,
    `            <li><b>Initech Dental</b><span>Financing plans, two locations</span></li>`,
    `          </ol>`,
    `          <p class="aio__src"><span class="lbl">Read from</span><i>3 websites</i><i>2 review sites</i><i>1 directory</i></p>`,
    `        </div>`,
    `        <ul class="serp__under">${hit()}${hit('is-cut')}</ul>`,
    `        <p class="cell__foot"><span class="lbl">The buyer calls one of the three</span>${NOTE}</p>`,
    `      </figure>`,
    `      <div class="cell cell--fact" data-reveal>`,
    `        <p class="fact__num">2B+</p>`,
    `        <p class="fact__text">people a month use Google’s AI Overviews.</p>`,
    `        <p class="source">Source: <a href="https://abc.xyz/2025-q2-earnings-call" rel="noopener">Alphabet, Q2 2025 earnings call</a></p>`,
    `      </div>`,
    `      <div class="cell cell--fact" data-reveal>`,
    `        <div class="bars" role="img" aria-label="Share of Google visits that led to a click on a regular result: 8% with an AI summary, 15% without one.">`,
    `          <p><span>With an AI summary</span><i style="--v:8"></i><b>8%</b></p>`,
    `          <p><span>Without one</span><i style="--v:15"></i><b>15%</b></p>`,
    `        </div>`,
    `        <p class="fact__text">of Google visits led to a click on a regular result.</p>`,
    `        <p class="source">Source: <a href="https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/" rel="noopener">Pew Research Center, July 2025</a></p>`,
    `      </div>`,
    `    </div>`,
    `  </div>`,
    `</section>`
  ].join('\n');
}

/* ------------------------------------------------------------------ 3 · the approach */

const engineCells = (cells) => `<span class="cells">${cells.split('').map((c) => `<i${c === 'r' ? ' class="on rec"' : c === 'n' ? ' class="on"' : ''}></i>`).join('')}</span>`;

const APPROACH = [
  {
    title: 'High-intent questions',
    text: 'We work on what people ask right before they buy: “best … in …”, “… vs …”, “how much does … cost”.',
    points: ['Ranked by buying intent, not by search volume', 'Checked against what AI answers today'],
    tone: 'sky',
    shot: [
      `<div class="win" data-mock>`,
      `  <div class="win__bar">${dots}<p class="win__title">buyer questions · implants · austin</p>${tag('Research agent', 'run')}</div>`,
      `  <div class="dtable dtable--q">`,
      `    <p class="dtable__head"><span>Question</span><span>Intent</span><span>AI names you</span><span>Plan</span></p>`,
      `    <ul>`,
      `      <li style="--r:0"><span>${Q}</span>${tag('Ready to buy', 'ok')}<i class="yn">No</i>${tag('New page', 'blue')}</li>`,
      `      <li style="--r:1"><span>dental implants cost austin</span>${tag('Ready to buy', 'ok')}<i class="yn">No</i>${tag('New page', 'blue')}</li>`,
      `      <li style="--r:2"><span>implants vs bridges</span>${tag('Comparing', 'sky')}<i class="yn">No</i>${tag('New page', 'blue')}</li>`,
      `      <li style="--r:3"><span>all-on-4 dentist near me</span>${tag('Ready to buy', 'ok')}<i class="yn yn--yes">Yes</i>${tag('Refresh')}</li>`,
      `      <li class="is-skip" style="--r:4"><span>what is a dental implant</span>${tag('Just reading')}<i class="yn">–</i>${tag('Skip', 'no')}</li>`,
      `    </ul>`,
      `  </div>`,
      `  <p class="win__foot"><span>4 of 5 go into the plan</span>${NOTE}</p>`,
      `</div>`
    ]
  },
  {
    title: 'Content that sells',
    text: 'The answer first, the proof next to it. AI can quote it, and a buyer can decide on it.',
    points: ['Drafted by an agent from your fact base', 'Edited by a person, approved by you'],
    tone: 'dusk',
    shot: [
      `<div class="win" data-mock>`,
      `  <div class="win__bar">${dots}<p class="win__url">${icon('lock')}yourbusiness.com/implants-austin</p>${tag('Live', 'live')}</div>`,
      `  <div class="anat">`,
      `    <div class="anat__row" style="--r:0"><p class="anat__h">Dental implants in Austin: cost and options</p></div>`,
      `    <div class="anat__row anat__row--hl" style="--r:1"><p class="anat__p">Most patients choose between a single implant, a bridge and All-on-4. Here is what each one involves in Austin, and who it suits.</p><em class="callout"><b>1</b>Answer first</em></div>`,
      `    <div class="anat__row" style="--r:2"><p class="anat__proof"><i>${icon('star')}214 reviews</i><i>Price range</i><i>Before and after</i></p><em class="callout"><b>2</b>Proof next to it</em></div>`,
      `    <div class="anat__row" style="--r:3"><p class="anat__cta"><span class="fbtn">Book a consultation</span><span class="flink">${icon('phone')}Call</span></p><em class="callout"><b>3</b>One next step</em></div>`,
      `  </div>`,
      `  <p class="chain" style="--r:4"><span>${sq('pen', 'blue')}Agent drafted</span><i class="link-h"></i><span>${sq('user', 'lav')}Editor checked</span><i class="link-h"></i><span>${sq('check', 'lime')}You approved</span></p>`,
      `  <p class="win__foot"><span>Quotable by AI, clear for a buyer</span>${NOTE}</p>`,
      `</div>`
    ]
  },
  {
    title: 'Conversion on every page',
    text: 'Each page ends in a call, a form or a booking. Every lead is tracked to its page.',
    points: ['Click-to-call, a short form or a booking, in view on a phone', 'You see the page and the question behind each lead'],
    tone: 'mint',
    shot: [
      `<div class="stack" data-mock>`,
      `  <div class="toast" style="--r:0">${sq('phone', 'teal')}<p><b>Call · 2 min 14 s</b><small>/emergency-dentist-round-rock · via Google AI</small></p>${tag('+1', 'ok')}</div>`,
      `  <div class="win msg" style="--r:1">`,
      `    <p class="msg__head"><span class="msg__ava">s</span><b>searchwin</b><em class="app">App</em><small>10:32</small></p>`,
      `    <p class="msg__title">${icon('calendar')}New booking request</p>`,
      `    <dl class="kv">`,
      `      <dt>Page</dt><dd class="mono">/implants-austin</dd>`,
      `      <dt>Source</dt><dd>${icon('openai')}ChatGPT</dd>`,
      `      <dt>Asked</dt><dd>“${Q}”</dd>`,
      `      <dt>Read before</dt><dd>Cost guide<i>→</i>Reviews<i>→</i>Booking</dd>`,
      `    </dl>`,
      `    <p class="msg__foot">${tag(`${icon('check')}Tracked to its page`, 'ok')}${NOTE}</p>`,
      `  </div>`,
      `  <div class="win tally" style="--r:2">`,
      `    <p class="tally__head"><span class="lbl">/implants-austin · this month</span><b>17 enquiries</b></p>`,
      `    <ul class="conv">`,
      `      <li>${icon('phone')}<span>Calls</span><i style="--v:6"></i><b>6</b></li>`,
      `      <li>${icon('form')}<span>Forms</span><i style="--v:4"></i><b>4</b></li>`,
      `      <li>${icon('calendar')}<span>Bookings</span><i style="--v:7"></i><b>7</b></li>`,
      `    </ul>`,
      `  </div>`,
      `</div>`
    ]
  },
  {
    title: 'Proof you can check',
    text: 'The same questions, re-asked on the same engines. You see day 0 next to day 45, not a report we chose.',
    points: ['Every answer saved as it was given', 'Leads counted by page, calls and forms included'],
    tone: 'peach',
    shot: [
      `<div class="win" data-mock>`,
      `  <div class="win__bar">${dots}<p class="win__title">re-check · 5 questions × 3 engines</p>${tag('Answer-check agent', 'run')}</div>`,
      `  <div class="matrix">`,
      `    <p class="matrix__head"><span></span><span class="lbl">Day 0</span><span class="lbl">Day 45</span></p>`,
      `    <p class="matrix__eng"><span class="lbl">Question</span><span>${icon('openai')}${icon('gemini')}${icon('google')}</span><span>${icon('openai')}${icon('gemini')}${icon('google')}</span></p>`,
      `    <ul>`,
      `      <li style="--r:0"><span>${Q}</span>${engineCells('---')}${engineCells('rnn')}</li>`,
      `      <li style="--r:1"><span>dental implants cost austin</span>${engineCells('---')}${engineCells('nr-')}</li>`,
      `      <li style="--r:2"><span>implants vs bridges</span>${engineCells('-n-')}${engineCells('nnn')}</li>`,
      `      <li style="--r:3"><span>all-on-4 dentist near me</span>${engineCells('n--')}${engineCells('rn-')}</li>`,
      `      <li style="--r:4"><span>emergency dentist round rock</span>${engineCells('---')}${engineCells('-n-')}</li>`,
      `    </ul>`,
      `    <p class="matrix__key"><span><i></i>Not mentioned</span><span><i class="on"></i>Named</span><span><i class="on rec"></i>Recommended first</span></p>`,
      `  </div>`,
      `  <p class="win__foot"><span>Named in <b>2</b> of 15 answers, then <b>11</b> of 15</span>${NOTE}</p>`,
      `</div>`
    ]
  }
];

function approach() {
  return [
    `<section class="sec" id="approach" aria-labelledby="approach-title">`,
    `  <div class="wrap split" data-tabs>`,
    `    <div class="split__text">`,
    `      <header class="head" data-reveal>`,
    `        ${eyebrow(2, 'The approach')}`,
    `        <h2 class="h-lg" id="approach-title">Built for leads, not traffic</h2>`,
    `        <p class="lead">We put you on that short list. Then we turn the visit into a lead.</p>`,
    `      </header>`,
    `      <div class="tabs" data-reveal>`,
    ...APPROACH.flatMap((a, n) => [
      `        <div class="tab${n === 0 ? ' is-on' : ''}" data-tab="${n}">`,
      `          <h3><button type="button" class="tab__head" aria-expanded="${n === 0}" aria-controls="approach-${n}"><span class="tab__n">${pad2(n + 1)}</span>${esc(a.title)}${icon('plus', 'tab__ico')}</button></h3>`,
      `          <div class="tab__body" id="approach-${n}"><div><p>${esc(a.text)}</p><ul class="sqlist">${a.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></div></div>`,
      `          <i class="tab__bar" aria-hidden="true"></i>`,
      `        </div>`
    ]),
    `      </div>`,
    `    </div>`,
    `    <div class="stage" data-stage data-tone="${APPROACH[0].tone}" data-reveal aria-hidden="true">`,
    `      <div class="stage__bg">${APPROACH.map((a) => `<i class="tone tone--${a.tone}"></i>`).join('')}</div>`,
    `      <div class="stage__bars"><i></i><i></i><i></i><i></i><i></i><i></i></div>`,
    ...APPROACH.flatMap((a, n) => [
      `      <div class="shot${n === 0 ? ' is-on' : ''}" data-shot="${n}" data-tone="${a.tone}">`,
      ind(a.shot.join('\n'), 8),
      `      </div>`
    ]),
    `    </div>`,
    `  </div>`,
    `</section>`
  ].join('\n');
}

/* ------------------------------------------------------------------ 4 · solutions */

const SOLUTION_VIZ = {
  sprint: [
    `<div class="vcard">`,
    `  <p class="vcard__bar"><span class="lbl">Day-45 report</span>${NOTE}</p>`,
    `  <ul class="ba">`,
    `    <li><span>${Q}</span>${tag('Recommended', 'ok')}</li>`,
    `    <li><span>dental implants cost austin</span>${tag('Recommended', 'ok')}</li>`,
    `    <li><span>implants vs bridges</span>${tag('Named', 'sky')}</li>`,
    `    <li class="is-wait"><span>emergency dentist round rock</span>${tag('Not yet', 'no')}</li>`,
    `  </ul>`,
    `  <p class="mini-ruler"><span>Day 0</span><i><b></b></i><span>Day 45</span></p>`,
    `</div>`
  ],
  monthly: [
    `<div class="vcard">`,
    `  <p class="vcard__bar"><span class="lbl">This month</span>${NOTE}</p>`,
    `  <ol class="loop">${sol('monthly').model.steps.map((s) => `<li>${esc(s.name)}</li>`).join('')}</ol>`,
    `  <ul class="log">`,
    `    <li>${icon('check')}<span>Questions re-checked</span><small>Week 1</small></li>`,
    `    <li>${icon('check')}<span>New page published</span><small>Week 3</small></li>`,
    `    <li>${icon('check')}<span>Leads report sent</span><small>Week 4</small></li>`,
    `  </ul>`,
    `</div>`
  ],
  pages: [
    `<div class="vcard">`,
    `  <p class="vcard__bar"><span class="lbl">yourbusiness.com/guides/</span>${NOTE}</p>`,
    `  <ul class="hub">`,
    `    <li>${tag('Cost')}<span>Dental implants in Austin: cost and options</span><b>7</b></li>`,
    `    <li>${tag('Location')}<span>Emergency dentist in Round Rock</span><b>5</b></li>`,
    `    <li>${tag('Versus')}<span>Implants vs bridges: which one fits you</span><b>4</b></li>`,
    `    <li>${tag('Service')}<span>Teeth whitening for sensitive teeth</span><b>2</b></li>`,
    `  </ul>`,
    `  <p class="vcard__foot"><span>112 pages live</span><span>Enquiries this month</span></p>`,
    `</div>`
  ]
};
const SOLUTION_TONE = { sprint: 'sky', monthly: 'dusk', pages: 'peach' };
const POINT_ICON = { sprint: ['bolt', 'page', 'chart'], monthly: ['loop', 'pen', 'phone'], pages: ['layers', 'calendar', 'link'] };

function solutions() {
  const card = (s, n) => [
    `      <a class="sol sol--${SOLUTION_TONE[s.id]}" href="${s.url}" data-solution="${s.id}" data-reveal>`,
    `        <div class="sol__top">`,
    `          <p class="sol__kind"><b>${pad2(n + 1)}</b>${esc(s.kind)}</p>`,
    `          <h3 class="h-md">${esc(s.name)}</h3>`,
    `          <p class="sol__text">${esc(s.card.text)}</p>`,
    `          <ul class="sol__points">${s.card.points.map((p, k) => `<li>${sq(POINT_ICON[s.id][k], SOLUTION_TONE[s.id])}${esc(p)}</li>`).join('')}</ul>`,
    `          <span class="more">${esc(s.card.cta)}${arrow}</span>`,
    `        </div>`,
    `        <div class="viz" data-mock aria-hidden="true">`,
    ind(SOLUTION_VIZ[s.id].join('\n'), 10),
    `        </div>`,
    `      </a>`
  ];
  return [
    `<section class="sec sec--block" id="solutions" aria-labelledby="solutions-title">`,
    `  <div class="block">`,
    `    <div class="wrap">`,
    `      <header class="head head--center" data-reveal>`,
    `        ${eyebrow(3, 'Solutions')}`,
    `        <h2 class="h-lg" id="solutions-title">Three solutions. One goal: leads.</h2>`,
    `        <p class="lead">Two for your website and the outside sources AI reads. One for a hub of new pages.</p>`,
    `      </header>`,
    `      <div class="sols">`,
    ...SOLUTIONS.flatMap(card),
    `      </div>`,
    `      <p class="sols__after" data-reveal>Not sure which one fits? <a class="link" href="/ai-check/" data-ai-check="solutions">Run the free AI check</a>. The audit that follows tells you.</p>`,
    `    </div>`,
    `  </div>`,
    `</section>`
  ].join('\n');
}

/* ------------------------------------------------------------------ 5 · how it works */

const STEPS = [
  {
    when: 'Free · 2 minutes', free: true, ico: 'search', title: 'Free AI check',
    text: 'Three real questions about your business, answered live by ChatGPT. No email needed.',
    art: `<span class="art art--ask"><i>${icon('openai')}best … in your town</i><i>${icon('openai')}you vs a competitor</i><i>${icon('openai')}how much does … cost</i></span>`,
    link: `<a class="more" href="/ai-check/" data-ai-check="steps">Run it now${arrow}</a>`
  },
  {
    when: 'Free', free: true, ico: 'doc', title: 'Audit and roadmap',
    text: 'Where AI and Google name you, who they name instead, and what to fix first. Yours to keep.',
    art: `<span class="art art--list"><i><b>1</b>Fix first</i><i><b>2</b>Build next</i><i><b>3</b>Later</i></span>`
  },
  {
    when: 'In writing', ico: 'pen', title: 'Scope and a fixed price',
    text: 'You get the list of what ships and the price by email. Nothing starts before you approve it.',
    art: `<span class="art art--scope"><i></i><i></i><i></i><em>${icon('check')}Approved by you</em></span>`
  },
  {
    when: 'Every week', ico: 'user', title: 'Agents draft, people edit',
    text: 'You approve pages before they go live, and get a short update every week.',
    art: `<span class="art art--flow"><i>Draft</i><b></b><i>Edit</i><b></b><i class="on">Approve</i></span>`
  },
  {
    when: 'Day 45, then monthly', ico: 'chart', title: 'Answers and leads, measured',
    text: 'The same questions re-asked on the same engines, and enquiries counted by page.',
    art: `<span class="art art--bars"><i style="--v:18"></i><i style="--v:30"></i><i style="--v:46"></i><i style="--v:66"></i><i style="--v:88" class="on"></i></span>`
  }
];

function how() {
  return [
    `<section class="sec" id="how" aria-labelledby="how-title">`,
    `  <div class="wrap">`,
    `    <header class="head head--center" data-reveal>`,
    `      ${eyebrow(4, 'How it works')}`,
    `      <h2 class="h-lg" id="how-title">Five steps. The first two are free.</h2>`,
    `      <p class="lead">You see what AI says about your business before you pay for anything.</p>`,
    `    </header>`,
    `    <ol class="rail" data-rail>`,
    ...STEPS.flatMap((s, n) => [
      `      <li class="rail__step${s.free ? ' is-free' : ''}" style="--n:${n}">`,
      `        <p class="rail__top">${sq(s.ico, s.free ? 'lime' : 'ink')}<span class="rail__n">${pad2(n + 1)}</span></p>`,
      `        <p class="rail__when">${esc(s.when)}</p>`,
      `        <h3 class="h-sm">${esc(s.title)}</h3>`,
      `        <p class="rail__text">${esc(s.text)}</p>`,
      `        <p class="rail__art" aria-hidden="true">${s.art}</p>`,
      ...(s.link ? [`        ${s.link}`] : []),
      `      </li>`
    ]),
    `    </ol>`,
    `  </div>`,
    `</section>`
  ].join('\n');
}

/* ------------------------------------------------------------------ 6 · the platform */

const AGENT_ICON = { context: 'layers', research: 'search', check: 'eye', content: 'pen', authority: 'link', conversion: 'bolt' };
const AGENT_STATE = { context: 'Done', research: 'Done', check: 'Done', content: 'Running', authority: 'Queued', conversion: 'Queued' };
const PEOPLE_ICON = { strategist: 'star', editor: 'pen', outreach: 'send', lead: 'user' };

function platform() {
  const agent = (a, n) => [
    `            <li class="node${AGENT_STATE[a.id] === 'Running' ? ' is-run' : AGENT_STATE[a.id] === 'Queued' ? ' is-wait' : ''}" style="--n:${n}">`,
    `              ${sq(AGENT_ICON[a.id], 'blue')}`,
    `              <p class="node__t"><b>${esc(a.name)}</b><small>${esc(a.text)}</small></p>`,
    `              <span class="node__st" aria-hidden="true">${tag(AGENT_STATE[a.id], AGENT_STATE[a.id] === 'Done' ? 'ok' : AGENT_STATE[a.id] === 'Running' ? 'run' : 'no')}</span>`,
    `            </li>`
  ];
  const person = (p, n) => [
    `            <li class="node" style="--n:${n}">`,
    `              ${sq(PEOPLE_ICON[p.id], 'lav')}`,
    `              <p class="node__t"><b>${esc(p.name)}</b><small>${esc(p.text)}</small></p>`,
    `            </li>`
  ];
  return [
    `<section class="sec sec--block" id="platform" aria-labelledby="platform-title">`,
    `  <div class="block block--deep">`,
    `    <div class="wash wash--deep" aria-hidden="true"><i></i><i></i><i></i></div>`,
    `    <div class="wrap">`,
    `      <header class="head head--center" data-reveal>`,
    `        ${eyebrow(5, 'The platform')}`,
    `        <h2 class="h-lg" id="platform-title">People + AI agents. One team.</h2>`,
    `        <p class="lead">Agents do the volume. People make the calls. You approve every page.</p>`,
    `      </header>`,
    `      <div class="win board" data-reveal data-board>`,
    `        <div class="win__bar">${dots}<p class="win__title">run · page for “${Q}”</p><span class="board__note" data-mock>${NOTE}</span>${tag('Live', 'live')}</div>`,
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
    ...TEAM_BENEFITS.map((b, n) => `        <li>${sq(['bolt', 'pen', 'chart'][n], ['blue', 'lav', 'lime'][n])}<h3 class="h-sm">${esc(b.title)}</h3><p>${esc(b.text)}</p></li>`),
    `      </ul>`,
    `    </div>`,
    `  </div>`,
    `</section>`
  ].join('\n');
}

/* ------------------------------------------------------------------ 7 · a service, not an agency */

const COMPARE = [
  ['Price', 'A quote after two or three calls', 'A starting price on the page, the final one in writing'],
  ['Content', 'Blog posts written for traffic', 'Pages that answer a buying question'],
  ['Reporting', 'A report the agency chooses', 'The same AI questions, before and after'],
  ['Contract', 'A 6–12 month contract', 'Cancel any month. You own everything'],
  ['You count', 'Rankings, traffic, “visibility”', 'Calls, forms and bookings']
];

function service() {
  return [
    `<section class="sec" id="service" aria-labelledby="service-title">`,
    `  <div class="wrap wrap--narrow">`,
    `    <header class="head head--center" data-reveal>`,
    `      ${eyebrow(6, 'The deal')}`,
    `      <h2 class="h-lg" id="service-title">A service, not an agency</h2>`,
    `      <p class="lead">You buy defined work and count leads. Not hours.</p>`,
    `    </header>`,
    `    <div class="compare" data-reveal>`,
    `      <table>`,
    `        <thead><tr><td></td><th scope="col">The agency way</th><th scope="col"><span class="logo">searchwin<span>.ai</span></span></th></tr></thead>`,
    `        <tbody>`,
    ...COMPARE.map(([k, a, b]) => `          <tr><th scope="row">${k}</th><td data-l="The agency way"><span>${icon('x')}${esc(a)}</span></td><td data-l="The searchwin way"><span>${icon('check')}${esc(b)}</span></td></tr>`),
    `        </tbody>`,
    `      </table>`,
    `    </div>`,
    `  </div>`,
    `</section>`
  ].join('\n');
}

/* ------------------------------------------------------------------ 8 · who it is for, what we never do */

const NEVER = ['No guaranteed rankings or leads', 'No pages without a human edit', 'No fake reviews', 'No fake accounts or paid posting', 'No lock-in or hidden fees', 'No holding your accounts hostage'];
const AUD_ICON = { local: ['openai', 'gemini'], national: ['openai', 'perplexity', 'gemini'] };

function who() {
  const card = (a, tone) => [
    `      <a class="aud aud--${tone}" href="/sprint/" data-solution="sprint" data-reveal>`,
    `        <div class="aud__asks" aria-hidden="true">`,
    ...a.questions.map((q, n) => `          <p class="ask" style="--n:${n}">${icon(AUD_ICON[a.id][n])}${esc(q)}</p>`),
    `        </div>`,
    `        <h3 class="h-md">${esc(a.title)}</h3>`,
    `        <p class="aud__who">${esc(a.who)}</p>`,
    `        <ul class="chips">`,
    ...a.examples.map((e) => `          <li>${esc(e)}</li>`),
    `        </ul>`,
    `        <span class="more">Start with the Sprint${arrow}</span>`,
    `      </a>`
  ];
  return [
    `<section class="sec sec--block" id="who" aria-labelledby="who-title">`,
    `  <div class="block">`,
    `    <div class="wrap">`,
    `      <header class="head head--center" data-reveal>`,
    `        ${eyebrow(7, 'Who it’s for')}`,
    `        <h2 class="h-lg" id="who-title">For businesses buyers research before they call.</h2>`,
    `      </header>`,
    `      <div class="auds">`,
    ...card(AUDIENCES.local, 'sky'),
    ...card(AUDIENCES.national, 'dusk'),
    `      </div>`,
    `      <div class="never" data-reveal>`,
    `        <h3 class="h-md" id="never">What we never do</h3>`,
    `        <ul>`,
    ...NEVER.map((t, n) => `          <li><span class="never__n">${pad2(n + 1)}</span>${icon('x')}${esc(t)}</li>`),
    `        </ul>`,
    `      </div>`,
    `    </div>`,
    `  </div>`,
    `</section>`
  ].join('\n');
}

/* ------------------------------------------------------------------ 9 · FAQ, 10 · the last step */

function faq() {
  return [
    `<section class="sec" id="faq" aria-labelledby="faq-title">`,
    `  <div class="wrap faq">`,
    `    <header class="head" data-reveal>`,
    `      ${eyebrow(8, 'FAQ')}`,
    `      <h2 class="h-lg" id="faq-title">Frequently asked questions</h2>`,
    `      <p class="lead">Something else? <a class="link" href="mailto:hi@searchwin.ai">hi@searchwin.ai</a></p>`,
    `    </header>`,
    `    <div class="qa" data-acc-group data-reveal>`,
    ...FAQ.flatMap((f, n) => [
      `      <details data-faq="${n + 1}"${n === 0 ? ' open' : ''}>`,
      `        <summary>${esc(f.q)}${icon('plus')}</summary>`,
      `        <p>${esc(f.a)}</p>`,
      `      </details>`
    ]),
    `    </div>`,
    `  </div>`,
    `</section>`
  ].join('\n');
}

function cta() {
  return [
    `<section class="sec sec--last" id="start" aria-labelledby="cta-title">`,
    `  <div class="final" data-reveal>`,
    `    <div class="wash wash--side" aria-hidden="true"><i></i><i></i><i></i></div>`,
    `    <div class="wrap final__grid">`,
    `      <div class="final__text">`,
    `        <h2 class="h-xl" id="cta-title">See what AI says about your business.</h2>`,
    `        <p class="lead">Free, 2 minutes, no email needed.</p>`,
    `        <div class="final__actions">`,
    `          <a class="btn btn--lg btn--white" href="/ai-check/" data-ai-check="final">${icon('search', 'ico')}Run a free AI check</a>`,
    `          <a class="btn btn--lg btn--glass" href="${BOOKING_URL}" target="_blank" rel="noopener" data-booking="final">Book a call</a>`,
    `        </div>`,
    `      </div>`,
    `      <div class="win check" data-mock aria-hidden="true">`,
    `        <div class="win__bar">${dots}<p class="win__title">free AI check</p>${NOTE}</div>`,
    `        <ul class="check__rows">`,
    `          <li style="--r:0">${sq('search', 'ink')}<p><b>“${Q}”</b><small>Asked on ChatGPT, live</small></p>${tag('Not mentioned', 'no')}</li>`,
    `          <li style="--r:1">${sq('search', 'ink')}<p><b>“dental implants cost austin”</b><small>Asked on ChatGPT, live</small></p>${tag('Not mentioned', 'no')}</li>`,
    `          <li style="--r:2">${sq('search', 'ink')}<p><b>“your business vs Northwind Dental”</b><small>Asked on ChatGPT, live</small></p>${tag('Named', 'sky')}</li>`,
    `        </ul>`,
    `        <p class="win__foot"><span>3 questions · 3 answers · about 2 minutes</span></p>`,
    `      </div>`,
    `    </div>`,
    `  </div>`,
    `</section>`
  ].join('\n');
}

/* ------------------------------------------------------------------ the page */

export function homeNextPage() {
  const fonts = ['outfit', 'geist', 'geist-mono'];
  return [
    `<!doctype html>`,
    `<html lang="en">`,
    `<head>`,
    `  <!-- Written by scripts/build-site.mjs from scripts/lib/home-next.mjs. A design preview of the new homepage: not linked, not indexed. -->`,
    `  <meta charset="utf-8">`,
    `  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`,
    `  <title>${esc(TITLE)}</title>`,
    `  <meta name="description" content="${esc(DESCRIPTION)}">`,
    `  <meta name="robots" content="noindex, nofollow">`,
    `  <meta name="theme-color" content="#FCFBF8">`,
    `  <link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">`,
    `  <link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">`,
    ``,
    ...fonts.map((f) => `  <link rel="preload" href="/assets/fonts/${f}-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>`),
    `  <link rel="stylesheet" href="/assets/css/next.css">`,
    ``,
    ind(headScriptBlock(), 2),
    `</head>`,
    ``,
    `<body data-page="home-preview">`,
    spriteBlock(),
    EXTRA_SPRITE,
    ``,
    `<a class="skip-link" href="#main">Skip to content</a>`,
    ``,
    nav(),
    ``,
    `<main id="main">`,
    ``,
    [hero(), problem(), approach(), solutions(), how(), platform(), service(), who(), faq(), cta()].join('\n\n'),
    ``,
    `</main>`,
    ``,
    footer(),
    ``,
    `<script src="/assets/js/ai-check-tracking.js" defer></script>`,
    `<script src="/assets/js/next.js" defer></script>`,
    `</body>`,
    `</html>`,
    ``
  ].join('\n');
}
