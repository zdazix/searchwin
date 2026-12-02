// The blog: /blog/ (hub), Insights, Case studies, Web stories (content/) and Success stories (data/stories.js).
//
//   /blog/                              the hub: latest articles, case studies and web stories
//   /blog/insights/                     every article
//   /blog/insights/{slug}/              an article
//   /blog/case-studies/                 every case study
//   /blog/case-studies/{slug}/          a case study (the same page as an article)
//   /blog/web-stories/                  every web story
//   /blog/web-stories/{slug}/           a web story: its slides in a player, with a link to its article
//   /blog/success-stories/              every published story (an honest empty state until there is one)
//   /blog/success-stories/{slug}/       a story, on a template built to move the reader to the next step
//   /blog/feed.xml                      RSS of the articles and case studies
//
// Drafts are written as pages, so they can be read at their address, but they are not listed, not in the
// sitemap or the feed, and they carry noindex. The look is the one of the whole site (next-shell.mjs).

import { SITE, AUDIENCES, BOOKING_URL, findSolution } from '../../data/solutions.js';
import { allInsights, publishedInsights, allCases, publishedCases, allWebStories, publishedWebStories, allStories, publishedStories, formatDate, prose } from './content.mjs';
import { esc, icon, ind, pad2, price, lower, offersOf, startUrl, ld, ORG, WEBSITE, BLOG } from './shared.mjs';
import { arrow, dots, sq, tag, shell, finalCta, crumbs } from './next-shell.mjs';

const FEED_LINK = `<link rel="alternate" type="application/rss+xml" href="${BLOG.feed}" title="searchwin.ai Insights and case studies">`;
const DISCLAIMER = 'These are this client’s results. Yours depend on your market, your competition and where you start. We don’t promise a number.';

/* ---------------------------------------------------------------- pieces */

const crumbSchema = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ label: 'searchwin.ai', href: '/' }, ...items].map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.label, item: `${SITE}${it.href}` }))
});

// Each card gets a tone of the one gradient, in turn, and a small window with the article's tag on it
const TONES = ['sky', 'dusk', 'mint', 'peach'];
const TAG_ICON = { 'AI search': 'eye', 'High-intent search': 'search', 'Conversion pages': 'doc' };

function postCard(p, level = 3, k = 0) {
  const cover = p.image
    ? [`  <div class="post__cover post__cover--img" aria-hidden="true">`,
       `    <img src="${p.image.src}" alt="" width="${p.image.w}" height="${p.image.h}" loading="lazy" decoding="async">`,
       `    <span class="post__chip">${esc(p.tag)}</span>`,
       `  </div>`]
    : [`  <div class="post__cover" aria-hidden="true">`,
       `    <div class="post__win">${dots}<span class="post__tag">${sq(TAG_ICON[p.tag] || 'doc', 'ink')}${esc(p.tag)}</span><i></i><i></i><i></i></div>`,
       `  </div>`];
  return [
    `<article class="post post--${TONES[k % TONES.length]}${p.section === 'case-studies' ? ' post--case' : ''}" data-reveal>`,
    ...cover,
    `  <div class="post__body">`,
    `    <p class="post__meta"><time datetime="${p.date}">${formatDate(p.date)}</time><span>${p.minutes} min read</span></p>`,
    `    <h${level} class="post__title"><a href="${p.url}">${esc(p.title)}</a></h${level}>`,
    `    <p class="post__text">${esc(p.description)}</p>`,
    `    <p class="more" aria-hidden="true">${p.section === 'case-studies' ? 'Read the case study' : 'Read the article'}${arrow}</p>`,
    `  </div>`,
    `</article>`
  ].join('\n');
}

/** A web story in a list: its poster, upright like a phone screen. */
function webStoryCard(w, level = 3) {
  return [
    `<article class="wscard" data-reveal>`,
    `  <div class="wscard__poster">`,
    `    <img src="${w.poster.src}" alt="" width="${w.poster.w}" height="${w.poster.h}" loading="lazy" decoding="async">`,
    `    <span class="wscard__count" aria-hidden="true">${w.slides.length} slides</span>`,
    `  </div>`,
    `  <h${level} class="wscard__title"><a href="${w.url}">${esc(w.title)}</a></h${level}>`,
    `  <p class="wscard__meta"><time datetime="${w.date}">${formatDate(w.date)}</time></p>`,
    `</article>`
  ].join('\n');
}

const solutionNames = (s) => s.solutions.map((id) => findSolution(id).name).join(' + ');

function storyCard(s, level = 3, k = 0) {
  return [
    `<article class="post post--story post--${TONES[k % TONES.length]}" data-reveal>`,
    `  <div class="post__cover">`,
    `    <ul class="post__metrics">`,
    ...s.metrics.slice(0, 2).map((m) => `      <li><b>${esc(m.value)}</b><span>${esc([m.unit, m.label].filter(Boolean).join(' '))}</span></li>`),
    `    </ul>`,
    `  </div>`,
    `  <div class="post__body">`,
    `    <p class="post__meta"><span>${esc(s.client.industry)}</span><span>${esc(s.client.location)}</span></p>`,
    `    <h${level} class="post__title"><a href="${s.url}">${esc(s.title)}</a></h${level}>`,
    `    <p class="post__text">${esc(solutionNames(s))}</p>`,
    `    <p class="more" aria-hidden="true">Read the story${arrow}</p>`,
    `  </div>`,
    `</article>`
  ].join('\n');
}

/** The "free AI check" box inside a story or an article. */
function ctaBox(title, text, location) {
  return [
    `<aside class="ctabox" aria-label="Free AI check">`,
    `  <div class="wash wash--side" aria-hidden="true"><i></i><i></i><i></i></div>`,
    `  <div>`,
    `    <p class="ctabox__title">${esc(title)}</p>`,
    `    <p class="ctabox__text">${esc(text)}</p>`,
    `  </div>`,
    `  <a class="btn btn--white" href="/ai-check/" data-ai-check="${location}">${icon('search', 'ico')}Run a free AI check</a>`,
    `</aside>`
  ].join('\n');
}

/** The card that stays in view next to the text on a desktop. */
function sideCta(title, text, location, offerId) {
  return [
    `<div class="sidecta">`,
    `  <p class="sidecta__title">${esc(title)}</p>`,
    `  <p>${esc(text)}</p>`,
    `  <a class="btn btn--block" href="/ai-check/" data-ai-check="${location}">${icon('search', 'ico')}Run a free AI check</a>`,
    ...(offerId ? [`  <a class="btn btn--ghost btn--block" href="${startUrl(offerId)}" data-plan-cta="${offerId}">Get a fixed quote</a>`] : []),
    `  <p class="sidecta__note">Free, 2 minutes, no email needed.</p>`,
    `</div>`
  ].join('\n');
}

/** The solution behind a story or next to an article, with its starting price and both next steps. */
function solutionRef(solution, offer, label) {
  return [
    `<section class="sec sec--ref" aria-labelledby="solref-title">`,
    `  <div class="wrap">`,
    `    <div class="solref" data-reveal>`,
    `      <div class="solref__main">`,
    `        <h2 class="h-lg" id="solref-title">${esc(solution.name)}</h2>`,
    `        <p class="lead">${esc(solution.card.text)}</p>`,
    `        <ul class="sol__points">`,
    ...solution.card.points.map((x) => `          <li>${sq('check', 'sky')}${esc(x)}</li>`),
    `        </ul>`,
    `      </div>`,
    `      <div class="solref__side">`,
    `        <div class="wash wash--side" aria-hidden="true"><i></i><i></i><i></i></div>`,
    `        <div class="plan">`,
    `          <p class="lbl">${esc(offer.audience ? AUDIENCES[offer.audience].label : lower(solution.kind))}</p>`,
    `          <p class="plan__price"><span class="plan__from">from</span>${price(offer.from)}<span class="plan__unit">${esc(solution.unit)}</span></p>`,
    `          <a class="btn btn--block" href="${startUrl(offer.id)}" data-plan-cta="${offer.id}">Get a fixed quote${arrow}</a>`,
    `          <a class="btn btn--ghost btn--block" href="${solution.url}" data-solution="${solution.id}">See ${esc(solution.name)}</a>`,
    `          <p class="plan__note">${esc(solution.billing)}</p>`,
    `        </div>`,
    `      </div>`,
    `    </div>`,
    `  </div>`,
    `</section>`
  ].join('\n');
}

const closing = (location, title, quote) => finalCta({ title: title || 'See what AI says about your business.', location, quote });

/** A story on a phone: a bar that stays at the bottom once the reader is past the top of the page.
    The nav already carries the free check, so the bar offers the other step: a quote. */
const stickyBar = (text, offerId) => [
  `<div class="stickybar" data-stickybar hidden>`,
  `  <p>${esc(text)}</p>`,
  `  <a class="btn btn--white btn--sm" href="${startUrl(offerId)}" data-plan-cta="${offerId}">Get a quote</a>`,
  `</div>`
].join('\n');

function listHero(title, lead, trail) {
  return [
    `<section class="bhero" id="top" aria-labelledby="hero-title">`,
    `  <div class="bhero__panel">`,
    `    <div class="wash" aria-hidden="true"><i></i><i></i><i></i></div>`,
    `    <div class="wrap bhero__inner">`,
    ...(trail.length ? [ind(crumbs(trail), 6)] : []),
    `      <h1 class="bhero__title" id="hero-title">${esc(title)}</h1>`,
    `      <p class="hero__lead">${esc(lead)}</p>`,
    `    </div>`,
    `  </div>`,
    `</section>`
  ].join('\n');
}

function listSection(id, title, more, cards) {
  return [
    `<section class="sec sec--list" aria-labelledby="${id}-title">`,
    `  <div class="wrap">`,
    `    <header class="listhead" data-reveal>`,
    `      <h2 class="h-lg" id="${id}-title">${esc(title)}</h2>`,
    ...(more ? [`      <a class="more" href="${more.href}">${esc(more.label)}${arrow}</a>`] : []),
    `    </header>`,
    `    <div class="postgrid">`,
    ind(cards, 6),
    `    </div>`,
    `  </div>`,
    `</section>`
  ].join('\n');
}

const articleSchema = (type, p, url, section) => ({
  '@type': type,
  '@id': `${url}#article`,
  headline: p.title,
  description: p.description,
  datePublished: p.date,
  dateModified: p.updated || p.date,
  articleSection: section,
  inLanguage: 'en',
  mainEntityOfPage: url,
  image: `${SITE}${p.image ? p.image.src : p.poster ? p.poster.src : '/assets/img/og.png'}`,
  ...(p.tags && p.tags.length > 1 ? { keywords: p.tags.join(', ') } : {}),
  author: p.author ? { '@type': 'Person', name: p.author } : { '@id': `${SITE}/#org` },
  publisher: { '@id': `${SITE}/#org` }
});

const faqPageSchema = (p, url) => ({
  '@type': 'FAQPage',
  '@id': `${url}#faq`,
  mainEntity: p.faq.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } }))
});

/* ---------------------------------------------------------------- hub and lists */

const HUB = { label: 'Blog', href: BLOG.hub };
const INSIGHTS = { label: 'Insights', href: BLOG.insights };
const CASES = { label: 'Case studies', href: BLOG.cases };
const WEB_STORIES = { label: 'Web stories', href: BLOG.webStories };
const STORIES = { label: 'Success stories', href: BLOG.stories };
const SECTION = {
  insights: { crumb: INSIGHTS, nav: 'insights', page: 'insight', all: 'All insights', more: 'Keep reading', schema: 'BlogPosting', name: 'Insights', list: () => publishedInsights() },
  'case-studies': { crumb: CASES, nav: 'cases', page: 'case', all: 'All case studies', more: 'More case studies', schema: 'Article', name: 'Case studies', list: () => publishedCases() }
};

function hubPage() {
  const posts = publishedInsights();
  const cases = publishedCases();
  const webStories = publishedWebStories();
  const stories = publishedStories();
  const title = 'Blog: Insights, Case Studies and Web Stories | searchwin.ai';
  const description = 'Insights on getting leads from AI search and Google, case studies with the numbers behind them, and short web stories.';
  const main = [
    listHero('Leads from AI search and Google.', 'How buyers ask AI who to choose, and how to be the answer.', []),
    ``,
    listSection('insights', 'Insights', { href: BLOG.insights, label: 'All insights' }, posts.slice(0, 6).map((p, k) => postCard(p, 3, k)).join('\n')),
    ...(cases.length ? [``, listSection('cases', 'Case studies', { href: BLOG.cases, label: 'All case studies' }, cases.slice(0, 3).map((p, k) => postCard(p, 3, k)).join('\n'))] : []),
    ...(webStories.length ? [``, storyRow('webstories', 'Web stories', { href: BLOG.webStories, label: 'All web stories' }, webStories.slice(0, 6))] : []),
    ...(stories.length ? [``, listSection('stories', 'Success stories', { href: BLOG.stories, label: 'All success stories' }, stories.slice(0, 3).map((s, k) => storyCard(s, 3, k)).join('\n'))] : []),
    ``,
    closing('blog-final')
  ].join('\n');
  return shell({
    title, description, url: BLOG.hub, og: 'Insights and success stories', page: 'blog', nav: 'blog', head: FEED_LINK,
    source: 'content/insights/ and data/stories.js',
    schema: ld([ORG, WEBSITE, { '@type': 'Blog', '@id': `${SITE}${BLOG.hub}#blog`, url: `${SITE}${BLOG.hub}`, name: 'searchwin.ai blog', description, publisher: { '@id': `${SITE}/#org` } }, crumbSchema([HUB])]),
    main
  });
}

function insightsIndex() {
  const posts = publishedInsights();
  const title = 'Insights: Leads from AI Search and Google | searchwin.ai';
  const description = 'Practical articles on organic lead generation in the AI search era: high-intent questions, organic conversion pages, AI search optimization and how to measure enquiries.';
  const main = [
    listHero('Insights', 'Practical articles on high-intent questions, pages that convert and counting enquiries.', [HUB]),
    ``,
    `<section class="sec sec--list" aria-label="Articles">`,
    `  <div class="wrap">`,
    `    <div class="postgrid">`,
    ind(posts.map((p, k) => postCard(p, 2, k)).join('\n'), 6),
    `    </div>`,
    `  </div>`,
    `</section>`,
    ``,
    closing('insights-final')
  ].join('\n');
  return shell({
    title, description, url: BLOG.insights, og: 'Insights: leads from AI search and Google', page: 'insights', nav: 'insights', head: FEED_LINK,
    source: 'content/insights/',
    schema: ld([ORG, WEBSITE,
      { '@type': 'CollectionPage', '@id': `${SITE}${BLOG.insights}#page`, url: `${SITE}${BLOG.insights}`, name: title, description, isPartOf: { '@id': `${SITE}/#website` } },
      { '@type': 'ItemList', itemListElement: posts.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}${p.url}`, name: p.title })) },
      crumbSchema([HUB, INSIGHTS])]),
    main
  });
}

function casesIndex() {
  const posts = publishedCases();
  const title = 'Case Studies: Leads from AI Search and Google | searchwin.ai';
  const description = 'Case studies from B2B, SaaS, manufacturing and ecommerce: how each business got found in AI search and Google, and the leads that followed.';
  const main = [
    listHero('Case studies', 'How businesses got found in AI search and Google, and the leads that followed.', [HUB]),
    ``,
    `<section class="sec sec--list" aria-label="Case studies">`,
    `  <div class="wrap">`,
    `    <div class="postgrid">`,
    ind(posts.map((p, k) => postCard(p, 2, k)).join('\n'), 6),
    `    </div>`,
    `  </div>`,
    `</section>`,
    ``,
    closing('cases-final')
  ].join('\n');
  return shell({
    title, description, url: BLOG.cases, og: 'Case studies', page: 'cases', nav: 'cases', head: FEED_LINK,
    source: 'content/case-studies/',
    schema: ld([ORG, WEBSITE,
      { '@type': 'CollectionPage', '@id': `${SITE}${BLOG.cases}#page`, url: `${SITE}${BLOG.cases}`, name: title, description, isPartOf: { '@id': `${SITE}/#website` } },
      { '@type': 'ItemList', itemListElement: posts.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}${p.url}`, name: p.title })) },
      crumbSchema([HUB, CASES])]),
    main
  });
}

/** A row of web story posters with a link to all of them. */
function storyRow(id, title, more, list) {
  return [
    `<section class="sec sec--list" aria-labelledby="${id}-title">`,
    `  <div class="wrap">`,
    `    <header class="listhead" data-reveal>`,
    `      <h2 class="h-lg" id="${id}-title">${esc(title)}</h2>`,
    ...(more ? [`      <a class="more" href="${more.href}">${esc(more.label)}${arrow}</a>`] : []),
    `    </header>`,
    `    <div class="wsgrid">`,
    ind(list.map((w) => webStoryCard(w, 3)).join('\n'), 6),
    `    </div>`,
    `  </div>`,
    `</section>`
  ].join('\n');
}

function webStoriesIndex() {
  const list = publishedWebStories();
  const title = 'Web Stories: AI Search in a Few Slides | searchwin.ai';
  const description = 'Short web stories on AI search, GEO and organic lead generation. A few slides each, with a link to the full article.';
  const main = [
    listHero('Web stories', 'AI search and organic leads in a few slides. Each one links to the full article.', [HUB]),
    ``,
    `<section class="sec sec--list" aria-label="Web stories">`,
    `  <div class="wrap">`,
    `    <div class="wsgrid">`,
    ind(list.map((w) => webStoryCard(w, 2)).join('\n'), 6),
    `    </div>`,
    `  </div>`,
    `</section>`,
    ``,
    closing('webstories-final')
  ].join('\n');
  return shell({
    title, description, url: BLOG.webStories, og: 'Web stories', page: 'webstories', nav: 'webstories',
    source: 'content/web-stories/',
    schema: ld([ORG, WEBSITE,
      { '@type': 'CollectionPage', '@id': `${SITE}${BLOG.webStories}#page`, url: `${SITE}${BLOG.webStories}`, name: title, description, isPartOf: { '@id': `${SITE}/#website` } },
      { '@type': 'ItemList', itemListElement: list.map((w, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}${w.url}`, name: w.title })) },
      crumbSchema([HUB, WEB_STORIES])]),
    main
  });
}

function storiesIndex() {
  const stories = publishedStories();
  const title = 'Success Stories: Leads from AI Search and Google | searchwin.ai';
  const description = 'Client stories with their numbers: where AI named them before and after, what we shipped, and the enquiries that followed.';
  const list = stories.length
    ? [
      `<section class="sec sec--list" aria-label="Stories">`,
      `  <div class="wrap">`,
      `    <div class="postgrid">`,
      ind(stories.map((s, k) => storyCard(s, 2, k)).join('\n'), 6),
      `    </div>`,
      `    <p class="excluded" data-reveal>${esc(DISCLAIMER.replace('this client’s results', 'each client’s own results'))}</p>`,
      `  </div>`,
      `</section>`
    ]
    : [
      `<section class="sec sec--list" aria-label="Stories">`,
      `  <div class="wrap">`,
      `    <div class="blogempty" data-reveal>`,
      `      <div class="blogempty__text">`,
      `        <h2 class="h-md">The first client stories are on their way.</h2>`,
      `        <p>We publish a story only when the client has approved its name, its words and every number in it.</p>`,
      `        <div class="blogempty__actions">`,
      `          <a class="btn" href="/ai-check/" data-ai-check="stories-empty">${icon('search', 'ico')}Run a free AI check</a>`,
      `          <a class="more" href="${BLOG.insights}">Read the insights${arrow}</a>`,
      `        </div>`,
      `      </div>`,
      `      <div class="blogempty__pic" aria-hidden="true">`,
      `        <div class="win">`,
      `          <div class="win__bar">${dots}<p class="win__title">story · before it is published</p></div>`,
      `          <ul class="check__rows">`,
      `            <li>${sq('user', 'lav')}<p><b>The client’s name</b><small>Approved by the client</small></p>${tag('Required', 'no')}</li>`,
      `            <li>${sq('pen', 'lav')}<p><b>Their words</b><small>Approved by the client</small></p>${tag('Required', 'no')}</li>`,
      `            <li>${sq('chart', 'lav')}<p><b>Every number</b><small>With its source and period</small></p>${tag('Required', 'no')}</li>`,
      `          </ul>`,
      `        </div>`,
      `      </div>`,
      `    </div>`,
      `  </div>`,
      `</section>`
    ];
  const main = [
    listHero('Success stories', 'The same AI questions before and after, what we shipped, and the enquiries that followed.', [HUB]),
    ``,
    ...list,
    ``,
    closing('stories-final')
  ].join('\n');
  return shell({
    title, description, url: BLOG.stories, og: 'Success stories', page: 'stories', nav: 'stories',
    // Nothing to index until the first story is published
    robots: stories.length ? undefined : 'noindex, follow',
    source: 'data/stories.js',
    schema: ld([ORG, WEBSITE,
      { '@type': 'CollectionPage', '@id': `${SITE}${BLOG.stories}#page`, url: `${SITE}${BLOG.stories}`, name: title, description, isPartOf: { '@id': `${SITE}/#website` } },
      ...(stories.length ? [{ '@type': 'ItemList', itemListElement: stories.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}${s.url}`, name: s.title })) }] : []),
      crumbSchema([HUB, STORIES])]),
    main
  });
}

/* ---------------------------------------------------------------- an article */

function insightPage(p) {
  const sec = SECTION[p.section];
  const url = `${SITE}${p.url}`;
  const solution = p.solution ? findSolution(p.solution) : null;
  const offer = solution ? offersOf(solution)[0] : null;
  const box = ctaBox('Does AI name your business?', 'Ask ChatGPT three real questions about your business. Free, 2 minutes, no email.', `${sec.page}-inline`);
  const body = p.html.includes('<p>[[cta]]</p>') ? p.html.replace('<p>[[cta]]</p>', box) : p.html;
  // A post that ends on its own call to action does not get a second box under it
  const endBox = body.includes('class="art-cta"') ? [] : [ind(ctaBox('See where you stand today.', 'The free AI check shows who ChatGPT names when buyers ask about you.', `${sec.page}-end`), 6)];
  const related = sec.list().filter((x) => x.slug !== p.slug).slice(0, 3);
  const by = p.author ? esc(p.author) : 'the searchwin.ai team';
  const main = [
    `<article class="article" data-post="${p.slug}">`,
    `<header class="article-hero" id="top">`,
    `  <div class="wrap article-hero__inner">`,
    ...(p.draft ? [`    <p class="draftnote">Draft. This article is not listed on the site and search engines are asked not to index it.</p>`] : []),
    ind(crumbs([HUB, sec.crumb]), 4),
    `    <p class="article-hero__meta">${tag(esc(p.tag), 'sky')}<time datetime="${p.date}">${formatDate(p.date)}</time><span>${p.minutes} min read</span></p>`,
    `    <h1 class="article-hero__title" id="hero-title">${esc(p.title)}</h1>`,
    `    <p class="lead">${esc(p.description)}</p>`,
    `    <p class="article-hero__by"><span class="msg__ava">${esc(by.charAt(0).toLowerCase())}</span>By ${by}${p.updated ? ` · Updated <time datetime="${p.updated}">${formatDate(p.updated)}</time>` : ''}</p>`,
    `  </div>`,
    ...(p.image ? [`  <figure class="wrap article-hero__cover"><img src="${p.image.src}" alt="${esc(p.imageAlt)}" width="${p.image.w}" height="${p.image.h}" fetchpriority="high" decoding="async"></figure>`] : []),
    `</header>`,
    ``,
    `<div class="article__body">`,
    `  <div class="wrap article__grid">`,
    `    <div class="article__main">`,
    ...(p.takeaways.length ? [
      `      <aside class="takeaways" aria-labelledby="takeaways-title">`,
      `        <p class="takeaways__title" id="takeaways-title">${sq('check', 'lime')}Key takeaways</p>`,
      `        <ul>`,
      ...p.takeaways.map((t) => `          <li>${esc(t)}</li>`),
      `        </ul>`,
      `      </aside>`
    ] : []),
    `      <div class="prose${p.format === 'html' ? ' prose--html' : ''}">`,
    ind(body, 8),
    `      </div>`,
    ...endBox,
    `    </div>`,
    `    <aside class="article__aside">`,
    ...(p.toc.length > 1 ? [
      `      <nav class="toc" aria-label="On this page">`,
      `        <p class="toc__title lbl">On this page</p>`,
      `        <ol>`,
      ...p.toc.map((t) => `          <li><a href="#${t.id}">${t.text}</a></li>`),
      `        </ol>`,
      `      </nav>`
    ] : []),
    ind(sideCta('Does AI name your business?', 'See what ChatGPT says when customers ask who to choose.', `${sec.page}-aside`), 6),
    `    </aside>`,
    `  </div>`,
    `</div>`,
    `</article>`,
    ...(solution ? [``, solutionRef(solution, offer, 'The solution for this')] : []),
    ...(related.length ? [``, listSection('related', sec.more, { href: sec.crumb.href, label: sec.all }, related.map((x, k) => postCard(x, 3, k)).join('\n'))] : []),
    ``,
    closing(`${sec.page}-final`)
  ].join('\n');
  return shell({
    title: `${p.title} | searchwin.ai`, description: p.description, url: p.url, og: p.title, ogType: 'article',
    page: sec.page, nav: sec.nav, head: FEED_LINK,
    robots: p.draft ? 'noindex, follow' : undefined,
    source: `content/${p.section}/${p.slug}.${p.format}`,
    image: p.image || undefined,
    schema: ld([ORG, WEBSITE, articleSchema(sec.schema, p, url, sec.name), ...(p.faq.length ? [faqPageSchema(p, url)] : []), crumbSchema([HUB, sec.crumb, { label: p.title, href: p.url }])]),
    main
  });
}

/* ---------------------------------------------------------------- a web story */

function webStoryPage(w) {
  const url = `${SITE}${w.url}`;
  const n = w.slides.length;
  const others = publishedWebStories().filter((x) => x.slug !== w.slug).slice(0, 6);
  const article = w.article ? [...allInsights(), ...allCases()].find((p) => p.url === w.article.replace(/#.*$/, '')) : null;
  const main = [
    `<article class="wstory" data-webstory="${w.slug}">`,
    `  <div class="wrap wstory__grid">`,
    `    <div class="wstory__stage">`,
    `      <div class="wsplayer" data-wsplayer style="--ratio:${w.slides[0].w}/${w.slides[0].h}">`,
    `        <div class="wsplayer__bars" aria-hidden="true">${w.slides.map(() => '<span><i></i></span>').join('')}</div>`,
    `        <ol class="wsplayer__track" tabindex="0" aria-label="${esc(w.title)}: ${n} slides. Use the arrow keys to move between them.">`,
    ...w.slides.map((x, i) => `          <li class="wsplayer__slide" aria-roledescription="slide" aria-label="${i + 1} of ${n}"><img src="${x.src}" alt="Slide ${i + 1} of ${n}: ${esc(w.title)}" width="${x.w}" height="${x.h}"${i ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async"></li>`),
    `        </ol>`,
    `        <button class="wsplayer__btn wsplayer__btn--prev" type="button" data-ws-prev aria-label="Previous slide">${icon('arrow', 'ico')}</button>`,
    `        <button class="wsplayer__btn wsplayer__btn--next" type="button" data-ws-next aria-label="Next slide">${icon('arrow', 'ico')}</button>`,
    `        <button class="wsplayer__pause" type="button" data-ws-pause aria-pressed="false" hidden><span class="wsplayer__pause-on">Pause</span><span class="wsplayer__pause-off">Play</span></button>`,
    `        <p class="wsplayer__count" aria-live="polite"><span data-ws-n>1</span> / ${n}</p>`,
    `      </div>`,
    ...(w.article ? [`      <a class="btn btn--block wstory__more" href="${w.article}" data-webstory-more="${w.slug}">${esc(w.articleLabel)}${arrow}</a>`] : []),
    `    </div>`,
    `    <div class="wstory__head">`,
    ind(crumbs([HUB, WEB_STORIES]), 6),
    `      <p class="article-hero__meta"><time datetime="${w.date}">${formatDate(w.date)}</time><span>${n} slides</span></p>`,
    `      <h1 class="article-hero__title" id="hero-title">${esc(w.title)}</h1>`,
    `    </div>`,
    `    <div class="wstory__text">`,
    `      <p class="lead">${esc(w.description)}</p>`,
    ...(w.author ? [`      <p class="article-hero__by"><span class="msg__ava">${esc(w.author.charAt(0).toLowerCase())}</span>By ${esc(w.author)}</p>`] : []),
    ...(article ? [
      `      <div class="wstory__article">`,
      `        <p class="lbl">The full article</p>`,
      `        <a href="${article.url}">${esc(article.title)}</a>`,
      `        <p>${esc(article.description)}</p>`,
      `      </div>`
    ] : []),
    ind(sideCta('Does AI name your business?', 'See what ChatGPT says when customers ask who to choose.', 'webstory-aside'), 6),
    `    </div>`,
    `  </div>`,
    `</article>`,
    ...(others.length ? [``, storyRow('more', 'More web stories', { href: BLOG.webStories, label: 'All web stories' }, others)] : []),
    ``,
    closing('webstory-final')
  ].join('\n');
  return shell({
    title: `${w.title} | searchwin.ai`, description: w.description, url: w.url, og: w.title, ogType: 'article',
    page: 'webstory', nav: 'webstories',
    robots: w.draft ? 'noindex, follow' : undefined,
    source: `content/web-stories/${w.slug}.md`,
    image: w.poster,
    schema: ld([ORG, WEBSITE, articleSchema('Article', { ...w, image: w.poster }, url, 'Web stories'), crumbSchema([HUB, WEB_STORIES, { label: w.title, href: w.url }])]),
    main
  });
}

/* ---------------------------------------------------------------- a success story */

function storyPage(s) {
  const url = `${SITE}${s.url}`;
  const solution = findSolution(s.solutions[0]);
  const offer = offersOf(solution).find((o) => o.audience === s.audience) || offersOf(solution)[0];
  const others = publishedStories().filter((x) => x.slug !== s.slug).slice(0, 3);
  const posts = publishedInsights().slice(0, 3);
  const state = (v) => (/^not /i.test(v) ? tag(esc(v), 'no') : tag(esc(v), 'ok'));
  const glance = [
    ['Client', esc(s.client.name)],
    ['Industry', esc(s.client.industry)],
    ['Location', esc(s.client.location)],
    ...(s.client.size ? [['Size', esc(s.client.size)]] : []),
    ['Solution', s.solutions.map((id) => { const x = findSolution(id); return `<a href="${x.url}" data-solution="${x.id}">${esc(x.name)}</a>`; }).join(', ')],
    ['Timeline', esc(s.period)],
    ['Engines checked', esc(s.engines)]
  ];
  const more = others.length
    ? listSection('more', 'More success stories', { href: BLOG.stories, label: 'All success stories' }, others.map((x, k) => storyCard(x, 3, k)).join('\n'))
    : posts.length ? listSection('more', 'How the work is done', { href: BLOG.insights, label: 'All insights' }, posts.map((x, k) => postCard(x, 3, k)).join('\n')) : '';
  const main = [
    `<article class="story" data-story="${s.slug}">`,
    `<header class="story-hero" id="top">`,
    `  <div class="story-hero__panel">`,
    `    <div class="wash" aria-hidden="true"><i></i><i></i><i></i></div>`,
    `    <div class="wrap story-hero__inner">`,
    ...(s.sample ? [`      <p class="draftnote"><b>Sample story.</b> The business and every number on this page are illustrative. It shows the layout of a client story and is not a real client.</p>`]
      : s.draft ? [`      <p class="draftnote"><b>Draft.</b> This story is not listed on the site and search engines are asked not to index it.</p>`] : []),
    ind(crumbs([HUB, STORIES]), 6),
    `      <ul class="story-hero__chips">`,
    `        <li>${esc(s.client.industry)}</li><li>${esc(s.client.location)}</li><li>${esc(solutionNames(s))}</li>`,
    `      </ul>`,
    `      <h1 class="story-hero__title" id="hero-title">${esc(s.title)}</h1>`,
    `      <p class="hero__lead">${esc(s.description)}</p>`,
    `      <ul class="story-metrics" aria-label="Results">`,
    ...s.metrics.map((m) => `        <li><p class="story-metrics__value">${esc(m.value)}${m.unit ? `<span>${esc(m.unit)}</span>` : ''}</p><p class="story-metrics__label">${esc(m.label)}</p></li>`),
    `      </ul>`,
    `      <div class="story-hero__ctas">`,
    `        <a class="btn btn--lg btn--white" href="/ai-check/" data-ai-check="story-hero">${icon('search', 'ico')}Run a free AI check</a>`,
    `        <a class="btn btn--lg btn--glass" href="${startUrl(offer.id)}" data-plan-cta="${offer.id}">Get a fixed quote</a>`,
    `      </div>`,
    `      <p class="story-hero__note">The check is free, takes 2 minutes and needs no email.</p>`,
    `    </div>`,
    `  </div>`,
    `</header>`,
    ``,
    `<div class="story__body">`,
    `  <div class="wrap story__grid">`,
    `    <div class="story__main">`,
    `      <figure class="story-quote">`,
    `        <blockquote><p>“${esc(s.quote.text)}”</p></blockquote>`,
    `        <figcaption><span class="msg__ava">${esc(s.quote.name.charAt(0).toLowerCase())}</span><span><b>${esc(s.quote.name)}</b>${s.quote.role ? `${esc(s.quote.role)}` : ''}</span></figcaption>`,
    `      </figure>`,
    ``,
    `      <section class="prose" aria-labelledby="challenge">`,
    `        <h2 id="challenge">The challenge</h2>`,
    ind(prose(s.challenge), 8),
    `      </section>`,
    ``,
    `      <section class="prose" aria-labelledby="work">`,
    `        <h2 id="work">What we did</h2>`,
    ...(s.workIntro ? [ind(prose(s.workIntro), 8)] : []),
    `        <ol class="worklist">`,
    ...s.work.map((x, k) => `          <li><span class="worklist__n">${pad2(k + 1)}</span>${esc(x)}</li>`),
    `        </ol>`,
    `      </section>`,
    ``,
    ind(ctaBox('Where does AI put your business today?', 'We started here by asking AI the buyers’ questions. Run the same check in 2 minutes.', 'story-mid'), 6),
    ``,
    `      <section class="prose" aria-labelledby="results">`,
    `        <h2 id="results">The results</h2>`,
    ind(prose(s.results.intro), 8),
    `        <div class="win story-table">`,
    `          <div class="win__bar">${dots}<p class="win__title">the same questions, before and after</p></div>`,
    `          <table class="rtable">`,
    `            <caption class="sr-only">The same AI questions before and after</caption>`,
    `            <thead><tr><th scope="col">Question</th><th scope="col">Engine</th><th scope="col">Before</th><th scope="col">After</th></tr></thead>`,
    `            <tbody>`,
    ...s.results.rows.map((r) => `              <tr><td>${esc(r.question)}</td><td>${esc(r.engine)}</td><td>${/^not /i.test(r.before) ? tag(esc(r.before), 'no') : tag(esc(r.before))}</td><td>${state(r.after)}</td></tr>`),
    `            </tbody>`,
    `          </table>`,
    ...(s.results.leads && s.results.leads.length ? [
      `          <ul class="story-leads">`,
      ...s.results.leads.map((l) => `            <li><b>${esc(l.n)}</b><span>${esc(l.label)}</span></li>`),
      `          </ul>`
    ] : []),
    `        </div>`,
    `        <p class="story__source">${esc(s.results.source)}</p>`,
    `        <p class="story__disclaimer">${esc(DISCLAIMER)}</p>`,
    `      </section>`,
    ``,
    `      <section class="prose" aria-labelledby="why">`,
    `        <h2 id="why">What made the difference</h2>`,
    `        <ol class="story-takeaways">`,
    ...s.takeaways.map((t, i) => `          <li><span class="story-takeaways__n">${pad2(i + 1)}</span><div><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></div></li>`),
    `        </ol>`,
    `      </section>`,
    ``,
    `      <section class="story-fit" aria-labelledby="fit">`,
    `        <h2 class="h-md" id="fit">Is this close to your business?</h2>`,
    `        <p>The same approach is likely to fit if:</p>`,
    `        <ul class="sol__points">`,
    ...s.fit.map((x) => `          <li>${sq('check', 'lime')}${esc(x)}</li>`),
    `        </ul>`,
    `        <div class="story-fit__actions">`,
    `          <a class="btn" href="/ai-check/" data-ai-check="story-fit">${icon('search', 'ico')}Run a free AI check</a>`,
    `          <a class="more" href="${BOOKING_URL}" target="_blank" rel="noopener" data-booking="story-fit">Or book a 15-minute call${arrow}</a>`,
    `        </div>`,
    `      </section>`,
    `    </div>`,
    ``,
    `    <aside class="story__aside">`,
    `      <div class="win glance">`,
    `        <div class="win__bar">${dots}<p class="win__title">at a glance</p></div>`,
    `        <dl class="kv">`,
    ...glance.map(([k, v]) => `          <dt>${k}</dt><dd>${v}</dd>`),
    `        </dl>`,
    `      </div>`,
    ind(sideCta('Want a result like this?', 'Start by seeing what AI says about your business today.', 'story-aside', offer.id), 6),
    `    </aside>`,
    `  </div>`,
    `</div>`,
    `</article>`,
    ``,
    solutionRef(solution, offer, 'The solution behind this story'),
    ...(more ? [``, more] : []),
    ``,
    closing('story-final', 'Want a result like this for your business?', offer.id)
  ].join('\n');
  return shell({
    title: `${s.title} | searchwin.ai`, description: s.description, url: s.url, og: s.title, ogType: 'article',
    page: 'story', nav: 'stories',
    robots: s.draft ? 'noindex, follow' : undefined,
    source: 'data/stories.js',
    schema: ld([ORG, WEBSITE, articleSchema('Article', s, url, 'Success stories'), crumbSchema([HUB, STORIES, { label: s.title, href: s.url }])]),
    main,
    after: stickyBar('Want a result like this?', offer.id)
  });
}

/* ---------------------------------------------------------------- feed, sitemap, llms.txt */

const xml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function feed() {
  const posts = [...publishedInsights(), ...publishedCases()].sort((a, b) => b.date.localeCompare(a.date));
  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">`,
    `  <channel>`,
    `    <title>searchwin.ai Insights and case studies</title>`,
    `    <link>${SITE}${BLOG.hub}</link>`,
    `    <description>Practical articles and case studies on getting leads from AI search and Google.</description>`,
    `    <language>en</language>`,
    `    <atom:link href="${SITE}${BLOG.feed}" rel="self" type="application/rss+xml"/>`,
    ...posts.map((p) => [
      `    <item>`,
      `      <title>${xml(p.title)}</title>`,
      `      <link>${SITE}${p.url}</link>`,
      `      <guid isPermaLink="true">${SITE}${p.url}</guid>`,
      `      <pubDate>${new Date(`${p.date}T09:00:00Z`).toUTCString()}</pubDate>`,
      `      <description>${xml(p.description)}</description>`,
      `    </item>`
    ].join('\n')),
    `  </channel>`,
    `</rss>`,
    ``
  ].join('\n');
}

/** <url> entries for sitemap.xml: the hub, the lists and every published article and story. */
export function sitemapBlock() {
  const posts = publishedInsights();
  const cases = publishedCases();
  const webStories = publishedWebStories();
  const stories = publishedStories();
  const latest = (list) => list.map((x) => x.updated || x.date).sort().pop();
  const entry = (loc, lastmod, priority) => [`<url>`, `  <loc>${SITE}${loc}</loc>`, ...(lastmod ? [`  <lastmod>${lastmod}</lastmod>`] : []), `  <changefreq>monthly</changefreq>`, `  <priority>${priority}</priority>`, `</url>`].join('\n');
  return [
    entry(BLOG.hub, latest([...posts, ...cases, ...webStories, ...stories]), '0.7'),
    entry(BLOG.insights, latest(posts), '0.7'),
    ...posts.map((p) => entry(p.url, p.updated || p.date, '0.6')),
    ...(cases.length ? [entry(BLOG.cases, latest(cases), '0.8')] : []),
    ...cases.map((p) => entry(p.url, p.updated || p.date, '0.7')),
    ...(webStories.length ? [entry(BLOG.webStories, latest(webStories), '0.5')] : []),
    ...webStories.map((w) => entry(w.url, w.date, '0.4')),
    ...(stories.length ? [entry(BLOG.stories, latest(stories), '0.8')] : []),
    ...stories.map((s) => entry(s.url, s.updated || s.date, '0.8'))
  ].join('\n');
}

export function llmsBlogBlock() {
  const posts = publishedInsights();
  const cases = publishedCases();
  const webStories = publishedWebStories();
  const stories = publishedStories();
  return [
    `## Blog`,
    ``,
    `- [Insights](${SITE}${BLOG.insights}): practical articles on getting leads from AI search and Google.`,
    ...posts.map((p) => `- [${p.title}](${SITE}${p.url}): ${p.description}`),
    ...(cases.length ? [`- [Case studies](${SITE}${BLOG.cases}): how businesses got found in AI search and Google, with their numbers.`] : []),
    ...cases.map((p) => `- [${p.title}](${SITE}${p.url}): ${p.description}`),
    ...(webStories.length ? [`- [Web stories](${SITE}${BLOG.webStories}): short slide stories, each linking to its full article.`] : []),
    ...(stories.length ? [`- [Success stories](${SITE}${BLOG.stories}): client stories with the same AI questions before and after and the enquiries that followed.`] : []),
    ...stories.map((s) => `- [${s.title}](${SITE}${s.url}): ${s.description}`)
  ].join('\n');
}

/** Every blog file, by path. */
export function renderBlog() {
  const out = {
    'blog/index.html': hubPage(),
    'blog/insights/index.html': insightsIndex(),
    'blog/case-studies/index.html': casesIndex(),
    'blog/web-stories/index.html': webStoriesIndex(),
    'blog/success-stories/index.html': storiesIndex(),
    'blog/feed.xml': feed()
  };
  for (const p of allInsights()) out[`blog/insights/${p.slug}/index.html`] = insightPage(p);
  for (const p of allCases()) out[`blog/case-studies/${p.slug}/index.html`] = insightPage(p);
  for (const w of allWebStories()) out[`blog/web-stories/${w.slug}/index.html`] = webStoryPage(w);
  for (const s of allStories()) out[`blog/success-stories/${s.slug}/index.html`] = storyPage(s);
  return out;
}
