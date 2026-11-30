// The new homepage, as a design preview at /preview/ (not linked, not indexed, not in the sitemap).
// One light design system: assets/css/next.css and assets/js/next.js. The page is written whole from the
// same data as the live site (data/solutions.js, data/faq.js, the latest Insight), so the two never disagree.
// Mock figures on the page are examples and each one says so: "Illustrative example".

import { SOLUTIONS, AGENTS, PEOPLE, TEAM_BENEFITS, AUDIENCES, BOOKING_URL } from '../../data/solutions.js';
import { FAQ } from '../../data/faq.js';
import { esc, icon, ind, headScriptBlock, spriteBlock } from './shared.mjs';
import { publishedInsights } from './content.mjs';

export const PREVIEW_FILE = 'preview/index.html';

const TITLE = 'Organic Lead Generation for the AI Search Era | searchwin.ai';
const DESCRIPTION = 'A human + AI agents platform that gets your business found on high-intent questions in ChatGPT, Gemini and Google, and turns those visits into calls, forms and bookings.';

const sol = (id) => SOLUTIONS.find((s) => s.id === id);
const NOTE = '<span class="note">Illustrative example</span>';
const arrow = icon('arrow', 'ico');

// Icons this page needs on top of the shared sprite
const EXTRA_SPRITE = [
  `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden">`,
  `<symbol id="i-copy" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15"/></g></symbol>`,
  `<symbol id="i-phone" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2Z"/></symbol>`,
  `<symbol id="i-form" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h8M8 17h4"/></g></symbol>`,
  `</svg>`
].join('\n');

/* ------------------------------------------------------------------ nav and footer */

function nav() {
  const links = [
    ...SOLUTIONS.map((s) => `<a href="${s.url}" data-solution="${s.id}">${esc(s.short)}</a>`),
    `<a href="#platform">Platform</a>`,
    `<a href="/blog/insights/">Insights</a>`
  ];
  return [
    `<header class="nav" data-nav>`,
    `  <div class="wrap nav__bar">`,
    `    <a class="logo" href="#top" aria-label="SearchWin.ai, back to top">searchwin<span>.ai</span></a>`,
    `    <nav class="nav__links" aria-label="Main">`,
    ...links.map((l) => `      ${l}`),
    `    </nav>`,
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
    `<span class="slot__wash"></span>`,
    `<span class="cyc cyc--glyph">${['openai', 'gemini', 'perplexity'].map((g) => icon(g)).join('')}</span>`,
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

  return [
    `<section class="hero" id="top" aria-labelledby="hero-title">`,
    `  <div class="wrap">`,
    ...(latest ? [`    <a class="pill" href="${latest.url}"><span class="pill__tag">New</span><span class="pill__text">${esc(latest.title)}</span></a>`] : []),
    `    <h1 class="hero__title" id="hero-title">${title}</h1>`,
    `    <p class="hero__lead">Organic lead generation for the AI search era, run by people and AI agents.</p>`,
    `    <div class="hero__ctas">`,
    `      <a class="btn btn--lg" href="/ai-check/" data-ai-check="hero">${icon('search', 'ico')}Run a free AI check</a>`,
    `      <a class="btn btn--lg btn--ghost" href="#solutions">See the solutions</a>`,
    `    </div>`,
    `    <p class="hero__micro"><span><b>Free, 2 minutes.</b> No email needed.</span> <span>For AI agents: <button class="copy" type="button" data-copy="https://searchwin.ai/llms.txt" aria-label="Copy the address searchwin.ai/llms.txt"><span data-copy-label>Read searchwin.ai/llms.txt</span>${icon('copy')}</button></span></p>`,
    `    <ul class="hero__engines" aria-label="AI assistants buyers ask">`,
    ...[['openai', 'ChatGPT'], ['gemini', 'Gemini'], ['perplexity', 'Perplexity'], ['claude', 'Claude'], ['copilot', 'Copilot'], ['google', 'Google']]
      .map(([id, name]) => `      <li title="${name}">${icon(id)}<span class="sr-only">${name}</span></li>`),
    `    </ul>`,
    `  </div>`,
    ``,
    `  <!-- The same question on day 0 and on day 45, and the enquiry that follows -->`,
    `  <div class="wrap">`,
    `    <div class="stage">`,
    `      <div class="stage__wash" aria-hidden="true"><i></i><i></i><i></i></div>`,
    `      <figure class="console" data-answer data-day="0">`,
    `        <div class="console__bar">`,
    `          <p class="console__name"><i class="live"></i>Answer check</p>`,
    `          ${NOTE}`,
    `          <span class="seg" role="group" aria-label="Show the AI answer on"><button type="button" data-answer-day="0">Day 0</button><button type="button" data-answer-day="45">Day 45</button></span>`,
    `        </div>`,
    `        <div class="console__grid" aria-hidden="true">`,
    `          <div class="console__col">`,
    `            <p class="label">Question</p>`,
    `            <p class="console__q">Who’s the best dentist in Austin for implants?</p>`,
    `            <p class="console__on">${icon('openai')}Asked on ChatGPT</p>`,
    `          </div>`,
    `          <div class="console__col">`,
    `            <p class="label">Named in the answer</p>`,
    `            <div class="rank">`,
    `              <ol class="rank__nums"><li>1</li><li>2</li><li>3</li><li>–</li></ol>`,
    `              <ul class="rank__rows">`,
    `                <li style="--p0:0;--p45:0">Northwind Dental</li>`,
    `                <li style="--p0:1;--p45:2">Globex Dental Studio</li>`,
    `                <li class="rank__out45" style="--p0:2;--p45:3">Initech Dental<span class="st st--out">Not mentioned</span></li>`,
    `                <li class="rank__you" style="--p0:3;--p45:1">Your business<span class="st st--out">Not mentioned</span><span class="st st--in">Recommended</span></li>`,
    `              </ul>`,
    `            </div>`,
    `          </div>`,
    `          <div class="console__col">`,
    `            <p class="label">Enquiries from this answer</p>`,
    `            <p class="console__none">None yet</p>`,
    `            <p class="console__lead">${icon('calendar')}<span><b>New booking request</b>from your implants page</span><small>via ChatGPT</small></p>`,
    `          </div>`,
    `        </div>`,
    `        <div class="ruler" aria-hidden="true"><span>Day 0</span><i class="ruler__track"><b></b></i><span>Day 45</span></div>`,
    `        <figcaption class="sr-only">Illustrative example. Day 0: asked for the best dentist in Austin for implants, ChatGPT names three other clinics and not your business. Day 45: it names your business second and recommends it, and a booking request arrives from the page it read.</figcaption>`,
    `      </figure>`,
    `    </div>`,
    `  </div>`,
    `</section>`
  ].join('\n');
}

/* ------------------------------------------------------------------ 2 · the shift */

function problem() {
  return [
    `<section class="sec" id="problem" aria-labelledby="problem-title">`,
    `  <div class="wrap">`,
    `    <header class="head head--center head--wide" data-reveal>`,
    `      <h2 class="h-xl" id="problem-title">Buyers ask AI who to choose.<br class="br-d"> AI names three.</h2>`,
    `      <p class="lead">Not ten links to compare. A short list and a reason for each. The rest are never considered.</p>`,
    `    </header>`,
    `    <div class="facts" data-reveal>`,
    `      <div class="fact">`,
    `        <p class="fact__num">2B+</p>`,
    `        <p class="fact__text">people a month use Google’s AI Overviews.</p>`,
    `        <p class="source">Source: <a href="https://abc.xyz/2025-q2-earnings-call" rel="noopener">Alphabet, Q2 2025 earnings call</a></p>`,
    `      </div>`,
    `      <div class="fact">`,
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

const APPROACH = [
  {
    title: 'High-intent questions',
    text: 'We work on what people ask right before they buy: “best … in …”, “… vs …”, “how much does … cost”.',
    shot: [
      `<div class="card shot__card">`,
      `  <p class="card__bar"><span class="label">Question</span><span class="label">Intent</span></p>`,
      `  <ul class="qlist">`,
      `    <li><span>best dentist in austin for implants</span><em class="tag tag--go">Ready to buy</em></li>`,
      `    <li><span>dental implants cost austin</span><em class="tag tag--go">Ready to buy</em></li>`,
      `    <li><span>implants vs bridges</span><em class="tag tag--mid">Comparing</em></li>`,
      `    <li class="is-skip"><span>what is a dental implant</span><em class="tag">Just reading</em></li>`,
      `  </ul>`,
      `  <p class="card__foot"><span>3 of 4 get a page</span>${NOTE}</p>`,
      `</div>`
    ]
  },
  {
    title: 'Content that sells',
    text: 'The answer first, the proof next to it. AI can quote it, and a buyer can decide on it.',
    shot: [
      `<div class="card shot__card">`,
      `  <p class="card__bar"><span class="label">yourbusiness.com/implants-austin</span></p>`,
      `  <div class="anat">`,
      `    <p class="anat__row"><span class="anat__h">Dental implants in Austin: cost and options</span></p>`,
      `    <p class="anat__row anat__row--answer"><span class="anat__lines"><i></i><i></i></span><em class="label">Answer in the first lines</em></p>`,
      `    <p class="anat__row"><span class="anat__proof"><i>Price range</i><i>214 reviews</i><i>Before and after</i></span><em class="label">Proof next to it</em></p>`,
      `    <p class="anat__row"><span class="anat__btn">Book a consultation</span><em class="label">One next step</em></p>`,
      `  </div>`,
      `  <p class="card__foot"><span>Quotable by AI, clear for a buyer</span>${NOTE}</p>`,
      `</div>`
    ]
  },
  {
    title: 'Conversion on every page',
    text: 'Each page ends in a call, a form or a booking. Every lead is tracked to its page.',
    shot: [
      `<div class="card shot__card">`,
      `  <p class="card__bar"><span class="label">/implants-austin · this month</span><span class="label">Enquiries</span></p>`,
      `  <ul class="conv">`,
      `    <li>${icon('phone')}<span>Calls</span><i style="--v:6"></i><b>6</b></li>`,
      `    <li>${icon('form')}<span>Forms</span><i style="--v:4"></i><b>4</b></li>`,
      `    <li>${icon('calendar')}<span>Bookings</span><i style="--v:7"></i><b>7</b></li>`,
      `  </ul>`,
      `  <p class="card__foot"><span>17 enquiries, each tracked to this page</span>${NOTE}</p>`,
      `</div>`
    ]
  }
];

function approach() {
  return [
    `<section class="sec sec--band" id="approach" aria-labelledby="approach-title">`,
    `  <div class="wrap split" data-tabs>`,
    `    <div class="split__text">`,
    `      <header class="head" data-reveal>`,
    `        <h2 class="h-lg" id="approach-title">Built for leads, not traffic</h2>`,
    `        <p class="lead">We put you on that short list. Then we turn the visit into a lead.</p>`,
    `      </header>`,
    `      <div class="tabs" data-reveal>`,
    ...APPROACH.flatMap((a, n) => [
      `        <div class="tab${n === 0 ? ' is-on' : ''}" data-tab="${n}">`,
      `          <h3><button type="button" class="tab__head" aria-expanded="${n === 0}" aria-controls="approach-${n}">${esc(a.title)}${icon('plus', 'tab__ico')}</button></h3>`,
      `          <div class="tab__body" id="approach-${n}"><p>${esc(a.text)}</p></div>`,
      `          <i class="tab__bar" aria-hidden="true"></i>`,
      `        </div>`
    ]),
    `      </div>`,
    `    </div>`,
    `    <div class="split__panel panel" data-reveal aria-hidden="true">`,
    ...APPROACH.flatMap((a, n) => [
      `      <div class="shot${n === 0 ? ' is-on' : ''}" data-shot="${n}">`,
      ind(a.shot.join('\n'), 8),
      `      </div>`
    ]),
    `    </div>`,
    `  </div>`,
    `</section>`
  ].join('\n');
}

/* ------------------------------------------------------------------ 4 · solutions, 5 · pages */

const SOLUTION_VIZ = {
  sprint: [
    `<div class="viz viz--sprint" aria-hidden="true">`,
    `  <p class="viz__q">“best dentist in Austin for implants”</p>`,
    `  <div class="viz__span"><em class="tag">Not mentioned</em><i></i><em class="tag tag--go">Recommended</em></div>`,
    `  <p class="viz__ends"><span>Day 0</span>${NOTE}<span>Day 45</span></p>`,
    `</div>`
  ],
  monthly: [
    `<div class="viz viz--monthly" aria-hidden="true">`,
    `  <p class="viz__head"><span class="label">This month</span>${NOTE}</p>`,
    `  <ul class="log">`,
    `    <li>${icon('check')}Questions re-checked</li>`,
    `    <li>${icon('check')}New page published</li>`,
    `    <li>${icon('check')}Leads report sent</li>`,
    `  </ul>`,
    `</div>`
  ]
};

function solutions() {
  const card = (s) => [
    `      <a class="sol" href="${s.url}" data-solution="${s.id}" data-reveal>`,
    ind(SOLUTION_VIZ[s.id].join('\n'), 8),
    `        <p class="meta">${esc(s.kind)}</p>`,
    `        <h3 class="h-md">${esc(s.name)}</h3>`,
    `        <p>${esc(s.card.text)}</p>`,
    `        <span class="more">${esc(s.card.cta)}${arrow}</span>`,
    `      </a>`
  ];
  return [
    `<section class="sec" id="solutions" aria-labelledby="solutions-title">`,
    `  <div class="wrap">`,
    `    <header class="head head--center" data-reveal>`,
    `      <h2 class="h-lg" id="solutions-title">Three solutions. One goal: leads.</h2>`,
    `      <p class="lead">Two for your website and the outside sources AI reads. One for a hub of new pages.</p>`,
    `    </header>`,
    `    <div class="sols">`,
    ...card(sol('sprint')),
    ...card(sol('monthly')),
    `    </div>`,
    `  </div>`,
    `</section>`
  ].join('\n');
}

function pagesBlock() {
  const s = sol('pages');
  const rows = [
    ['Cost', 'Dental implants in Austin: cost and options', 7],
    ['Location', 'Emergency dentist in Round Rock', 5],
    ['Comparison', 'Implants vs bridges: which one fits you', 4],
    ['Service', 'Teeth whitening for sensitive teeth', 2]
  ];
  return [
    `<section class="sec sec--flush" id="pages" aria-labelledby="pages-title">`,
    `  <div class="wrap split split--flip">`,
    `    <div class="split__panel panel panel--wash" data-reveal aria-hidden="true">`,
    `      <div class="card hub">`,
    `        <p class="card__bar"><span class="label">yourbusiness.com/guides/</span><span class="label">112 pages live</span></p>`,
    `        <ul class="hub__rows">`,
    ...rows.map(([type, title, n]) => `          <li><em class="tag">${type}</em><span>${esc(title)}</span><b>${n} enquiries</b></li>`),
    `        </ul>`,
    `        <p class="card__foot"><span>Sorted by enquiries, this month</span>${NOTE}</p>`,
    `      </div>`,
    `    </div>`,
    `    <div class="split__text" data-reveal>`,
    `      <p class="chip-label">${icon('page')}Pages · organic conversion pages</p>`,
    `      <h2 class="h-lg" id="pages-title">A page for every question buyers ask.</h2>`,
    `      <p class="lead">${esc(s.card.text)}</p>`,
    `      <ul class="ticks">`,
    ...s.card.points.map((p) => `        <li>${icon('check')}${esc(p)}</li>`),
    `      </ul>`,
    `      <a class="btn btn--ghost" href="${s.url}" data-solution="${s.id}">${esc(s.card.cta)}${arrow}</a>`,
    `    </div>`,
    `  </div>`,
    `</section>`
  ].join('\n');
}

/* ------------------------------------------------------------------ 6 · how it works */

const STEPS = [
  { when: 'Free · 2 minutes', title: 'Free AI check', text: 'Three real questions about your business, answered live by ChatGPT. No email needed.', link: `<a class="more" href="/ai-check/" data-ai-check="steps">Run it now${arrow}</a>` },
  { when: 'Free', title: 'Audit and roadmap', text: 'Where AI and Google name you, who they name instead, and what to fix first. Yours to keep.' },
  { when: 'In writing', title: 'Scope and a fixed price', text: 'You get the list of what ships and the price by email. Nothing starts before you approve it.' },
  { when: 'Every week', title: 'Agents draft, people edit', text: 'You approve pages before they go live, and get a short update every week.' },
  { when: 'Day 45, then monthly', title: 'Answers and leads, measured', text: 'The same questions re-asked on the same engines, and enquiries counted by page.' }
];

function how() {
  return [
    `<section class="sec" id="how" aria-labelledby="how-title">`,
    `  <div class="wrap">`,
    `    <header class="head head--center" data-reveal>`,
    `      <h2 class="h-lg" id="how-title">How it works</h2>`,
    `      <p class="lead">Five steps. The first two are free.</p>`,
    `    </header>`,
    `    <ol class="rail" data-rail>`,
    ...STEPS.flatMap((s, n) => [
      `      <li class="rail__step" style="--n:${n}">`,
      `        <p class="rail__when"><b>${n + 1}</b>${esc(s.when)}</p>`,
      `        <h3 class="h-sm">${esc(s.title)}</h3>`,
      `        <p>${esc(s.text)}</p>`,
      ...(s.link ? [`        ${s.link}`] : []),
      `      </li>`
    ]),
    `    </ol>`,
    `  </div>`,
    `</section>`
  ].join('\n');
}

/* ------------------------------------------------------------------ 7 · the platform */

function platform() {
  const roster = (cls, title, sub, list, foot) => [
    `      <div class="roster ${cls}" data-reveal>`,
    `        <p class="roster__head"><b>${title}</b><span>${sub}</span></p>`,
    `        <ul>`,
    ...list.map((x) => `          <li><b>${esc(x.name)}</b><span>${esc(x.text)}</span></li>`),
    `        </ul>`,
    ...(foot ? [`        <p class="roster__foot">${icon('check')}${foot}</p>`] : []),
    `      </div>`
  ];
  return [
    `<section class="sec sec--band" id="platform" aria-labelledby="platform-title">`,
    `  <div class="wrap">`,
    `    <header class="head head--center" data-reveal>`,
    `      <h2 class="h-lg" id="platform-title">People + AI agents. One team.</h2>`,
    `      <p class="lead">Agents do the volume. People make the calls. You approve every page.</p>`,
    `    </header>`,
    `    <div class="team">`,
    ...roster('roster--agents', 'AI agents', 'do the volume', AGENTS),
    `      <p class="team__link" aria-hidden="true"><i></i><span>hand off</span><i></i></p>`,
    ...roster('roster--people', 'People', 'make the calls', PEOPLE, 'You approve every page before it goes live'),
    `    </div>`,
    `    <ul class="trio" data-reveal>`,
    ...TEAM_BENEFITS.map((b) => `      <li><h3 class="h-sm">${esc(b.title)}</h3><p>${esc(b.text)}</p></li>`),
    `    </ul>`,
    `  </div>`,
    `</section>`
  ].join('\n');
}

/* ------------------------------------------------------------------ 8 · a service, not an agency */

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
    `      <h2 class="h-lg" id="service-title">A service, not an agency</h2>`,
    `      <p class="lead">You buy defined work and count leads. Not hours.</p>`,
    `    </header>`,
    `    <div class="compare" data-reveal>`,
    `      <table>`,
    `        <thead><tr><td></td><th scope="col">The agency way</th><th scope="col">The searchwin way</th></tr></thead>`,
    `        <tbody>`,
    ...COMPARE.map(([k, a, b]) => `          <tr><th scope="row">${k}</th><td data-l="The agency way">${esc(a)}</td><td data-l="The searchwin way">${esc(b)}</td></tr>`),
    `        </tbody>`,
    `      </table>`,
    `    </div>`,
    `  </div>`,
    `</section>`
  ].join('\n');
}

/* ------------------------------------------------------------------ 9 · who it is for, what we never do */

const NEVER = ['No guaranteed rankings or leads', 'No pages without a human edit', 'No fake reviews', 'No fake accounts or paid posting', 'No lock-in or hidden fees', 'No holding your accounts hostage'];

function who() {
  const card = (a) => [
    `      <a class="aud" href="/sprint/" data-solution="sprint" data-reveal>`,
    `        <h3 class="h-md">${esc(a.title)}</h3>`,
    `        <p>${esc(a.who)}</p>`,
    `        <ul class="chips">`,
    ...a.examples.map((e) => `          <li>${esc(e)}</li>`),
    `        </ul>`,
    `        <span class="more">Start with the Sprint${arrow}</span>`,
    `      </a>`
  ];
  return [
    `<section class="sec sec--band" id="who" aria-labelledby="who-title">`,
    `  <div class="wrap">`,
    `    <header class="head head--center" data-reveal>`,
    `      <h2 class="h-lg" id="who-title">Who it’s for</h2>`,
    `    </header>`,
    `    <div class="auds">`,
    ...card(AUDIENCES.local),
    ...card(AUDIENCES.national),
    `    </div>`,
    `    <div class="never" data-reveal>`,
    `      <h3 class="h-sm" id="never">What we never do</h3>`,
    `      <ul>`,
    ...NEVER.map((n) => `        <li>${icon('x')}${esc(n)}</li>`),
    `      </ul>`,
    `    </div>`,
    `  </div>`,
    `</section>`
  ].join('\n');
}

/* ------------------------------------------------------------------ 10 · FAQ, 11 · the last step */

function faq() {
  return [
    `<section class="sec" id="faq" aria-labelledby="faq-title">`,
    `  <div class="wrap faq">`,
    `    <header class="head" data-reveal>`,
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
    `  <div class="wrap">`,
    `    <div class="stage stage--cta" data-reveal>`,
    `      <div class="stage__wash" aria-hidden="true"><i></i><i></i><i></i></div>`,
    `      <div class="cta">`,
    `        <h2 class="h-lg" id="cta-title">See what AI says about your business.</h2>`,
    `        <p class="lead">Free, 2 minutes, no email needed.</p>`,
    `        <div class="cta__actions">`,
    `          <a class="btn btn--lg" href="/ai-check/" data-ai-check="final">${icon('search', 'ico')}Run a free AI check</a>`,
    `          <a class="btn btn--lg btn--ghost" href="${BOOKING_URL}" target="_blank" rel="noopener" data-booking="final">Book a call</a>`,
    `        </div>`,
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
    [hero(), problem(), approach(), solutions(), pagesBlock(), how(), platform(), service(), who(), faq(), cta()].join('\n\n'),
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
