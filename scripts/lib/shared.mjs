// Small pieces every generated page shares: escaping, icons, prices, the <head> script, the icon sprite and
// the JSON-LD. The nav, footer and page shell of the current design are in next-shell.mjs.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, CURRENCIES, DEFAULT_CURRENCY, allOffers, money } from '../../data/solutions.js';
import { FAQ } from '../../data/faq.js';

const here = path.dirname(fileURLToPath(import.meta.url));
export const root = path.join(here, '..', '..');
export const partial = (name) => fs.readFileSync(path.join(here, '..', 'partials', name), 'utf8').replace(/\s+$/, '');

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const icon = (name, cls = '') => `<svg${cls ? ` class="${cls}"` : ''} aria-hidden="true"><use href="#i-${name}"></use></svg>`;
export const ind = (s, n) => s.split('\n').map((l) => (l ? ' '.repeat(n) + l : l)).join('\n');
export const pad2 = (n) => String(n).padStart(2, '0');
export const offersOf = (s) => allOffers().filter((o) => o.solution.id === s.id);
export const startUrl = (offerId) => `/start/?plan=${offerId}&amp;cur=${DEFAULT_CURRENCY}`;
export const unitWords = (s) => (s.unit.startsWith('/') ? 'a month' : s.unit);
export const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1);

// All three currencies are in the HTML; CSS shows the one in <html data-cur> (dollars without JS).
export const price = (from) => `<span class="price">${CURRENCIES.map((c) => `<span data-c="${c.id}">${money(c.id, from[c.id])}</span>`).join('<i class="price__sep"> · </i>')}</span>`;

export const BLOG = { hub: '/blog/', insights: '/blog/insights/', cases: '/blog/case-studies/', webStories: '/blog/web-stories/', stories: '/blog/success-stories/', feed: '/blog/feed.xml' };

export const headScriptBlock = () => `<script>\n${ind(partial('head.js'), 2)}\n</script>`;
export const spriteBlock = () => partial('sprite.html');

export const faqSchema = (list, id) => ({
  '@type': 'FAQPage',
  '@id': id,
  mainEntity: list.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
});

export const ld = (graph) => `<script type="application/ld+json">\n${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2)}\n</script>`;

export const ORG = {
  '@type': 'Organization',
  '@id': `${SITE}/#org`,
  name: 'SearchWin.ai',
  url: `${SITE}/`,
  logo: `${SITE}/assets/img/apple-touch-icon.png`,
  email: 'hi@searchwin.ai',
  description: 'A human + AI agents platform for organic lead generation from AI search and Google: AI search optimization for your website and the outside sources AI reads, and hubs of organic conversion pages built around high-intent questions.',
  knowsAbout: ['Organic lead generation', 'AI search optimization', 'Generative engine optimization', 'Conversion pages', 'Local SEO', 'Google Business Profile']
};
export const WEBSITE = { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'SearchWin.ai' };

export { FAQ };
