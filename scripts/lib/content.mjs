// Blog content:
//   content/insights/        articles  → /blog/insights/{name}/
//   content/case-studies/    case studies → /blog/case-studies/{name}/
//   content/web-stories/     web stories (slides) → /blog/web-stories/{name}/
//   data/stories.js          success stories on the structured template → /blog/success-stories/{slug}/
//
// An article or case study file is named after its address (content/insights/my-article.md →
// /blog/insights/my-article/) and starts with a front matter block:
//
//   ---
//   title: The headline
//   description: One or two sentences for the listing, the search result and the social card.
//   date: 2026-11-14
//   updated: 2026-12-01          (optional)
//   tag: High-intent search
//   solution: pages              (optional: sprint, monthly or pages; shows that solution under the article)
//   draft: true                  (optional: the page is built but not listed, not in the sitemap, noindex)
//   takeaways:
//     - First point
//     - Second point
//   ---
//
// The body is Markdown: ## and ### headings (the title is the only H1), lists, tables, links, quotes.
// A line with only [[cta]] places the "free AI check" box at that spot.
//
// A .html file has the same front matter and a body that is already HTML. The posts moved from
// fastgrow.ing/resource-hub are written this way, word for word. They add:
//   author        shown as "By …"
//   image         the cover: /assets/img/blog/{name}/cover.webp (cards, the top of the page, social cards)
//   image_alt
//   tags          the post's tags (the first one is also `tag`)
//   faq           "Question || Answer" lines, for the FAQ schema of the page
//   source        where the post was first published; source_date: its date there
//
// A web story (content/web-stories/{name}.md) is front matter only:
//   title, description, date, author, source, source_date
//   poster        "/assets/img/stories/{name}/poster.webp 640x853"
//   article       the address of the article it sums up; article_label: the link text on its slides
//   slides        one "/assets/img/stories/{name}/01.webp 768x960" line per slide, in order

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Marked } from 'marked';
import { SITE, findSolution } from '../../data/solutions.js';
import { STORIES } from '../../data/stories.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const CONTENT = path.join(here, '..', '..', 'content');
const INSIGHTS_DIR = path.join(CONTENT, 'insights');
const CASES_DIR = path.join(CONTENT, 'case-studies');
const WEB_STORIES_DIR = path.join(CONTENT, 'web-stories');

const escAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** "A page's Heading!" → "a-pages-heading" */
export function slugify(s) {
  return String(s).toLowerCase().replace(/&[a-z#0-9]+;/g, ' ').replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

/** "14 November 2026" */
export function formatDate(iso) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

/**
 * Splits "---\nkey: value\nlist:\n  - item\n---\nbody" into { data, body }.
 * Values are text; "true"/"false" become booleans; a key with no value starts a list of "- item" lines.
 */
export function parseFrontMatter(text, file = 'file') {
  const m = String(text).replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error(`${file}: no front matter (the file must start with a --- block)`);
  const data = {};
  let list = null;
  for (const raw of m[1].split('\n')) {
    if (!raw.trim()) continue;
    const item = raw.match(/^\s*-\s+(.*)$/);
    if (item) {
      if (!list) throw new Error(`${file}: "- ${item[1]}" is not under a list key`);
      list.push(item[1].trim());
      continue;
    }
    const kv = raw.match(/^([A-Za-z][\w-]*):\s*(.*)$/);
    if (!kv) throw new Error(`${file}: cannot read the front matter line "${raw}"`);
    const [, key, rest] = kv;
    const value = rest.trim().replace(/^(["'])(.*)\1$/, '$2');
    if (value === '') { list = []; data[key] = list; continue; }
    list = null;
    data[key] = value === 'true' ? true : value === 'false' ? false : value;
  }
  return { data, body: m[2].trim() };
}

/** Markdown → HTML with ids on ## and ### headings; `toc` lists the ## headings. */
export function renderMarkdown(src) {
  const toc = [];
  const used = new Set();
  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      heading({ tokens, depth }) {
        const inner = this.parser.parseInline(tokens);
        if (depth === 1) throw new Error('an article body has no # heading: the title comes from the front matter');
        if (depth > 3) return `<h${depth}>${inner}</h${depth}>\n`;
        const plain = inner.replace(/<[^>]+>/g, '');
        let id = slugify(plain) || 'section';
        while (used.has(id)) id += '-2';
        used.add(id);
        if (depth === 2) toc.push({ id, text: plain });
        return `<h${depth} id="${id}">${inner}</h${depth}>\n`;
      },
      link({ href, title, tokens }) {
        const inner = this.parser.parseInline(tokens);
        const external = /^https?:\/\//.test(href) && !href.startsWith(SITE);
        return `<a href="${escAttr(href)}"${title ? ` title="${escAttr(title)}"` : ''}${external ? ' rel="noopener"' : ''}>${inner}</a>`;
      }
    }
  });
  const html = marked.parse(src)
    .replace(/<table>/g, '<div class="prose__table"><table>')
    .replace(/<\/table>/g, '</table></div>');
  return { html: html.trim(), toc };
}

const words = (html) => html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
const plainText = (html) => html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").trim();

/** An HTML body as written: the "On this page" list comes from its <h2 id> headings. */
function htmlBody(body) {
  const toc = [];
  for (const m of body.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)) {
    const text = plainText(m[2]);
    if (!/^table of contents$/i.test(text)) toc.push({ id: m[1], text: text.replace(/&/g, '&amp;').replace(/</g, '&lt;') });
  }
  return { html: body.trim(), toc };
}

/** Width and height of a WebP, PNG or JPEG under the site root, read from its header. */
export function imageSize(src) {
  const buf = fs.readFileSync(path.join(here, '..', '..', src.replace(/^\//, '')));
  if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
    const kind = buf.toString('ascii', 12, 16);
    if (kind === 'VP8X') return { w: 1 + buf.readUIntLE(24, 3), h: 1 + buf.readUIntLE(27, 3) };
    if (kind === 'VP8 ') return { w: buf.readUInt16LE(26) & 0x3fff, h: buf.readUInt16LE(28) & 0x3fff };
    if (kind === 'VP8L') { const b = buf.readUInt32LE(21); return { w: (b & 0x3fff) + 1, h: ((b >> 14) & 0x3fff) + 1 }; }
  }
  if (buf.readUInt32BE(0) === 0x89504e47) return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    for (let i = 2; i < buf.length;) {
      const marker = buf[i + 1], len = buf.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) return { w: buf.readUInt16BE(i + 7), h: buf.readUInt16BE(i + 5) };
      i += 2 + len;
    }
  }
  throw new Error(`${src}: cannot read the image size`);
}

/** "/assets/img/x.webp 640x853" → { src, w, h } */
function imageRef(value, file) {
  const m = String(value || '').match(/^(\/assets\/img\/\S+)\s+(\d+)x(\d+)$/);
  if (!m) throw new Error(`${file}: an image must look like "/assets/img/stories/name/01.webp 768x960", got "${value}"`);
  return { src: m[1], w: Number(m[2]), h: Number(m[3]) };
}

function loadPost(dir, section, file) {
  const slug = file.replace(/\.(md|html)$/, '');
  const where = `content/${section}/${file}`;
  const { data, body } = parseFrontMatter(fs.readFileSync(path.join(dir, file), 'utf8'), where);
  for (const key of ['title', 'description', 'date', 'tag']) {
    if (typeof data[key] !== 'string' || !data[key]) throw new Error(`${where}: "${key}" is missing`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date)) throw new Error(`${where}: date must look like 2026-11-14`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) throw new Error(`${where}: name the file in lowercase words joined by hyphens`);
  if (data.solution && !findSolution(data.solution)) throw new Error(`${where}: unknown solution "${data.solution}"`);
  if (data.image && !/^\/assets\/img\/\S+\.(webp|png|jpe?g)$/.test(data.image)) throw new Error(`${where}: image must be a file under /assets/img/`);
  const { html, toc } = file.endsWith('.html') ? htmlBody(body) : renderMarkdown(body);
  const faq = Array.isArray(data.faq) ? data.faq.map((line) => {
    const [q, ...a] = line.split(' || ');
    if (!a.length) throw new Error(`${where}: a faq line must look like "Question || Answer"`);
    return { q: q.trim(), a: a.join(' || ').trim() };
  }) : [];
  return {
    slug,
    section,
    url: `/blog/${section}/${slug}/`,
    title: data.title,
    description: data.description,
    date: data.date,
    updated: typeof data.updated === 'string' ? data.updated : null,
    tag: data.tag,
    solution: data.solution || null,
    draft: data.draft === true,
    takeaways: Array.isArray(data.takeaways) ? data.takeaways : [],
    tags: Array.isArray(data.tags) ? data.tags : [data.tag],
    author: typeof data.author === 'string' ? data.author : null,
    image: data.image ? { src: data.image, ...imageSize(data.image) } : null,
    imageAlt: typeof data.image_alt === 'string' ? data.image_alt : '',
    source: typeof data.source === 'string' ? data.source : null,
    sourceDate: typeof data.source_date === 'string' ? data.source_date : null,
    faq,
    format: file.endsWith('.html') ? 'html' : 'md',
    html,
    toc,
    minutes: Math.max(1, Math.round(words(html) / 220))
  };
}

const newestFirst = (a, b) => (a.date === b.date ? a.slug.localeCompare(b.slug) : b.date.localeCompare(a.date));
const filesIn = (dir, ext) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => ext.some((e) => f.endsWith(e))).sort() : []);
const cache = {};

/** Every article, newest first. */
export function allInsights() {
  return (cache.insights ||= filesIn(INSIGHTS_DIR, ['.md', '.html']).map((f) => loadPost(INSIGHTS_DIR, 'insights', f)).sort(newestFirst));
}
export const publishedInsights = () => allInsights().filter((p) => !p.draft);

/** Every case study, newest first. */
export function allCases() {
  return (cache.cases ||= filesIn(CASES_DIR, ['.md', '.html']).map((f) => loadPost(CASES_DIR, 'case-studies', f)).sort(newestFirst));
}
export const publishedCases = () => allCases().filter((p) => !p.draft);

function loadWebStory(file) {
  const slug = file.replace(/\.md$/, '');
  const where = `content/web-stories/${file}`;
  const { data } = parseFrontMatter(fs.readFileSync(path.join(WEB_STORIES_DIR, file), 'utf8'), where);
  for (const key of ['title', 'description', 'date', 'poster']) {
    if (typeof data[key] !== 'string' || !data[key]) throw new Error(`${where}: "${key}" is missing`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date)) throw new Error(`${where}: date must look like 2026-11-14`);
  if (!Array.isArray(data.slides) || !data.slides.length) throw new Error(`${where}: no slides`);
  return {
    slug,
    section: 'web-stories',
    url: `/blog/web-stories/${slug}/`,
    title: data.title,
    description: data.description,
    date: data.date,
    draft: data.draft === true,
    author: typeof data.author === 'string' ? data.author : null,
    poster: imageRef(data.poster, where),
    article: typeof data.article === 'string' ? data.article : null,
    articleLabel: typeof data.article_label === 'string' ? data.article_label : 'Read the article',
    source: typeof data.source === 'string' ? data.source : null,
    sourceDate: typeof data.source_date === 'string' ? data.source_date : null,
    slides: data.slides.map((x) => imageRef(x, where))
  };
}

/** Every web story, newest first. */
export function allWebStories() {
  return (cache.webStories ||= filesIn(WEB_STORIES_DIR, ['.md']).map(loadWebStory).sort(newestFirst));
}
export const publishedWebStories = () => allWebStories().filter((p) => !p.draft);

/** Every story, newest first, with its address. Drafts are built as pages but never listed. */
export function allStories() {
  return STORIES
    .map((s) => ({ ...s, url: `/blog/success-stories/${s.slug}/` }))
    .sort((a, b) => (a.date === b.date ? a.slug.localeCompare(b.slug) : b.date.localeCompare(a.date)));
}
export const publishedStories = () => allStories().filter((s) => !s.draft);

/** Markdown for the prose fields of a story (links, bold, lists, paragraphs). */
export const prose = (text) => renderMarkdown(String(text).trim()).html;
