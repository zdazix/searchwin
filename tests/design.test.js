import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SOLUTIONS, AGENTS, PEOPLE, TEAM_BENEFITS, AUDIENCES } from '../data/solutions.js';
import { FAQ } from '../data/faq.js';
import { CLIENTS, CLIENT_STORY } from '../data/clients.js';
import { render } from '../scripts/build-site.mjs';

// The design every page shares (assets/css/next.css, assets/js/next.js, scripts/lib/next-shell.mjs) and the
// rules that come with it: self-hosted fonts, a headline that reads as plain text, and every drawn screen
// with invented names or numbers marked as an example.

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const html = read('index.html');
const text = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/\s+/g, ' ');
const visible = text(html);
const generated = () => Object.entries(render()).filter(([f]) => f.endsWith('.html') && f !== 'start/index.html');

test('every generated page uses the one design system, with self-hosted fonts', () => {
  const css = read('assets/css/next.css');
  for (const [file, page] of generated()) {
    assert.ok(page.includes('<link rel="stylesheet" href="/assets/css/next.css">'), `${file}: next.css`);
    assert.ok(page.includes('<script src="/assets/js/next.js" defer></script>'), `${file}: next.js`);
    assert.ok(!/(styles|site|home|blog|retheme)\.css|(site|home|main)\.js/.test(page), `${file}: nothing of the old design`);
    assert.ok(page.includes('<link rel="canonical" href="https://searchwin.ai/'), `${file}: canonical`);
    for (const f of ['outfit', 'geist', 'geist-mono']) assert.ok(page.includes(`<link rel="preload" href="/assets/fonts/${f}-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>`), `${file}: ${f} preloaded`);
  }
  for (const f of ['outfit', 'geist', 'geist-mono']) {
    const file = `assets/fonts/${f}-latin-wght-normal.woff2`;
    assert.ok(fs.existsSync(path.join(root, file)), file);
    assert.ok(fs.existsSync(path.join(root, `assets/fonts/${f}-LICENSE.txt`)), `${f}: licence text next to the font`);
    assert.ok(css.includes(`url("/${file}")`), `${f} is declared in next.css`);
  }
  assert.ok(!/https?:\/\/fonts\.|googleapis|gstatic/.test(html + css), 'no third-party font hosts');
  // The order form and the pages still on styles.css use the same fonts
  assert.ok(read('start/index.html').includes('<link rel="stylesheet" href="/assets/css/next.css">'));
  for (const file of ['ai-check/index.html', 'es/ai-check/index.html', 'ai-check/thank-you/index.html', 'es/ai-check/thank-you/index.html', 'privacy/index.html', 'terms/index.html', 'saas/index.html', 'b2b/index.html']) {
    const page = read(file);
    assert.ok(/href="(\.\.)?\/assets\/css\/retheme\.css"/.test(page), `${file}: the current look`);
    assert.ok(!page.includes('/fonts/onest-'), `${file}: no old font`);
  }
  for (const gone of ['assets/css/site.css', 'assets/js/site.js', 'preview/index.html']) assert.ok(!fs.existsSync(path.join(root, gone)), `${gone} is retired`);
});

test('the old preview address sends visitors to the homepage', () => {
  const redirects = JSON.parse(read('vercel.json')).redirects;
  for (const source of ['/preview', '/preview/', '/preview/:path*']) assert.ok(redirects.some((r) => r.source === source && r.destination === '/'), source);
  for (const [file, page] of Object.entries(render())) assert.ok(!/href="\/?preview\//.test(page), `${file} links to the preview`);
});

test('the headline is plain text for a screen reader; the pictures between its words are decoration', () => {
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1];
  assert.equal((h1.match(/class="slot /g) || []).length, 3);
  const slots = h1.match(/<span class="slot [^>]*>/g);
  for (const s of slots) assert.ok(s.includes('aria-hidden="true"'), s);
  assert.ok(!/<(a|button|input)\b/.test(h1));
  // with the pictures removed, the words read as two sentences
  let words = h1;
  const open = '<span class="slot ';
  while (words.includes(open)) {
    const start = words.indexOf(open);
    let depth = 0, i = start;
    for (; i < words.length; i++) {
      if (words.startsWith('<span', i)) depth++;
      else if (words.startsWith('</span>', i)) { depth--; if (depth === 0) { i += 7; break; } }
    }
    words = words.slice(0, start) + words.slice(i);
  }
  assert.equal(text(words).trim(), 'Get found in AI search. Turn it into sales.');
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
});

test('the homepage carries the whole offer: three solutions, the team, the audiences, the FAQ', () => {
  for (const s of SOLUTIONS) {
    assert.ok(html.includes(`href="${s.url}" data-solution="${s.id}"`), s.id);
    assert.ok(visible.includes(s.name) && visible.includes(s.kind), `${s.id}: name and kind`);
    assert.ok(visible.includes(s.card.text) && visible.includes(s.card.cta), `${s.id}: card`);
    for (const p of s.card.points) assert.ok(visible.includes(p), p);
  }
  for (const x of [...AGENTS, ...PEOPLE]) assert.ok(visible.includes(x.name) && visible.includes(x.text), x.name);
  for (const b of TEAM_BENEFITS) assert.ok(visible.includes(b.title) && visible.includes(b.text), b.title);
  for (const a of Object.values(AUDIENCES)) {
    assert.ok(visible.includes(a.title) && visible.includes(a.who), a.id);
    for (const e of [...a.examples, ...a.questions]) assert.ok(visible.includes(e), e);
  }
  assert.equal((html.match(/<details data-faq="/g) || []).length, FAQ.length);
  for (const f of FAQ) assert.ok(visible.includes(f.q) && visible.includes(f.a), f.q);
  assert.ok(html.includes('href="/ai-check/" data-ai-check="hero"'));
  assert.ok(html.includes('data-ai-check="final"') && html.includes('data-booking="final"'), 'the page ends in the two next steps');
});

test('no kickers above headlines and no example notes on any page; the sale is in the headline picture', () => {
  for (const [file, page] of generated()) {
    assert.ok(!page.includes('class="eyebrow'), `${file}: a kicker above a headline`);
    assert.ok(!page.includes('class="pill'), `${file}: a kicker pill`);
    assert.ok(!page.includes('Illustrative example'), `${file}: an example note`);
  }
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1];
  assert.ok(/<span>Sale<\/span>/.test(h1), 'the lead picture turns through a sale');
  // the examples come from several high-value niches, not one
  for (const niche of ['personal injury lawyer', 'roofing', 'solar', 'hvac', 'invisalign']) assert.ok(visible.toLowerCase().includes(niche) || html.toLowerCase().includes(niche), niche);
  // The two real figures on the homepage name their source
  assert.match(html, /href="https:\/\/abc\.xyz\/2025-q2-earnings-call"/);
  assert.match(html, /href="https:\/\/www\.pewresearch\.org\/short-reads\/2025\/07\/22\//);
  assert.equal((html.match(/class="source"/g) || []).length, 2);
});

test('the clients block: statements with their numbers, a column of logos for the scene and a wall of logos', () => {
  const block = html.slice(html.indexOf('<section class="clients"'), html.indexOf('</section>', html.indexOf('<section class="clients"')));
  for (const x of CLIENT_STORY) assert.ok(text(block).includes(x.title) && text(block).includes(x.stat), x.stat);
  assert.equal((block.match(/<li data-logo="/g) || []).length, CLIENTS.length * 2, 'every logo in the column and in the wall');
  // the column is decoration for the scene; the wall carries the names
  assert.match(block, /<ul class="wheel" aria-hidden="true">/);
  for (const c of CLIENTS) assert.ok(block.includes(`alt="${c.name.replace(/&/g, '&amp;')}"`), c.name);
  assert.ok(block.includes('<h2 class="wall__head" id="clients-title">'));
  const js = read('assets/js/next.js');
  assert.ok(js.includes("matchMedia('(min-width: 1000px) and (min-height: 620px)')") && js.includes('is-scene'), 'the scene runs only on wide screens');
});

test('sections are labelled and in-page links have targets, on every page', () => {
  for (const [file, page] of generated()) {
    const ids = new Set([...page.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
    for (const m of page.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(m[1]), `${file}: #${m[1]} has no target`);
    for (const m of page.matchAll(/aria-labelledby="([^"]+)"/g)) assert.ok(ids.has(m[1]), `${file}: aria-labelledby ${m[1]}`);
    for (const m of page.matchAll(/aria-controls="([^"]+)"/g)) assert.ok(ids.has(m[1]), `${file}: aria-controls ${m[1]}`);
    assert.equal(ids.size, [...page.matchAll(/\sid="([^"]+)"/g)].length, `${file}: ids are unique`);
  }
});
