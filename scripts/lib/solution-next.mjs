// The three solution pages (/sprint/, /monthly/, /pages/), written whole from data/solutions.js.
// Each page: a gradient hero with the starting prices (the only prices on the site), then the sections the
// solution lists in `sections`, each drawn as a product screen, then the FAQ and the closing block.
// Screens with invented names or numbers are marked data-mock and say "Illustrative example".

import { SITE, AUDIENCES, CURRENCIES, DEFAULT_CURRENCY } from '../../data/solutions.js';
import { esc, icon, ind, pad2, price, lower, offersOf, startUrl, unitWords, ld, ORG, WEBSITE, faqSchema } from './shared.mjs';
import { allCurrencies } from '../../data/solutions.js';
import { NOTE, arrow, dots, sq, tag, eyebrow, Q, shell, finalCta, platformBlock, faqBlock, quoteScreen } from './next-shell.mjs';
import { solutionViz } from './home-next.mjs';

/* ------------------------------------------------------------------ pieces */

const head = ({ n, label, id, title, lead, center = true }) => [
  `<header class="head${center ? ' head--center' : ''}" data-reveal>`,
  `  ${eyebrow(n, label)}`,
  `  <h2 class="h-lg" id="${id}-title">${esc(title)}</h2>`,
  ...(lead ? [`  <p class="lead">${esc(lead)}</p>`] : []),
  `</header>`
].join('\n');

/** A section on the page background, or on an inset panel ("block"). */
function section(kind, id, inner) {
  if (kind === 'block') {
    return [`<section class="sec sec--block" id="${id}" aria-labelledby="${id}-title">`, `  <div class="block">`, `    <div class="wrap">`, ind(inner, 6), `    </div>`, `  </div>`, `</section>`].join('\n');
  }
  return [`<section class="sec" id="${id}" aria-labelledby="${id}-title">`, `  <div class="wrap">`, ind(inner, 4), `  </div>`, `</section>`].join('\n');
}

function curSwitch() {
  return [
    `<div class="curswitch" role="group" aria-label="Currency">`,
    ...CURRENCIES.map((c) => `  <button type="button" data-cur-btn="${c.id}" aria-pressed="${c.id === DEFAULT_CURRENCY}">${c.symbol} ${c.code}<span class="sr-only">, ${esc(c.name)}</span></button>`),
    `</div>`
  ].join('\n');
}

/* ------------------------------------------------------------------ hero: the starting prices */

const AUD_ICON = { local: 'map', national: 'grid' };

function planCard(s, o, single) {
  const a = o.audience ? AUDIENCES[o.audience] : null;
  const top = [
    `<p class="plan__price"><span class="plan__from">from</span>${price(o.from)}<span class="plan__unit">${esc(s.unit)}</span></p>`,
    `<a class="btn btn--block" href="${startUrl(o.id)}" data-plan-cta="${o.id}">Get a fixed quote${arrow}</a>`,
    `<p class="plan__note">${esc(s.billing)}</p>`
  ];
  const list = [
    `<p class="lbl">${a ? 'The starting price covers' : 'Included from the start'}</p>`,
    `<ul class="checks">`,
    ...o.covers.map((x) => `  <li>${icon('check')}${esc(x)}</li>`),
    `</ul>`
  ];
  return [
    `<article class="plan${single ? ' plan--wide' : ''}" data-plan="${o.id}">`,
    `  <header class="plan__head">`,
    `    ${sq(a ? AUD_ICON[o.audience] : 'layers', a ? (o.audience === 'local' ? 'sky' : 'lav') : 'peach')}`,
    `    <h2 class="plan__name">${esc(a ? a.label : s.longName)}</h2>`,
    `    <p class="plan__who">${esc(a ? a.who : `${s.scope}.`)}</p>`,
    `  </header>`,
    ...(single
      ? [`  <div class="plan__cols">`, `    <div class="plan__main">`, ind(top.join('\n'), 6), `    </div>`, `    <div class="plan__list">`, ind(list.join('\n'), 6), `    </div>`, `  </div>`]
      : [ind(top.join('\n'), 2), `  <div class="plan__list">`, ind(list.join('\n'), 4), `  </div>`]),
    `</article>`
  ].join('\n');
}

function hero(s) {
  const offers = offersOf(s);
  const [name, ...rest] = s.hero.kicker.split(' · ');
  return [
    `<section class="phero" id="top" aria-labelledby="hero-title">`,
    `  <div class="phero__panel">`,
    `    <div class="wash" aria-hidden="true"><i></i><i></i><i></i></div>`,
    `    <div class="wrap">`,
    `      <div class="phero__head">`,
    `        <p class="pill pill--static"><span class="pill__tag">${esc(name)}</span><span class="pill__text">${esc(rest.join(' · '))}</span></p>`,
    `        <h1 class="phero__title" id="hero-title">${esc(s.hero.title)}</h1>`,
    `        <p class="hero__lead">${esc(s.hero.lead)}</p>`,
    `      </div>`,
    `      <div class="phero__bar">`,
    `        <p class="phero__scope">${icon('check')}${esc(s.scope)}</p>`,
    ind(curSwitch(), 8),
    `      </div>`,
    `      <div class="plans plans--${offers.length}" id="price">`,
    ind(offers.map((o) => planCard(s, o, offers.length === 1)).join('\n'), 8),
    `      </div>`,
    `      <div class="phero__foot">`,
    `        <p>${esc(s.priceNote)}</p>`,
    `        <a href="/ai-check/" data-ai-check="hero">Not sure yet? Run a free AI check${arrow}</a>`,
    `      </div>`,
    ...(s.rule ? [`      <p class="phero__rule">${icon('calendar')}${esc(s.rule)}</p>`] : []),
    `    </div>`,
    `  </div>`,
    `</section>`
  ].join('\n');
}

/* ------------------------------------------------------------------ sections */

// The small artifact under each step of "what it does" / "one loop, every month"
const engineRow = (cells) => `<span class="art art--eng"><i>${icon('openai')}${icon('gemini')}${icon('google')}</i><b>${cells.split('').map((c) => `<em${c === 'n' ? ' class="on"' : ''}></em>`).join('')}</b></span>`;
const MODEL_ART = {
  sprint: [
    `<span class="art art--code"><i><b>robots.txt</b>${tag('AI crawlers in', 'ok')}</i><i><b>schema</b>${tag('Dentist', 'sky')}</i><i><b>name · address · phone</b>${tag('Same everywhere', 'ok')}</i></span>`,
    `<span class="art art--src"><i>${icon('check')}Business profile</i><i>${icon('check')}Review site</i><i>${icon('check')}Local directory</i><i class="off">${icon('plus')}Industry mention</i></span>`,
    `<span class="art art--rank"><i><b>1</b>Northwind Dental</i><i class="you"><b>2</b>Your business</i><i><b>3</b>Globex Dental Studio</i></span>`,
    `<span class="art art--act"><i>${icon('phone')}Call</i><i class="on">${icon('calendar')}Book</i><i>${icon('form')}Form</i><em>Tracked</em></span>`
  ],
  monthly: [
    engineRow('nnn'),
    `<span class="art art--page"><i class="h"></i><i></i><i></i><i class="s"></i>${tag('New page', 'blue')}</span>`,
    `<span class="art art--stars"><i>${icon('star').repeat(5)}</i><em>${icon('pen')}Reply drafted</em></span>`,
    `<span class="art art--bars"><i style="--v:30"></i><i style="--v:48"></i><i style="--v:62"></i><i style="--v:84" class="on"></i></span>`
  ]
};
const MODEL_ICON = { sprint: ['eye', 'link', 'star', 'bolt'], monthly: ['loop', 'pen', 'star', 'chart'] };

function model(s, n, kind) {
  return section(kind, 'what', [
    head({ n, label: s.id === 'monthly' ? 'The loop' : 'What it does', id: 'what', title: s.model.title }),
    `<ol class="rail rail--4${s.id === 'monthly' ? ' rail--loop' : ''}" data-rail>`,
    ...s.model.steps.flatMap((st, k) => [
      `  <li class="rail__step" style="--n:${k}">`,
      `    <p class="rail__top">${sq(MODEL_ICON[s.id][k], k === 0 ? 'ink' : 'blue')}<span class="rail__n">${pad2(k + 1)}</span></p>`,
      `    <h3 class="h-sm">${esc(st.name)}</h3>`,
      `    <p class="rail__text">${esc(st.text)}</p>`,
      `    <p class="rail__art" aria-hidden="true">${MODEL_ART[s.id][k]}</p>`,
      `  </li>`
    ]),
    `</ol>`,
    ...(s.id === 'monthly' ? [`<p class="rail__again" data-reveal>${icon('loop')}Then again next month, with the questions you are not winning yet.</p>`] : [])
  ].join('\n'));
}

// Where each step of a timeline sits on its scale, and the scale itself
const GANTT = {
  sprint: { title: 'sprint plan · 45 days', span: 45, cols: 9, scale: [[0, 'Day 0'], [15, 'Day 15'], [30, 'Day 30'], [45, 'Day 45']], at: [[0, 0], [1, 10], [11, 30], [31, 44], [45, 45]] },
  monthly: { title: 'one month', span: 4, cols: 4, scale: [[0, 'Week 1'], [1, 'Week 2'], [2, 'Week 3'], [3, 'Week 4']], at: [[0, 1], [1, 3], [3, 4]] },
  pages: { title: 'first six months', span: 6, cols: 6, scale: [[0, 'Month 1'], [1, 'Month 2'], [2, 'Month 3'], [3, 'Month 4'], [4, 'Month 5'], [5, 'Month 6']], at: [[0, 0.25], [0.25, 1], [1, 2], [2, 4], [3, 6]] }
};

function timeline(s, n, kind) {
  const g = GANTT[s.id];
  const pct = (v) => `${+(v / g.span * 100).toFixed(3)}%`;
  return section(kind, 'timeline', [
    head({ n, label: 'Timeline', id: 'timeline', title: s.timeline.title }),
    `<div class="win gantt${g.span === 45 ? '' : ' gantt--weeks'}" style="--cols:${g.cols}" data-reveal>`,
    `  <div class="win__bar">${dots}<p class="win__title">${esc(g.title)}</p>${tag(s.id === 'sprint' ? 'Fixed scope' : 'Every month', 'ok')}</div>`,
    `  <div class="gantt__scale" aria-hidden="true"><span></span><span class="gantt__ticks">${g.scale.map(([v, l]) => `<i style="left:${pct(v)}">${l}</i>`).join('')}</span></div>`,
    `  <ol class="gantt__rows">`,
    ...s.timeline.steps.map((st, k) => {
      const [a, b] = g.at[k];
      const mark = a === b ? `<i class="gantt__mile" style="left:${pct(a)}"></i>` : `<i class="gantt__bar${b >= g.span && s.id === 'pages' ? ' is-open' : ''}" style="left:${pct(a)};width:${pct(b - a)};--k:${k}"></i>`;
      return `    <li><div class="gantt__label"><p class="lbl">${esc(st.when)}</p><h3>${esc(st.title)}</h3><p>${esc(st.text)}</p></div><div class="gantt__track" aria-hidden="true">${mark}</div></li>`;
    }),
    `  </ol>`,
    `</div>`,
    ...(s.excluded ? [`<p class="excluded" data-reveal><b>Not included:</b> ${s.excluded.map((x) => esc(lower(x))).join(', ')}.</p>`] : [])
  ].join('\n'));
}

// The day-45 report of the sprint. Every number in it is made up and says so.
const REPORT = [
  ['best dentist for implants in Austin', 'openai', 'ChatGPT', 'Not mentioned', '#2'],
  ['cosmetic dentist near Austin for veneers', 'google', 'Google AI Overviews', '#5', '#2'],
  ['emergency dentist in Austin open now', 'google', 'Google AI Mode', 'Not mentioned', '#3'],
  ['best dentist for implants in Austin', 'gemini', 'Gemini', 'Not mentioned', 'Not mentioned']
];
const pos = (v, day45) => (/^Not/.test(v) ? tag(v, 'no') : tag(v, day45 ? 'ok' : ''));

function sample(s, n, kind) {
  return section(kind, 'sample-report', [
    head({ n, label: 'Day 45', id: 'sample-report', title: s.sample.title, lead: s.sample.lead }),
    `<div class="report">`,
    `  <div class="win report__main" data-mock data-reveal>`,
    `    <div class="win__bar">${dots}<p class="win__title">day-45 report · same question, same engine</p>${NOTE}</div>`,
    `    <table class="rtable">`,
    `      <caption class="sr-only">The same AI questions on day 0 and day 45 (illustrative example)</caption>`,
    `      <thead><tr><th scope="col">Question</th><th scope="col">Engine</th><th scope="col">Day 0</th><th scope="col">Day 45</th></tr></thead>`,
    `      <tbody>`,
    ...REPORT.map(([q, ico, eng, d0, d45], k) => `        <tr style="--r:${k}"><td>${esc(q)}</td><td><span class="rtable__eng">${icon(ico)}${esc(eng)}</span></td><td>${pos(d0, false)}</td><td>${pos(d45, true)}</td></tr>`),
    `      </tbody>`,
    `    </table>`,
    `  </div>`,
    `  <div class="win report__side" data-mock data-reveal>`,
    `    <div class="win__bar">${dots}<p class="win__title">leads · days 31–45</p>${NOTE}</div>`,
    `    <ul class="leadnums">`,
    `      <li>${sq('phone', 'teal')}<span>Calls</span><b>14</b><em style="--v:14"></em></li>`,
    `      <li>${sq('form', 'lav')}<span>Contact forms</span><b>6</b><em style="--v:6"></em></li>`,
    `      <li>${sq('calendar', 'lime')}<span>Bookings</span><b>3</b><em style="--v:3"></em></li>`,
    `    </ul>`,
    `    <p class="win__foot"><span>Each one tracked to its page</span></p>`,
    `  </div>`,
    `</div>`,
    `<p class="excluded" data-reveal>Not every question moves. The report shows the ones that didn’t, and what we’d try next.</p>`
  ].join('\n'));
}

const VS_TONE = ['dusk', 'peach'];
function versus(s, n, kind) {
  const v = s.versus;
  return section(kind, 'versus', [
    head({ n, label: 'Compare', id: 'versus', title: v.title, lead: v.lead }),
    `<div class="sols sols--2">`,
    ...v.columns.flatMap((c, k) => {
      const id = c.url.replace(/\//g, '');
      const self = c.url === s.url;
      const open = self ? `<div class="sol sol--${VS_TONE[k]} sol--static" data-reveal>` : `<a class="sol sol--${VS_TONE[k]}" href="${c.url}" data-solution="${id}" data-reveal>`;
      return [
        `  ${open}`,
        `    <div class="sol__top">`,
        `      <p class="sol__kind"><b>${pad2(k + 1)}</b>${esc(c.tag)}${self ? ' · this page' : ''}</p>`,
        `      <h3 class="h-md">${esc(c.title)}</h3>`,
        `      <ul class="sol__points">${c.items.map((x) => `<li>${sq('check', VS_TONE[k])}${esc(x)}</li>`).join('')}</ul>`,
        `      <p class="sol__foot">${esc(c.foot)}</p>`,
        ...(self ? [] : [`      <span class="more">See ${esc(c.tag)}${arrow}</span>`]),
        `    </div>`,
        `    <div class="viz" data-mock aria-hidden="true">`,
        ind(solutionViz(id), 6),
        `    </div>`,
        `  ${self ? '</div>' : '</a>'}`
      ];
    }),
    `</div>`
  ].join('\n'));
}

// Pages: buyers ask more than a site answers
const QUESTIONS = [
  ['best dentist in austin for implants', true],
  ['dental implants cost austin', false],
  ['implants vs bridges', false],
  ['all-on-4 dentist near me', true],
  ['emergency dentist round rock open now', false],
  ['alternatives to dentures', false],
  ['how long do implants last', false],
  ['dentist that takes payment plans austin', false]
];
const WHY_ICON = ['search', 'eye', 'bolt'];

function why(s, n, kind) {
  return section(kind, 'why', [
    `<div class="split">`,
    `  <div class="split__text">`,
    ind(head({ n, label: 'Why pages', id: 'why', title: s.why.title, center: false }), 4),
    `    <ul class="cards" data-reveal>`,
    ...s.why.cards.map((c, k) => `      <li class="cardx">${sq(WHY_ICON[k], ['sky', 'lav', 'lime'][k])}<div><h3 class="h-sm">${esc(c.title)}</h3><p>${esc(c.text)}</p></div></li>`),
    `    </ul>`,
    `  </div>`,
    `  <div class="stage stage--static" data-tone="sky" data-reveal aria-hidden="true">`,
    `    <div class="stage__bg"><i class="tone tone--sky"></i></div>`,
    `    <div class="shot is-on">`,
    `      <div class="win" data-mock>`,
    `        <div class="win__bar">${dots}<p class="win__title">questions buyers ask · implants · austin</p>${tag('Research agent', 'run')}</div>`,
    `        <div class="dtable dtable--why">`,
    `          <p class="dtable__head"><span>Question</span><span>Your site</span></p>`,
    `          <ul>`,
    ...QUESTIONS.map(([q, yes], k) => `            <li style="--r:${k}"><span>${q}</span>${yes ? `<i class="yn yn--yes">Answered</i>` : `<i class="yn">No page</i>`}</li>`),
    `          </ul>`,
    `        </div>`,
    `        <p class="win__foot"><span>Your site answers <b>2</b> of 8</span>${NOTE}</p>`,
    `      </div>`,
    `    </div>`,
    `  </div>`,
    `</div>`
  ].join('\n'));
}

const STEP_ICON = ['layers', 'search', 'pen', 'doc', 'link', 'chart'];
const STEP_WHO = ['Context agent', 'Research agent', 'Agent drafts, editor checks', 'Published on your domain', 'Authority agent', 'Conversion agent'];

function steps(s, n, kind) {
  return section(kind, 'how', [
    `<div class="split split--how">`,
    `  <div class="split__text">`,
    ind(head({ n, label: 'How it works', id: 'how', title: s.steps.title, lead: 'Six steps, run by agents and checked by people. You approve every page.', center: false }), 4),
    `  </div>`,
    `  <div class="win flow" data-reveal>`,
    `    <div class="win__bar">${dots}<p class="win__title">workflow · pages</p>${tag('Runs every month', 'live')}</div>`,
    `    <ol class="flow__steps">`,
    ...s.steps.items.flatMap((it, k) => [
      ...(k ? [`      <li class="flow__link" aria-hidden="true"><i class="link-v"></i></li>`] : []),
      `      <li class="node flow__node" style="--n:${k}">${sq(STEP_ICON[k], k === 2 ? 'lav' : 'blue')}<p class="node__t"><b>${esc(it.title)}</b><small>${esc(it.text)}</small></p><span class="node__st">${tag(STEP_WHO[k])}</span></li>`
    ]),
    `    </ol>`,
    `  </div>`,
    `</div>`
  ].join('\n'));
}

const FORMAT_ICON = ['doc', 'map', 'scale', 'swap', 'tag', 'grid', 'help', 'image'];
const FORMAT_URL = ['/guides/dental-implants', '/guides/emergency-dentist-round-rock', '/guides/implants-vs-bridges', '/guides/alternatives-to-dentures', '/guides/dental-implants-cost', '/guides/cosmetic-dentistry', '/guides/how-long-do-implants-last', '/guides/implant-options-compared'];

function formats(s, n, kind) {
  return section(kind, 'formats', [
    head({ n, label: 'Formats', id: 'formats', title: s.formats.title, lead: 'Examples are for a dental clinic in Austin.' }),
    `<ul class="formats">`,
    ...s.formats.items.map((f, k) => `  <li class="format" data-reveal>${sq(FORMAT_ICON[k], ['sky', 'lav', 'peach', 'teal'][k % 4])}<h3 class="h-sm">${esc(f.title)}</h3><p>${esc(f.text)}</p><span class="format__url">${FORMAT_URL[k]}</span></li>`),
    `</ul>`
  ].join('\n'));
}

function anatomy(s, n, kind) {
  const c = (k) => `<b class="pin">${k}</b>`;
  return section(kind, 'anatomy', [
    `<div class="split split--flip">`,
    `  <div class="stage stage--static" data-tone="peach" data-reveal aria-hidden="true">`,
    `    <div class="stage__bg"><i class="tone tone--peach"></i></div>`,
    `    <div class="shot is-on">`,
    `      <div class="win page" data-mock>`,
    `        <div class="win__bar">${dots}<p class="win__url">${icon('lock')}yourbusiness.com/guides/dental-implants-austin</p>${NOTE}</div>`,
    `        <div class="page__body">`,
    `          <p class="page__h">Dental implants in Austin: cost, options and how to choose</p>`,
    `          <div class="page__row page__row--hl">${c(1)}<p>Most patients choose between a single implant, a bridge and All-on-4. Here is what each one involves, and who it suits.</p></div>`,
    `          <div class="page__row">${c(2)}<p class="page__chips"><i>${icon('star')}4.9 from patients</i><i>Licensed clinic</i><i>Before and after</i></p></div>`,
    `          <div class="page__row">${c(3)}<p class="page__offer"><b>What’s included</b><span>Consultation, scan, implant, crown</span><span>Price range by option</span></p></div>`,
    `          <div class="page__row">${c(4)}<p class="page__cta"><span class="fbtn">Book a consultation</span><span class="flink">${icon('phone')}Call the clinic</span></p></div>`,
    `          <div class="page__row">${c(5)}<p class="page__chips page__chips--code"><i>schema: Dentist</i><i>FAQ</i><i>H2 · H3</i><i>6 internal links</i></p></div>`,
    `          <div class="page__row">${c(6)}<p class="page__track">${sq('check', 'lime')}Enquiry tracked to this page</p></div>`,
    `        </div>`,
    `      </div>`,
    `    </div>`,
    `  </div>`,
    `  <div class="split__text">`,
    ind(head({ n, label: 'Every page', id: 'anatomy', title: s.anatomy.title, center: false }), 4),
    `    <ol class="pins" data-reveal>`,
    ...s.anatomy.items.map((it, k) => `      <li><b class="pin">${k + 1}</b><div><h3 class="h-sm">${esc(it.title)}</h3><p>${esc(it.text)}</p></div></li>`),
    `    </ol>`,
    `  </div>`,
    `</div>`
  ].join('\n'));
}

const FEATURE_ART = [
  `<span class="art art--list"><i>${tag('Cost')}Implants in Austin: cost</i><i>${tag('Versus')}Implants vs bridges</i><i>${tag('Location')}Dentist in Round Rock</i></span>`,
  `<span class="art art--leads"><i>${icon('phone')}Call${tag('New', 'ok')}</i><i>${icon('calendar')}Booking${tag('New', 'ok')}</i><i>${icon('form')}Form${tag('Replied')}</i></span>`,
  `<span class="art art--path"><i>Cost guide</i><b></b><i>Reviews</i><b></b><i class="on">Booking</i></span>`,
  `<span class="art art--spam"><i>${icon('x')}“SEO services, cheap”${tag('Blocked', 'no')}</i><i>${icon('check')}“Need an implant consult”${tag('Delivered', 'ok')}</i></span>`,
  `<span class="art art--links"><i>${icon('link')}Local news site</i><i>${icon('link')}Industry directory</i><i>${icon('link')}Partner clinic</i></span>`,
  `<span class="art art--bars"><i style="--v:34"></i><i style="--v:52"></i><i style="--v:46"></i><i style="--v:70"></i><i style="--v:88" class="on"></i></span>`
];
const FEATURE_ICON = ['layers', 'phone', 'swap', 'shield', 'link', 'chart'];

function features(s, n, kind) {
  return section(kind, 'features', [
    head({ n, label: 'Included', id: 'features', title: s.features.title }),
    `<ul class="feats">`,
    ...s.features.items.map((f, k) => `  <li class="feat" data-reveal><p class="feat__art" aria-hidden="true">${FEATURE_ART[k]}</p><p class="feat__t">${sq(FEATURE_ICON[k], 'blue')}<b class="h-sm">${esc(f.title)}</b></p><p>${esc(f.text)}</p></li>`),
    `</ul>`
  ].join('\n'));
}

const team = (s, n) => platformBlock({ n, id: 'team', title: 'People + AI agents', lead: 'Agents do the volume. People make the calls. You approve every page.' });

const RENDER = { model, timeline, sample, versus, team, why, steps, formats, anatomy, features };

// The background each section sits on, page by page: the page itself or an inset panel
const KIND = {
  sprint: { model: 'plain', timeline: 'block', sample: 'plain' },
  monthly: { model: 'plain', timeline: 'block', versus: 'plain' },
  pages: { why: 'plain', steps: 'block', formats: 'plain', anatomy: 'plain', features: 'block', timeline: 'plain' }
};

/* ------------------------------------------------------------------ the page */

function schema(s) {
  const url = `${SITE}${s.url}`;
  return ld([
    ORG,
    WEBSITE,
    { '@type': 'WebPage', '@id': `${url}#page`, url, name: s.meta.title, description: s.meta.description, isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': `${url}#service` } },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'searchwin.ai', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: s.name, item: url }
      ]
    },
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: s.longName ? `${s.name}: ${s.longName.toLowerCase()}` : s.name,
      serviceType: 'Organic lead generation from AI search and Google',
      url,
      provider: { '@id': `${SITE}/#org` },
      areaServed: ['US', 'GB', 'EU'],
      description: s.hero.lead,
      offers: offersOf(s).map((o) => ({
        '@type': 'Offer',
        name: o.name,
        url: `${SITE}/start/?plan=${o.id}`,
        description: `From ${allCurrencies(o)} ${unitWords(s)}. ${o.audience ? 'Starting scope' : 'Included'}: ${o.covers.join('; ')}.`,
        priceSpecification: CURRENCIES.map((c) => ({
          '@type': 'UnitPriceSpecification',
          minPrice: o.from[c.id],
          priceCurrency: c.code,
          ...(s.schemaUnit ? { unitCode: s.schemaUnit, unitText: 'month' } : {})
        }))
      }))
    },
    faqSchema(s.faq, `${url}#faq`)
  ]);
}

export function solutionPage(s) {
  const first = offersOf(s)[0];
  let n = 0;
  const sections = s.sections.map((name) => {
    n += 1;
    if (name === 'faq') return faqBlock({ n, list: s.faq });
    return RENDER[name](s, n, (KIND[s.id] || {})[name] || 'plain');
  });
  return shell({
    title: s.meta.title,
    description: s.meta.description,
    url: s.url,
    og: s.meta.og,
    page: s.id,
    nav: s.id,
    source: 'data/solutions.js',
    schema: schema(s),
    main: [
      hero(s),
      ...sections,
      finalCta({ title: 'Get your scope and a fixed price in writing.', text: 'Nothing is charged until you approve it. Not sure yet? Start with the free check.', location: 'final', quote: first.id, screen: quoteScreen(s) })
    ].join('\n\n')
  });
}
