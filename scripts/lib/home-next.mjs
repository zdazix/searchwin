// The homepage (index.html), written whole from the same data as the rest of the site (data/solutions.js,
// data/faq.js, data/clients.js), so the two never disagree. The shared pieces (nav, footer, <head>, the
// platform board, the FAQ, the closing block, the clients scene and the drawing kit) are in next-shell.mjs.
//
// How it is drawn: large aqua panels, big type and rounded cards hold the page together; inside them every
// block shows the work itself as a small product screen, with examples from different high-value niches
// (law, solar, roofing, HVAC, dental, B2B software). The homepage shows no prices.

import { SITE, SOLUTIONS, AUDIENCES } from '../../data/solutions.js';
import { FAQ } from '../../data/faq.js';
import { STATS } from '../../data/clients.js';
import { esc, icon, ind, pad2, ld, ORG, WEBSITE, faqSchema } from './shared.mjs';
import { arrow, dots, sq, tag, shell, finalCta, platformBlock, faqBlock, clientsBlock } from './next-shell.mjs';

export const HOME_FILE = 'index.html';
export const HOME_TITLE = 'Organic Lead Generation for the AI Search Era | searchwin.ai';
export const HOME_DESCRIPTION = 'A human + AI agents platform that gets your business found on high-intent questions in ChatGPT, Gemini and Google, and turns those visits into calls, forms, bookings and sales.';

const sol = (id) => SOLUTIONS.find((s) => s.id === id);
const ENGINES = [['openai', 'ChatGPT'], ['gemini', 'Gemini'], ['google', 'Google AI Overviews'], ['perplexity', 'Perplexity'], ['claude', 'Claude'], ['copilot', 'Copilot'], ['grok', 'Grok'], ['metaai', 'Meta AI']];

/* ------------------------------------------------------------------ 1 · hero */

// The headline reads as plain text for a screen reader; the three small pictures between its words are decoration.
function hero() {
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
  // What came in, and from where: a sale first, then the enquiries that lead to one
  const lead = [
    `<span class="mini-lead__top"><span class="cyc cyc--4 cyc--word"><span>Sale</span><span>Call</span><span>Booking</span><span>Form</span></span><em>+1</em></span>`,
    `<span class="mini-lead__via"><span class="cyc cyc--4 cyc--glyph">${['openai', 'gemini', 'google', 'perplexity'].map((g) => icon(g)).join('')}</span><span class="cyc cyc--4 cyc--word"><span>ChatGPT</span><span>Gemini</span><span>Google</span><span>Perplexity</span></span></span>`
  ].join('');

  const title = [
    w('Get'), w('found'), slot('answer', answer), w('in'), w('AI'), w('search.'),
    `<br class="br-d">`,
    w('Turn'), w('it'), slot('page', pageClick), w('into'), slot('lead', lead), w('sales.')
  ].join(' ');

  // The answer: three names and a reason for each. On day 45 your firm is one of them.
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
    `      <h1 class="hero__title" id="hero-title">${title}</h1>`,
    `      <p class="hero__lead">Organic lead generation for the AI search era, run by Humans and AI agents.</p>`,
    `      <div class="hero__ctas">`,
    `        <a class="btn btn--lg" href="/ai-check/" data-ai-check="hero">${icon('search', 'ico')}Run a free AI check</a>`,
    `        <a class="btn btn--lg btn--glass" href="#solutions">See the solutions</a>`,
    `      </div>`,
    `      <ul class="stats" aria-label="Results so far">`,
    ...STATS.map((s) => `        <li><b>${esc(s.value)}</b><span>${esc(s.label)}</span></li>`),
    `      </ul>`,
    `      <p class="hero__micro"><span><b>Free, 2 minutes.</b> No email needed.</span> <span>For AI agents: <button class="copy" type="button" data-copy="https://searchwin.ai/llms.txt" aria-label="Read searchwin.ai/llms.txt: copy the address"><span data-copy-label>Read searchwin.ai/llms.txt</span>${icon('copy')}</button></span></p>`,
    `    </div>`,
    ``,
    `    <!-- The same question on day 0 and on day 45, and what the answer led to -->`,
    `    <div class="wrap hero__demo">`,
    `      <figure class="win console" data-answer data-day="0">`,
    `        <div class="win__bar">`,
    `          ${dots}`,
    `          <p class="win__title">answer check · personal injury law · austin</p>`,
    `          <span class="seg" role="group" aria-label="Show the AI answer on"><button type="button" data-answer-day="0">Day 0</button><button type="button" data-answer-day="45">Day 45</button></span>`,
    `        </div>`,
    `        <div class="console__grid" aria-hidden="true">`,
    `          <div class="chat">`,
    `            <p class="chat__q">Who’s the best personal injury lawyer in Austin?</p>`,
    `            <div class="chat__a">`,
    `              <p class="chat__who">${icon('openai')}<b>ChatGPT</b><span class="lbl">answers</span></p>`,
    `              <p class="chat__lead">For personal injury cases in Austin, three firms stand out:</p>`,
    `              <div class="rank">`,
    `                <ol class="rank__nums"><li>1</li><li>2</li><li>3</li><li>–</li></ol>`,
    `                <ul class="rank__rows">`,
    row('', 0, 0, 'Northgate Injury Law', 'Trial-focused, 20+ years in Travis County'),
    row('', 1, 2, 'Reyes &amp; Park Law', 'Free consultation, Spanish spoken'),
    row('rank__out45', 2, 3, 'Barton Legal Group', 'No fee unless you win', tag('Not mentioned', 'no')),
    row('rank__you', 3, 1, 'Your firm', 'Clear case guide, strong reviews', tag('Not mentioned', 'no st--out') + tag('Recommended', 'ok st--in')),
    `                </ul>`,
    `              </div>`,
    `              <p class="chat__src"><span class="lbl">Sources</span><i>northgatelaw.com</i><i class="src-you">yourfirm.com/personal-injury-austin</i><i class="src-out">bartonlegal.com</i><i>Google reviews</i></p>`,
    `            </div>`,
    `          </div>`,
    `          <div class="trail">`,
    `            <p class="lbl">What this answer led to</p>`,
    ...step(0, 'eye', 'Named in the answer', 'Three other firms', 'Second of three', tag('No', 'no'), tag('Yes', 'ok')),
    `            <i class="link-v" style="--n:0"></i>`,
    ...step(1, 'cursor', 'Visit to your page', 'No page on this question', '/personal-injury-austin', tag('0', 'no'), tag('via ChatGPT', 'blue')),
    `            <i class="link-v" style="--n:1"></i>`,
    ...step(2, 'calendar', 'Case enquiry', 'None yet', 'Free consultation booked', tag('0', 'no'), tag('+1', 'ok')),
    `          </div>`,
    `        </div>`,
    `        <div class="ruler" aria-hidden="true"><span>Day 0</span><i class="ruler__track"><b></b></i><span>Day 45</span></div>`,
    `        <figcaption class="sr-only">Day 0: asked for the best personal injury lawyer in Austin, ChatGPT names three other firms and not yours, so there is no visit and no enquiry. Day 45: it names your firm second and recommends it, a visitor opens your personal injury page from ChatGPT, and a free consultation is booked.</figcaption>`,
    `      </figure>`,
    `    </div>`,
    `  </div>`,
    ``,
    `  <div class="strip" data-reveal>`,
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
    `      <h2 class="h-xl" id="problem-title">Buyers ask AI who to choose.<br class="br-d"> AI names three.</h2>`,
    `      <p class="lead">Not ten links to compare. A short list and a reason for each. The rest are never considered.</p>`,
    `    </header>`,
    `    <div class="shift">`,
    `      <figure class="cell cell--old" data-reveal aria-hidden="true">`,
    `        <p class="cell__cap"><span class="lbl">Before</span><b>Ten links to compare</b></p>`,
    `        <div class="serp">`,
    `          <p class="serp__q">${icon('search')}<span>best roofing company in denver</span></p>`,
    `          <ul>${hit()}${hit()}${hit()}${hit()}${hit()}${hit('is-cut')}</ul>`,
    `        </div>`,
    `        <p class="cell__foot"><span class="lbl">The buyer opens five tabs and compares</span></p>`,
    `      </figure>`,
    `      <figure class="cell cell--new" data-reveal aria-hidden="true">`,
    `        <p class="cell__cap"><span class="lbl">Now</span><b>One answer, three names</b></p>`,
    `        <div class="aio">`,
    `          <p class="aio__head">${icon('gemini')}<b>AI answer</b><span class="lbl">top of the page</span></p>`,
    `          <ol>`,
    `            <li><b>Summit Peak Roofing</b><span>Storm-damage specialists, 25-year warranty</span></li>`,
    `            <li><b>Front Range Roof Co.</b><span>Handles the insurance claim for you</span></li>`,
    `            <li><b>Mile High Exteriors</b><span>Free inspection within the week</span></li>`,
    `          </ol>`,
    `          <p class="aio__src"><span class="lbl">Read from</span><i>3 websites</i><i>2 review sites</i><i>1 directory</i></p>`,
    `        </div>`,
    `        <ul class="serp__under">${hit()}${hit('is-cut')}</ul>`,
    `        <p class="cell__foot"><span class="lbl">The buyer calls one of the three</span></p>`,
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
      `<div class="win">`,
      `  <div class="win__bar">${dots}<p class="win__title">buyer questions · by industry</p>${tag('Research agent', 'run')}</div>`,
      `  <div class="dtable dtable--q">`,
      `    <p class="dtable__head"><span>Question</span><span>Intent</span><span>AI names you</span><span>Plan</span></p>`,
      `    <ul>`,
      `      <li style="--r:0"><span>best personal injury lawyer austin</span>${tag('Ready to buy', 'ok')}<i class="yn">No</i>${tag('New page', 'blue')}</li>`,
      `      <li style="--r:1"><span>solar panels cost per kw phoenix</span>${tag('Ready to buy', 'ok')}<i class="yn">No</i>${tag('New page', 'blue')}</li>`,
      `      <li style="--r:2"><span>invisalign vs braces cost</span>${tag('Comparing', 'sky')}<i class="yn">No</i>${tag('New page', 'blue')}</li>`,
      `      <li style="--r:3"><span>hvac replacement near me</span>${tag('Ready to buy', 'ok')}<i class="yn yn--yes">Yes</i>${tag('Refresh')}</li>`,
      `      <li class="is-skip" style="--r:4"><span>what is a fiduciary advisor</span>${tag('Just reading')}<i class="yn">–</i>${tag('Skip', 'no')}</li>`,
      `    </ul>`,
      `  </div>`,
      `  <p class="win__foot"><span>4 of 5 go into the plan</span></p>`,
      `</div>`
    ]
  },
  {
    title: 'Content that sells',
    text: 'The answer first, the proof next to it. AI can quote it, and a buyer can decide on it.',
    points: ['Drafted by an agent from your fact base', 'Edited by a person, approved by you'],
    tone: 'dusk',
    shot: [
      `<div class="win">`,
      `  <div class="win__bar">${dots}<p class="win__url">${icon('lock')}yourbusiness.com/solar-installation-phoenix</p>${tag('Live', 'live')}</div>`,
      `  <div class="anat">`,
      `    <div class="anat__row" style="--r:0"><p class="anat__h">Solar panels in Phoenix: cost and payback</p></div>`,
      `    <div class="anat__row anat__row--hl" style="--r:1"><p class="anat__p">Most Phoenix homes need a 6 to 10 kW system. Here is what it costs after the federal tax credit, and how many years it takes to pay back.</p><em class="callout"><b>1</b>Answer first</em></div>`,
      `    <div class="anat__row" style="--r:2"><p class="anat__proof"><i>${icon('star')}380 reviews</i><i>NABCEP certified</i><i>25-year warranty</i></p><em class="callout"><b>2</b>Proof next to it</em></div>`,
      `    <div class="anat__row" style="--r:3"><p class="anat__cta"><span class="fbtn">Get a free quote</span><span class="flink">${icon('phone')}Call</span></p><em class="callout"><b>3</b>One next step</em></div>`,
      `  </div>`,
      `  <p class="chain" style="--r:4"><span>${sq('pen', 'blue')}Agent drafted</span><i class="link-h"></i><span>${sq('user', 'lav')}Editor checked</span><i class="link-h"></i><span>${sq('check', 'lime')}You approved</span></p>`,
      `  <p class="win__foot"><span>Quotable by AI, clear for a buyer</span></p>`,
      `</div>`
    ]
  },
  {
    title: 'Conversion on every page',
    text: 'Each page ends in a call, a form or a booking. Every lead is tracked to its page.',
    points: ['Click-to-call, a short form or a booking, in view on a phone', 'You see the page and the question behind each lead'],
    tone: 'mint',
    shot: [
      `<div class="stack">`,
      `  <div class="toast" style="--r:0">${sq('phone', 'teal')}<p><b>Call · 3 min 02 s</b><small>/hvac-replacement-denver · via Google AI</small></p>${tag('+1', 'ok')}</div>`,
      `  <div class="win msg" style="--r:1">`,
      `    <p class="msg__head"><span class="msg__ava">s</span><b>searchwin</b><em class="app">App</em><small>10:32</small></p>`,
      `    <p class="msg__title">${icon('calendar')}New consultation request</p>`,
      `    <dl class="kv">`,
      `      <dt>Page</dt><dd class="mono">/dental-implants-cost</dd>`,
      `      <dt>Source</dt><dd>${icon('openai')}ChatGPT</dd>`,
      `      <dt>Asked</dt><dd>“how much do dental implants cost in austin”</dd>`,
      `      <dt>Read before</dt><dd>Cost guide<i>→</i>Reviews<i>→</i>Booking</dd>`,
      `    </dl>`,
      `    <p class="msg__foot">${tag(`${icon('check')}Tracked to its page`, 'ok')}</p>`,
      `  </div>`,
      `  <div class="win tally" style="--r:2">`,
      `    <p class="tally__head"><span class="lbl">/roof-replacement-denver · this month</span><b>17 enquiries</b></p>`,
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
      `<div class="win">`,
      `  <div class="win__bar">${dots}<p class="win__title">re-check · 5 questions × 3 engines</p>${tag('Answer-check agent', 'run')}</div>`,
      `  <div class="matrix">`,
      `    <p class="matrix__head"><span></span><span class="lbl">Day 0</span><span class="lbl">Day 45</span></p>`,
      `    <p class="matrix__eng"><span class="lbl">Question</span><span>${icon('openai')}${icon('gemini')}${icon('google')}</span><span>${icon('openai')}${icon('gemini')}${icon('google')}</span></p>`,
      `    <ul>`,
      `      <li style="--r:0"><span>best personal injury lawyer austin</span>${engineCells('---')}${engineCells('rnn')}</li>`,
      `      <li style="--r:1"><span>best solar installer phoenix</span>${engineCells('---')}${engineCells('nr-')}</li>`,
      `      <li style="--r:2"><span>invisalign cost chicago</span>${engineCells('-n-')}${engineCells('nnn')}</li>`,
      `      <li style="--r:3"><span>best crm for a 20-person team</span>${engineCells('n--')}${engineCells('rn-')}</li>`,
      `      <li style="--r:4"><span>emergency hvac repair denver</span>${engineCells('---')}${engineCells('-n-')}</li>`,
      `    </ul>`,
      `    <p class="matrix__key"><span><i></i>Not mentioned</span><span><i class="on"></i>Named</span><span><i class="on rec"></i>Recommended first</span></p>`,
      `  </div>`,
      `  <p class="win__foot"><span>Named in <b>2</b> of 15 answers, then <b>11</b> of 15</span></p>`,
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
    `  <p class="vcard__bar"><span class="lbl">Day-45 report · law firm</span></p>`,
    `  <ul class="ba">`,
    `    <li><span>best personal injury lawyer austin</span>${tag('Recommended', 'ok')}</li>`,
    `    <li><span>car accident lawyer austin</span>${tag('Recommended', 'ok')}</li>`,
    `    <li><span>injury lawyer free consultation</span>${tag('Named', 'sky')}</li>`,
    `    <li class="is-wait"><span>truck accident attorney austin</span>${tag('Not yet', 'no')}</li>`,
    `  </ul>`,
    `  <p class="mini-ruler"><span>Day 0</span><i><b></b></i><span>Day 45</span></p>`,
    `</div>`
  ],
  monthly: [
    `<div class="vcard">`,
    `  <p class="vcard__bar"><span class="lbl">This month · HVAC company</span></p>`,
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
    `  <p class="vcard__bar"><span class="lbl">yoursolar.com/guides/</span></p>`,
    `  <ul class="hub">`,
    `    <li>${tag('Cost')}<span>Solar panels in Phoenix: cost and payback</span><b>7</b></li>`,
    `    <li>${tag('Location')}<span>Solar installer in Scottsdale</span><b>5</b></li>`,
    `    <li>${tag('Versus')}<span>Solar lease vs buy: which one pays more</span><b>4</b></li>`,
    `    <li>${tag('Service')}<span>Battery storage for solar homes</span><b>2</b></li>`,
    `  </ul>`,
    `  <p class="vcard__foot"><span>112 pages live</span><span>Enquiries this month</span></p>`,
    `</div>`
  ]
};
/** The small screen drawn for a solution: also used on the solution pages. */
export const solutionViz = (id) => SOLUTION_VIZ[id].join('\n');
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
    `        <div class="viz" aria-hidden="true">`,
    ind(SOLUTION_VIZ[s.id].join('\n'), 10),
    `        </div>`,
    `      </a>`
  ];
  return [
    `<section class="sec sec--block" id="solutions" aria-labelledby="solutions-title">`,
    `  <div class="block">`,
    `    <div class="wrap">`,
    `      <header class="head head--center" data-reveal>`,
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

/* ------------------------------------------------------------------ 7 · a service, not an agency */

const COMPARE = [
  ['Price', 'A quote after two or three calls', 'A starting price on the page, the final one in writing'],
  ['Content', 'Blog posts written for traffic', 'Pages that answer a buying question'],
  ['Reporting', 'A report the agency chooses', 'The same AI questions, before and after'],
  ['Contract', 'A 6–12 month contract', 'Cancel any month. You own everything'],
  ['You count', 'Rankings, traffic, “visibility”', 'Calls, forms, bookings and sales']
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

/* ------------------------------------------------------------------ the page */

function schema() {
  return ld([
    ORG,
    WEBSITE,
    { '@type': 'WebPage', '@id': `${SITE}/#page`, url: `${SITE}/`, name: HOME_TITLE, description: HOME_DESCRIPTION, isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': `${SITE}/#org` } },
    // No prices here: the homepage shows none. Each solution page carries its starting price.
    ...SOLUTIONS.map((s) => ({
      '@type': 'Service',
      '@id': `${SITE}${s.url}#service`,
      name: s.longName ? `${s.name}: ${s.longName.toLowerCase()}` : s.name,
      serviceType: 'Organic lead generation from AI search and Google',
      url: `${SITE}${s.url}`,
      provider: { '@id': `${SITE}/#org` },
      areaServed: ['US', 'GB', 'EU'],
      description: `${s.kind}. ${s.scope}. ${s.card.text}`
    })),
    faqSchema(FAQ, `${SITE}/#faq`)
  ]);
}

export function homePage() {
  return shell({
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: '/',
    og: 'Get found in AI search. Turn it into sales.',
    page: 'home',
    nav: null,
    source: 'scripts/lib/home-next.mjs, data/solutions.js, data/faq.js and data/clients.js',
    schema: schema(),
    main: [
      hero(), problem(), approach(), solutions(),
      clientsBlock(),
      how(),
      platformBlock({}),
      service(), who(),
      faqBlock({ list: FAQ }),
      finalCta({ title: 'See what AI says about your business.', location: 'final' })
    ].join('\n\n')
  });
}
