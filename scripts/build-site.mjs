// Writes every generated file of the site:
//
//   index.html          the homepage, written whole (scripts/lib/home-next.mjs)
//   sprint/, monthly/, pages/     the three solution pages, written whole (scripts/lib/solution-next.mjs)
//   blog/               the hub, Insights (content/insights/*.md) and Success stories (data/stories.js),
//                       written whole by scripts/lib/blog.mjs, plus blog/feed.xml
//   llms.txt            the solutions block and the blog block
//   sitemap.xml         the blog block
//   start/index.html    the plan list of the order form and its data
//
// Everything outside the markers in llms.txt, sitemap.xml and /start/ is written by hand.
// The look is in assets/css/next.css and the behaviour in assets/js/next.js; the pieces every page
// shares (nav, footer, <head>, closing block) are in scripts/lib/next-shell.mjs.
//
//   npm run build:home                     rewrite the files
//   node scripts/build-site.mjs --check    exit 1 if a file is out of date (the tests run this)

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, SOLUTIONS, DEFAULT_CURRENCY, allOffers, fromPrice, allCurrencies } from '../data/solutions.js';
import { root, esc, offersOf, unitWords, lower } from './lib/shared.mjs';
import { renderBlog, sitemapBlock, llmsBlogBlock } from './lib/blog.mjs';
import { homePage, HOME_FILE, HOME_TITLE, HOME_DESCRIPTION } from './lib/home-next.mjs';
import { solutionPage } from './lib/solution-next.mjs';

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
  out[HOME_FILE] = homePage();
  for (const s of SOLUTIONS) out[`${s.url.replace(/^\/|\/$/g, '')}/index.html`] = solutionPage(s);
  Object.assign(out, renderBlog());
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
