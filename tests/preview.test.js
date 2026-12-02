import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SOLUTIONS, AGENTS, PEOPLE, TEAM_BENEFITS, AUDIENCES } from '../data/solutions.js';
import { FAQ } from '../data/faq.js';
import { render } from '../scripts/build-site.mjs';
import { PREVIEW_FILE } from '../scripts/lib/home-next.mjs';

// The new homepage is shown at /preview/ until it is approved. These tests keep it a preview
// (hidden from search engines, linked from nowhere) and keep the homepage rules on it.

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const html = read(PREVIEW_FILE);
const text = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/\s+/g, ' ');
const visible = text(html);
const MONEY = /[$£€]\s?\d|\d[\d,.]*\s?(USD|GBP|EUR)\b/;

test('the preview is written by the generator and is not for search engines', () => {
  assert.equal(PREVIEW_FILE, 'preview/index.html');
  assert.equal(html, render()[PREVIEW_FILE]);
  assert.match(html, /<meta name="robots" content="noindex, nofollow">/);
  assert.ok(!html.includes('rel="canonical"'), 'no canonical: the page is not a candidate for the index');
  assert.ok(!html.includes('application/ld+json'), 'no structured data on a page that is not indexed');
  for (const f of ['sitemap.xml', 'llms.txt', 'blog/feed.xml']) assert.ok(!read(f).includes('/preview/'), `${f} must not list the preview`);
});

test('no page of the live site links to the preview', () => {
  const out = render();
  for (const [file, body] of Object.entries(out)) {
    if (file === PREVIEW_FILE || !file.endsWith('.html')) continue;
    assert.ok(!/href="\/?preview\//.test(body), `${file} links to the preview`);
  }
});

test('the preview uses the new design system only, with self-hosted fonts', () => {
  assert.match(html, /<link rel="stylesheet" href="\/assets\/css\/next\.css">/);
  assert.match(html, /<script src="\/assets\/js\/next\.js" defer><\/script>/);
  assert.ok(!/(site|styles|home|blog|retheme)\.css|(site|home|main)\.js/.test(html));
  const css = read('assets/css/next.css');
  for (const f of ['outfit', 'geist', 'geist-mono']) {
    const file = `assets/fonts/${f}-latin-wght-normal.woff2`;
    assert.ok(fs.existsSync(path.join(root, file)), file);
    assert.ok(fs.existsSync(path.join(root, `assets/fonts/${f}-LICENSE.txt`)), `${f}: licence text next to the font`);
    assert.ok(html.includes(`<link rel="preload" href="/${file}" as="font" type="font/woff2" crossorigin>`), `${f} is preloaded`);
    assert.ok(css.includes(`url("/${file}")`), `${f} is declared in next.css`);
  }
  assert.ok(!/https?:\/\/fonts\.|googleapis|gstatic/.test(html + css), 'no third-party font hosts');
});

test('the headline is plain text for a screen reader; the pictures between its words are decoration', () => {
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1];
  assert.equal((h1.match(/class="slot /g) || []).length, 3);
  // every picture is hidden from assistive tech and holds nothing that can take focus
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
  assert.equal(text(words).trim(), 'Get found in AI search. Turn it into leads.');
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
});

test('the homepage rules hold on the preview: no prices, three solutions, the team, the FAQ', () => {
  assert.ok(!MONEY.test(visible), 'no prices on the homepage');
  for (const s of SOLUTIONS) {
    assert.ok(html.includes(`href="${s.url}" data-solution="${s.id}"`), s.id);
    assert.ok(visible.includes(s.name) && visible.includes(s.kind), `${s.id}: name and kind`);
    assert.ok(visible.includes(s.card.text), `${s.id}: card text`);
    assert.ok(visible.includes(s.card.cta), `${s.id}: link text`);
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

test('every mock screen says it is an example, and the two real figures name their source', () => {
  // Each product screen drawn on the page is marked data-mock. Its "Illustrative example" note sits inside it,
  // so the text between one data-mock and the next always holds a note.
  const NOTE = '<span class="note">Illustrative example</span>';
  const screens = html.split('data-mock').slice(1);
  assert.ok(screens.length >= 10, `expected the drawn screens to be marked, found ${screens.length}`);
  screens.forEach((chunk, n) => assert.ok(chunk.includes(NOTE), `mock screen ${n + 1} has no "Illustrative example" note`));
  assert.equal((html.match(/<span class="note">Illustrative example<\/span>/g) || []).length, screens.length);
  assert.match(html, /<figcaption class="sr-only">Illustrative example\./);
  assert.match(html, /href="https:\/\/abc\.xyz\/2025-q2-earnings-call"/);
  assert.match(html, /href="https:\/\/www\.pewresearch\.org\/short-reads\/2025\/07\/22\//);
  assert.equal((html.match(/class="source"/g) || []).length, 2);
});

test('sections are labelled and in-page links have targets', () => {
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const m of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(m[1]), `#${m[1]} has no target`);
  for (const m of html.matchAll(/aria-labelledby="([^"]+)"/g)) assert.ok(ids.has(m[1]), `aria-labelledby ${m[1]}`);
  for (const m of html.matchAll(/aria-controls="([^"]+)"/g)) assert.ok(ids.has(m[1]), `aria-controls ${m[1]}`);
  assert.equal(ids.size, [...html.matchAll(/\sid="([^"]+)"/g)].length, 'ids are unique');
});
