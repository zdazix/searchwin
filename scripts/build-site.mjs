// Writes every generated file of the site:
//
//   index.html          blocks between <!-- build:NAME --> markers: head script, JSON-LD, icon sprite, nav,
//                       the solution tiles, the Pages block, the team (AI agents and people), FAQ, footer
//   sprint/, monthly/, pages/     the three solution pages, written whole (data/solutions.js)
//   blog/               the hub, Insights (content/insights/*.md) and Success stories (data/stories.js),
//                       written whole by scripts/lib/blog.mjs, plus blog/feed.xml
//   llms.txt            the solutions block and the blog block
//   sitemap.xml         the blog block
//   start/index.html    the plan list of the order form and its data
//
// Everything outside the markers on the homepage, llms.txt, sitemap.xml and /start/ is written by hand.
// The look is in assets/css/site.css: short headlines, pill buttons, flat cards, dark and cream sections.
//
//   npm run build:home                     rewrite the files
//   node scripts/build-site.mjs --check    exit 1 if a file is out of date (the tests run this)

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SITE, SOLUTIONS, AUDIENCES, CURRENCIES, DEFAULT_CURRENCY, AGENTS, PEOPLE, TEAM_BENEFITS,
  allOffers, fromPrice, allCurrencies
} from '../data/solutions.js';
import { FAQ } from '../data/faq.js';
import {
  root, esc, icon, ind, offersOf, startUrl, unitWords, lower, price,
  navBlock, footerBlock, headScriptBlock, spriteBlock, faqItems, faqSchema, ld, ORG, WEBSITE, pageShell, ctaBlock
} from './lib/shared.mjs';
import { renderBlog, sitemapBlock, llmsBlogBlock } from './lib/blog.mjs';
import { homeNextPage, PREVIEW_FILE } from './lib/home-next.mjs';

/* ---------------------------------------------------------------- homepage blocks */

const HOME_TITLE = 'Organic Lead Generation for the AI Search Era | searchwin.ai';
const HOME_DESCRIPTION = 'A human + AI agents platform that gets your business found on high-intent questions in ChatGPT, Gemini and Google, and turns those visits into calls, forms and bookings.';

function homeSchemaBlock() {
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

// The small interface drawn inside each solution tile on the homepage
const TILE = {
  sprint: {
    tone: 'lime',
    pic: [
      `<div class="ui">`,
      `  <p class="ui__head"><span>“best dentist in Austin for implants”</span><span class="illus">Illustrative example</span></p>`,
      `  <p class="ui__row ui__row--dim"><span>Day 0</span><span class="ui__tag ui__tag--out">Not mentioned</span></p>`,
      `  <p class="ui__row"><b>Day 45</b><span class="ui__tag">Recommended</span></p>`,
      `</div>`
    ]
  },
  monthly: {
    tone: 'sand',
    pic: [
      `<div class="ui">`,
      `  <p class="ui__head"><span>This month</span></p>`,
      `  <p class="ui__row"><span>Questions re-checked</span>${icon('check', 'ui__check')}</p>`,
      `  <p class="ui__row"><span>New page published</span>${icon('check', 'ui__check')}</p>`,
      `  <p class="ui__row"><span>Leads report sent</span>${icon('check', 'ui__check')}</p>`,
      `</div>`
    ]
  }
};

// The two solutions for "your website and the outside sources AI reads"; Pages has its own section.
function homeSolutionsBlock() {
  return SOLUTIONS.filter((s) => s.id !== 'pages').map((s) => [
    `<article class="tile" data-reveal>`,
    `  <div class="tile__pic tile__pic--${TILE[s.id].tone}" aria-hidden="true">`,
    ind(TILE[s.id].pic.join('\n'), 4),
    `  </div>`,
    `  <div class="tile__body">`,
    `    <p class="tile__kind">${esc(s.kind)}</p>`,
    `    <h3 class="t-h5">${esc(s.name)}</h3>`,
    `    <p>${esc(s.card.text)}</p>`,
    `    <a class="textlink" href="${s.url}" data-solution="${s.id}">${esc(s.card.cta)}${icon('arrow')}</a>`,
    `  </div>`,
    `</article>`
  ].join('\n')).join('\n');
}

function homePagesCardBlock() {
  const s = SOLUTIONS.find((x) => x.id === 'pages');
  return [
    `<p class="t-b1" data-reveal>${esc(s.card.text)}</p>`,
    `<ul class="points">`,
    ...s.card.points.map((x) => `  <li data-reveal><h3 class="t-h6">${esc(x)}</h3></li>`),
    `</ul>`,
    `<a class="btn btn--primary" href="${s.url}" data-solution="${s.id}" data-reveal>${esc(s.card.cta)}</a>`
  ].join('\n');
}

function teamBlock() {
  return [
    `<div class="team">`,
    `  <div class="team__col" data-reveal>`,
    `    <h3 class="team__label t-h6">${icon('spark')}AI agents do the volume</h3>`,
    `    <ul class="team__list">`,
    ...AGENTS.map((a) => `      <li><b>${esc(a.name)}</b><span>${esc(a.text)}</span></li>`),
    `    </ul>`,
    `  </div>`,
    `  <div class="team__col team__col--people" data-reveal>`,
    `    <h3 class="team__label t-h6">${icon('user')}People make the calls</h3>`,
    `    <ul class="team__list">`,
    ...PEOPLE.map((p) => `      <li><b>${esc(p.name)}</b><span>${esc(p.text)}</span></li>`),
    `    </ul>`,
    `  </div>`,
    `</div>`
  ].join('\n');
}

const homeBenefitsBlock = () => [
  `<ul class="cards">`,
  ...TEAM_BENEFITS.map((b) => `  <li class="card" data-reveal><h3 class="t-h6">${esc(b.title)}</h3><p>${esc(b.text)}</p></li>`),
  `</ul>`
].join('\n');

/* ---------------------------------------------------------------- solution pages */

function section(theme, id, inner) {
  const cls = ['sec', theme.includes('dark') ? 'sec--dark' : '', theme.includes('tight') ? 'sec--tight' : ''].filter(Boolean).join(' ');
  return [`<section class="${cls}" id="${id}" aria-labelledby="${id}-title">`, `  <div class="wrap">`, ind(inner, 4), `  </div>`, `</section>`].join('\n');
}

const head = (id, title, lead) => [
  `<header class="sec__head">`,
  `  <h2 class="t-h2" id="${id}-title" data-reveal>${esc(title)}</h2>`,
  ...(lead ? [`  <p class="t-b1" data-reveal>${esc(lead)}</p>`] : []),
  `</header>`
].join('\n');

function curSwitch() {
  return [
    `<div class="curswitch" role="group" aria-label="Currency">`,
    ...CURRENCIES.map((c) => `  <button type="button" class="curswitch__btn" data-cur-btn="${c.id}" aria-pressed="${c.id === DEFAULT_CURRENCY}">${c.symbol} ${c.code}<span class="sr-only">, ${esc(c.name)}</span></button>`),
    `</div>`
  ].join('\n');
}

/** The starting price of a plan: a coloured head, the price, the button and what the price covers. */
function planCard(s, o, single) {
  const a = o.audience ? AUDIENCES[o.audience] : null;
  const top = [
    `<p class="plan__price"><span class="plan__from">from</span>${price(o.from)}<span class="plan__unit">${esc(s.unit)}</span></p>`,
    `<a class="btn btn--dark" href="${startUrl(o.id)}" data-plan-cta="${o.id}">Get a fixed quote</a>`,
    `<p class="plan__note">${esc(s.billing)}</p>`
  ];
  const list = [
    `<div>`,
    `  <p class="plan__label">${a ? 'The starting price covers' : 'Included from the start'}</p>`,
    `  <ul class="checks">`,
    ...o.covers.map((x) => `    <li>${icon('check')}${esc(x)}</li>`),
    `  </ul>`,
    `</div>`
  ];
  return [
    `<article class="plan" data-plan="${o.id}">`,
    `  <header class="plan__head">`,
    `    <h2 class="t-h6">${esc(a ? a.label : s.longName)}</h2>`,
    `    <p>${esc(a ? a.who : s.scope + '.')}</p>`,
    `  </header>`,
    `  <div class="plan__body">`,
    ...(single ? [`    <div class="plan__main">`, ind(top.join('\n'), 6), `    </div>`] : [ind(top.join('\n'), 4)]),
    ind(list.join('\n'), 4),
    `  </div>`,
    `</article>`
  ].join('\n');
}

function heroSection(s) {
  const offers = offersOf(s);
  return [
    `<section class="phero" id="top" aria-labelledby="hero-title">`,
    `  <div class="wrap">`,
    `    <div class="phero__head">`,
    `      <div class="phero__text">`,
    `        <p class="kicker">${esc(s.hero.kicker)}</p>`,
    `        <h1 class="t-h1" id="hero-title">${esc(s.hero.title)}</h1>`,
    `        <p class="t-b1">${esc(s.hero.lead)}</p>`,
    `      </div>`,
    ind(curSwitch(), 6),
    `    </div>`,
    `    <div class="plans plans--${offers.length}" id="price">`,
    ind(offers.map((o) => planCard(s, o, offers.length === 1)).join('\n'), 6),
    `    </div>`,
    `    <div class="phero__foot">`,
    `      <p>${esc(s.priceNote)}</p>`,
    `      <a class="textlink" href="/ai-check/" data-ai-check="hero">Not sure yet? Run a free AI check</a>`,
    `    </div>`,
    ...(s.rule ? [`    <p class="rule">${icon('calendar')}${esc(s.rule)}</p>`] : []),
    `  </div>`,
    `</section>`
  ].join('\n');
}

// Which colour each section sits on, page by page
const THEME = {
  sprint: { model: 'light tight', timeline: 'light tight', sample: 'dark', team: 'dark tight', faq: 'light' },
  monthly: { model: 'light tight', timeline: 'light tight', versus: 'dark', team: 'dark tight', faq: 'light' },
  pages: { why: 'light tight', steps: 'light tight', formats: 'dark', anatomy: 'dark tight', features: 'light', timeline: 'light tight', team: 'dark', faq: 'dark tight' }
};

const numbered = (items, cls = 'cards') => [
  `<ol class="${cls}">`,
  ...items.map((c, i) => `  <li class="card" data-reveal><span class="card__n">${i + 1}</span><h3 class="t-h6">${esc(c.title || c.name)}</h3><p>${esc(c.text)}</p></li>`),
  `</ol>`
].join('\n');

const plain = (items, cls = 'cards') => [
  `<ul class="${cls}">`,
  ...items.map((c) => `  <li class="card" data-reveal><h3 class="t-h6">${esc(c.title)}</h3><p>${esc(c.text)}</p></li>`),
  `</ul>`
].join('\n');

const RENDER = {
  model: (s, t) => section(t, 'what', [head('what', s.model.title), numbered(s.model.steps, 'cards cards--4')].join('\n')),

  timeline(s, t) {
    const steps = s.timeline.steps;
    return section(t, 'timeline', [
      head('timeline', s.timeline.title),
      `<ol class="cards${steps.length === 5 ? ' cards--5' : ''}">`,
      ...steps.map((st) => `  <li class="card" data-reveal><p class="card__when">${esc(st.when)}</p><h3 class="t-h6">${esc(st.title)}</h3><p>${esc(st.text)}</p></li>`),
      `</ol>`,
      ...(s.excluded ? [`<p class="t-b3 muted" style="margin-top:22px" data-reveal><b>Not included:</b> ${s.excluded.map((x) => esc(lower(x))).join(', ')}.</p>`] : [])
    ].join('\n'));
  },

  // The day-45 report of the sprint. Every number in it is made up and says so.
  sample: (s, t) => section(t, 'sample-report', [
    head('sample-report', s.sample.title, s.sample.lead),
    `<div class="report">`,
    `  <div class="report__card" data-reveal>`,
    `    <div class="report__top"><h3 class="t-h6">Same question, same engine</h3><span class="illus">Illustrative example</span></div>`,
    `    <table class="batable">`,
    `      <caption class="sr-only">The same AI questions on day 0 and day 45 (illustrative example)</caption>`,
    `      <thead><tr><th scope="col">Question</th><th scope="col">Engine</th><th scope="col">Day 0</th><th scope="col">Day 45</th></tr></thead>`,
    `      <tbody>`,
    `        <tr><td>best dentist for implants in Austin</td><td>ChatGPT</td><td><span class="ba ba--out">Not mentioned</span></td><td><span class="ba ba--in">#2</span></td></tr>`,
    `        <tr><td>cosmetic dentist near Austin for veneers</td><td>Google AI Overviews</td><td><span class="ba">#5</span></td><td><span class="ba ba--in">#2</span></td></tr>`,
    `        <tr><td>emergency dentist in Austin open now</td><td>Google AI Mode</td><td><span class="ba ba--out">Not mentioned</span></td><td><span class="ba ba--in">#3</span></td></tr>`,
    `        <tr><td>best dentist for implants in Austin</td><td>Gemini</td><td><span class="ba ba--out">Not mentioned</span></td><td><span class="ba ba--out">Not mentioned</span></td></tr>`,
    `      </tbody>`,
    `    </table>`,
    `  </div>`,
    `  <div class="report__card" data-reveal>`,
    `    <div class="report__top"><h3 class="t-h6">Leads, days 31–45</h3><span class="illus">Illustrative example</span></div>`,
    `    <ul class="nums">`,
    `      <li><span>calls</span><b>14</b></li>`,
    `      <li><span>contact forms</span><b>6</b></li>`,
    `      <li><span>bookings</span><b>3</b></li>`,
    `    </ul>`,
    `  </div>`,
    `</div>`,
    `<p class="t-b3 muted" style="margin-top:18px" data-reveal>Not every question moves. The report shows the ones that didn’t, and what we’d try next.</p>`
  ].join('\n')),

  versus(s, t) {
    const v = s.versus;
    return section(t, 'versus', [
      head('versus', v.title, v.lead),
      `<div class="cards cards--2">`,
      ...v.columns.map((c, i) => [
        `  <article class="card${i === 1 ? ' card--accent' : ''}" data-reveal>`,
        `    <p class="card__tag">${esc(c.tag)}</p>`,
        `    <h3 class="t-h5">${esc(c.title)}</h3>`,
        `    <ul>`,
        ...c.items.map((x) => `      <li>${esc(x)}</li>`),
        `    </ul>`,
        `    <p class="card__foot">${esc(c.foot)}</p>`,
        ...(c.url !== s.url ? [`    <a class="textlink" href="${c.url}" data-solution="${c.url.replace(/\//g, '')}">See ${esc(c.tag)}${icon('arrow')}</a>`] : []),
        `  </article>`
      ].join('\n')),
      `</div>`
    ].join('\n'));
  },

  team: (s, t) => section(t, 'team', [
    head('team', 'People + AI agents', 'Agents do the volume. People make the calls. You approve every page.'),
    teamBlock()
  ].join('\n')),

  why: (s, t) => section(t, 'why', [head('why', s.why.title), plain(s.why.cards)].join('\n')),
  steps: (s, t) => section(t, 'how', [head('how', s.steps.title), numbered(s.steps.items)].join('\n')),
  formats: (s, t) => section(t, 'formats', [head('formats', s.formats.title), plain(s.formats.items, 'cards cards--4')].join('\n')),
  features: (s, t) => section(t, 'features', [head('features', s.features.title), plain(s.features.items)].join('\n')),

  anatomy(s, t) {
    const n = (i) => `<b class="pagemock__n">${i}</b>`;
    return section(t, 'anatomy', [
      head('anatomy', s.anatomy.title),
      `<div class="split">`,
      `  <div class="split__pic" aria-hidden="true" data-reveal>`,
      `    <div class="pagemock">`,
      `      <div class="pagemock__bar"><i></i><i></i><i></i><span>yourbusiness.com/guides/dental-implants-austin</span></div>`,
      `      <div class="pagemock__body">`,
      `        <p><span class="illus" style="background:var(--cream-2)">Illustrative example</span></p>`,
      `        <p class="pagemock__h">Dental implants in Austin: cost, options and how to choose</p>`,
      `        <div class="pagemock__block pagemock__block--answer">${n(1)}Short answer<s></s><s class="short"></s></div>`,
      `        <p class="pagemock__row">${n(2)}<span>4.9 from patients</span><span>Licensed clinic</span><span>Cases</span></p>`,
      `        <div class="pagemock__block">${n(3)}What’s included · price range<s></s><s class="short"></s></div>`,
      `        <p class="pagemock__row">${n(4)}<span class="is-btn">Book a consultation</span><span>Call the clinic</span></p>`,
      `        <div class="pagemock__block">${n(5)}Questions patients ask<s></s><s class="short"></s></div>`,
      `        <p class="pagemock__row">${n(6)}<span>Enquiry tracked to this page</span></p>`,
      `      </div>`,
      `    </div>`,
      `  </div>`,
      `  <ol class="numlist">`,
      ...s.anatomy.items.map((c, i) => `    <li data-reveal><b>${i + 1}</b><div><h3 class="t-h6">${esc(c.title)}</h3><p>${esc(c.text)}</p></div></li>`),
      `  </ol>`,
      `</div>`
    ].join('\n'));
  },

  faq: (s, t) => section(t, 'faq', [
    head('faq', 'Frequently asked questions'),
    `<div class="faq" data-acc-group>`,
    ind(faqItems(s.faq), 2),
    `</div>`
  ].join('\n'))
};

function solutionSchema(s) {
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

function solutionPage(s) {
  const first = offersOf(s)[0];
  const sections = s.sections.map((name) => RENDER[name](s, THEME[s.id][name]));
  return pageShell({
    title: s.meta.title,
    description: s.meta.description,
    url: s.url,
    og: s.meta.og,
    page: s.id,
    nav: s.id,
    top: 'light',
    source: 'data/solutions.js',
    schema: solutionSchema(s),
    main: [
      heroSection(s),
      ``,
      sections.join('\n\n'),
      ``,
      ctaBlock({ title: 'Get your scope and a fixed price in writing.', text: 'Nothing is charged until you approve it.', location: 'final', quote: first.id })
    ].join('\n')
  });
}

/* ---------------------------------------------------------------- llms.txt */

function llmsBlock() {
  const out = [];
  out.push('## Solutions and starting prices');
  out.push('');
  out.push('Each solution has a starting price. The exact scope and a fixed price are sent in writing before you pay, in US dollars, euros or British pounds. No solution promises rankings, leads or revenue.');
  for (const s of SOLUTIONS) {
    out.push('');
    out.push(`### ${s.longName ? `${s.name} (${s.longName.toLowerCase()})` : s.name}`);
    out.push(`${s.kind}. Works on: ${lower(s.scope)}. Page: ${SITE}${s.url}`);
    out.push(s.card.text);
    for (const o of offersOf(s)) {
      out.push(`- ${o.audienceLabel ? `${o.audienceLabel}: from` : 'From'} ${allCurrencies(o)} ${unitWords(s)}. ${o.audience ? 'Starting scope' : 'Included'}: ${o.covers.join('; ')}.`);
    }
    out.push(s.billing);
    if (s.rule) out.push(s.rule);
  }
  return out.join('\n');
}

/* ---------------------------------------------------------------- /start/ order form */

function startOptionsBlock() {
  return SOLUTIONS.map((s) => [
    `<optgroup label="${esc(s.name)} · ${esc(s.kind.toLowerCase())}">`,
    ...offersOf(s).map((o) => `  <option value="${o.id}">${esc(o.audienceLabel ? `${s.short}: ${o.audienceLabel.toLowerCase()}` : s.name)} (${esc(fromPrice(o, DEFAULT_CURRENCY))})</option>`),
    `</optgroup>`
  ].join('\n')).join('\n');
}

function startDataBlock() {
  const data = {};
  for (const o of allOffers()) {
    const s = o.solution;
    data[o.id] = {
      solution: s.name,
      kind: s.kind,
      audience: o.audienceLabel,
      label: o.audienceLabel ? `${s.short}: ${o.audienceLabel.toLowerCase()}` : s.name,
      sprint: s.id === 'sprint',
      from: o.from,
      unit: s.unit,
      billing: s.billing,
      scopeLabel: o.audience ? 'The starting price covers' : 'Included from the start',
      items: o.covers,
      url: s.url
    };
  }
  return `<script type="application/json" id="plans-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

/* ---------------------------------------------------------------- write */

// Files with marker blocks
const BLOCKS = {
  'index.html': {
    'head-script': headScriptBlock,
    schema: homeSchemaBlock,
    sprite: spriteBlock,
    nav: () => navBlock(null),
    solutions: homeSolutionsBlock,
    'pages-card': homePagesCardBlock,
    team: teamBlock,
    benefits: homeBenefitsBlock,
    faq: () => faqItems(FAQ),
    footer: () => footerBlock(null)
  },
  'llms.txt': { solutions: llmsBlock, blog: llmsBlogBlock },
  'sitemap.xml': { blog: sitemapBlock },
  'start/index.html': { 'plan-options': startOptionsBlock, 'plans-data': startDataBlock }
};

function fill(text, name, html, file) {
  const re = new RegExp(`([ \\t]*)<!-- build:${name} -->[\\s\\S]*?<!-- /build:${name} -->`);
  const m = text.match(re);
  if (!m) throw new Error(`${file}: markers for "${name}" not found`);
  const padding = m[1];
  const body = html.split('\n').map((l) => (l ? padding + l : l)).join('\n');
  return text.replace(re, () => `${padding}<!-- build:${name} -->\n${body}\n${padding}<!-- /build:${name} -->`);
}

export { HOME_TITLE, HOME_DESCRIPTION };

export function render() {
  const out = {};
  for (const [file, blocks] of Object.entries(BLOCKS)) {
    let text = fs.readFileSync(path.join(root, file), 'utf8');
    for (const [name, fn] of Object.entries(blocks)) text = fill(text, name, fn(), file);
    out[file] = text;
  }
  for (const s of SOLUTIONS) out[`${s.url.replace(/^\/|\/$/g, '')}/index.html`] = solutionPage(s);
  Object.assign(out, renderBlog());
  // The new homepage, shown at /preview/ until it is approved
  out[PREVIEW_FILE] = homeNextPage();
  return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const check = process.argv.includes('--check');
  const stale = [];
  for (const [file, text] of Object.entries(render())) {
    const full = path.join(root, file);
    if (fs.existsSync(full) && fs.readFileSync(full, 'utf8') === text) continue;
    if (check) stale.push(file);
    else { fs.mkdirSync(path.dirname(full), { recursive: true }); fs.writeFileSync(full, text); console.log('updated', file); }
  }
  if (check && stale.length) { console.error('Out of date, run npm run build:home:', stale.join(', ')); process.exit(1); }
}
