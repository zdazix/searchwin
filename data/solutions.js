// The one source of truth for what searchwin.ai sells: three solutions, their starting prices in
// dollars, euros and pounds, and the copy of each solution page. Copy is kept short on purpose:
// a headline, one sentence, and lists of a few words. The long version is in archive/.
//
//   AI Search Sprint   45 days, one-off     your website and the outside sources AI reads
//   AI Search Monthly  month to month       the same two places, kept growing
//   Pages              month to month       a hub of organic conversion pages on your domain
//
// scripts/build-site.mjs (npm run build:home) renders from this file: the solution blocks, FAQ, JSON-LD,
// nav and footer of the homepage, the three solution pages (/sprint/, /monthly/, /pages/), the solutions
// list in llms.txt and the order form on /start/. /api/start checks plan ids against it.
// The homepage shows no prices. Each solution page shows only the starting price ("from").
// Change a price or a line here, then run the build. The test suite fails if a page is stale.

export const SITE = 'https://searchwin.ai';

export const CURRENCIES = [
  { id: 'usd', code: 'USD', symbol: '$', label: '$', name: 'US dollars' },
  { id: 'eur', code: 'EUR', symbol: '€', label: '€', name: 'euros' },
  { id: 'gbp', code: 'GBP', symbol: '£', label: '£', name: 'British pounds' }
];
export const DEFAULT_CURRENCY = 'usd';

export const BOOKING_URL = 'https://calendar.app.google/hFXU93aX327CiGPj9';

export const AUDIENCES = {
  local: {
    id: 'local',
    label: 'Local business',
    title: 'Local businesses',
    who: 'You win customers in a town or region.',
    examples: ['Trades and home services', 'Clinics and dentists', 'Law and accounting firms', 'Gyms and studios', 'Restaurants'],
    questions: ['best dentist near me', 'kitchen remodel company in Austin']
  },
  national: {
    id: 'national',
    label: 'National & international',
    title: 'National and international businesses',
    who: 'You sell beyond one town, in one country or several.',
    examples: ['B2B services', 'SaaS', 'E-commerce', 'Manufacturers and distributors', 'National brands'],
    questions: ['best CRM for a 20-person team', 'X vs Y', 'alternatives to X']
  }
};

export const MONTHLY_RULE = 'Monthly work starts after a sprint, or after our free audit confirms your basics are in place.';

/* ---------------------------------------------------------------- the team: AI agents and people */

export const AGENTS = [
  { id: 'context', name: 'Context agent', text: 'Builds one fact base about your business.' },
  { id: 'research', name: 'Research agent', text: 'Finds the questions buyers ask before they choose.' },
  { id: 'check', name: 'Answer-check agent', text: 'Re-asks the AI engines on a schedule.' },
  { id: 'content', name: 'Content agent', text: 'Drafts pages built around one question.' },
  { id: 'authority', name: 'Authority agent', text: 'Maps the sites AI cites in your category.' },
  { id: 'conversion', name: 'Conversion agent', text: 'Checks the path to a lead and tracks it.' }
];

export const PEOPLE = [
  { id: 'strategist', name: 'Strategist', text: 'Picks the questions worth winning.' },
  { id: 'editor', name: 'Editor', text: 'Fact-checks and edits every page.' },
  { id: 'outreach', name: 'Outreach specialist', text: 'Writes to real editors and directories.' },
  { id: 'lead', name: 'Account lead', text: 'One person who knows your account.' }
];

export const TEAM_BENEFITS = [
  { title: 'Live in days', text: 'Agents research and draft around the clock. First pages go live in days, not months.' },
  { title: 'Accurate, in your voice', text: 'A person reads every page before it is published. You approve it.' },
  { title: 'Leads you can count', text: 'You see which page each call, form and booking came from.' }
];

/* ---------------------------------------------------------------- solutions */

const NOT_INCLUDED = ['Ad spend', 'Paid directory memberships', 'Photo and video', 'Full website redesign', 'Fake or gated reviews', 'Guaranteed rankings or lead numbers'];

export const SOLUTIONS = [
  /* ============================ AI Search Sprint ============================ */
  {
    id: 'sprint',
    url: '/sprint/',
    name: 'AI Search Sprint',
    short: 'Sprint',
    kind: '45 days · one-off',
    scope: 'Your website and the outside sources AI reads',
    unit: 'one-off',
    schemaUnit: null,
    billing: 'One-off. Pay upfront or 50/50.',
    card: {
      text: 'Fix what stops AI from recommending you, build the missing pages and listings, track the leads. Re-checked on day 45.',
      points: ['Site, profile and listing fixes', 'Selling pages built or rebuilt', 'Day 0 and day 45, side by side'],
      cta: 'See the Sprint'
    },
    meta: {
      title: 'AI Search Sprint: 45-Day AI Search Optimization at a Fixed Price | searchwin.ai',
      description: 'A 45-day, fixed-scope sprint for your website and the outside sources AI reads, re-checked on day 45. Local from $900, national and international from $1,500.',
      og: 'AI Search Sprint: 45 days to get named by AI and turn it into leads'
    },
    hero: {
      kicker: 'AI Search Sprint · 45 days · one-off',
      title: '45 days to get named by AI. And get the lead.',
      lead: 'A fixed-scope sprint for your website and the outside sources AI reads. Re-checked on day 45.'
    },
    offers: [
      {
        id: 'sprint-local', audience: 'local', from: { usd: 900, eur: 850, gbp: 750 },
        covers: [
          '1 location, up to 3 services',
          'Website fixes: AI crawler access, schema, consistent facts',
          'Google Business Profile fix-up',
          '3 new or rebuilt service pages',
          'FAQ refresh for AI answers',
          '5 directory and review-site listings',
          'Review routine and lead tracking',
          'Re-check: 10 questions × 3 AI engines',
          'Day-45 report and review call'
        ]
      },
      {
        id: 'sprint-national', audience: 'national', from: { usd: 1500, eur: 1400, gbp: 1200 },
        covers: [
          'One product or service line, one market',
          'Website fixes: AI crawler access, schema, indexing',
          'Brand facts: facts page, schema, public profiles',
          '2 new answer pages: “X vs Y”, alternatives, “best for”',
          '3 existing pages rewritten',
          '2 review platforms set up or fixed',
          'Citation map: top 20 sites AI cites',
          'Lead path check and AI-referral tracking',
          'Re-check: 20 questions × 4 AI engines',
          'Day-45 report and review call'
        ]
      }
    ],
    priceNote: 'More locations, services, markets or pages raise the price. You get the exact scope and price in writing before you pay.',
    sections: ['model', 'timeline', 'sample', 'team', 'faq'],
    model: {
      title: 'What the sprint does',
      steps: [
        { name: 'Get understood', text: 'Site fixes so AI can read you: crawler access, schema, the same facts everywhere.' },
        { name: 'Get cited', text: 'Listings, review platforms and mentions on the sites AI trusts.' },
        { name: 'Get recommended', text: 'Pages that answer the buying question: services, areas, comparisons, FAQ.' },
        { name: 'Get chosen', text: 'Click-to-call, forms, booking and tracking, so the visit becomes a lead.' }
      ]
    },
    timeline: {
      title: 'How the 45 days run',
      steps: [
        { when: 'Day 0', title: 'Baseline', text: 'We ask AI your buyers’ questions and record who is named.' },
        { when: 'Days 1–10', title: 'Fix the base', text: 'Site fixes, consistent facts, tracking.' },
        { when: 'Days 11–30', title: 'Build', text: 'Agents draft pages, people edit, you approve.' },
        { when: 'Days 31–44', title: 'Reach', text: 'Listings, reviews, outreach, lead capture.' },
        { when: 'Day 45', title: 'Proof', text: 'Same questions, same engines, next to day 0.' }
      ]
    },
    sample: { title: 'What you get on day 45', lead: 'The same questions before and after, and the leads that followed.' },
    excluded: NOT_INCLUDED,
    faq: [
      { q: 'What does the starting price cover?',
        a: 'One location and up to three services for a local business, or one product line in one market for a national one. More scope raises the price. You get it in writing before you pay.' },
      { q: 'Can you guarantee I’ll be recommended by day 45?',
        a: 'No. AI answers change daily and no one controls them. What we do guarantee is the work: every item on your list ships in 45 days, and you see the same questions before and after.' },
      { q: 'What if not much changes?',
        a: 'You still get every deliverable, and a report on what moved, what didn’t and why. We tell you whether more work is worth it. If it isn’t, we say so.' },
      { q: 'Do I need a monthly plan after the sprint?',
        a: 'No. The sprint is one-off, and everything it builds is yours.' },
      { q: 'What do you need from me?',
        a: 'Access to your website, your business profile and your analytics, and about 2 hours over the 45 days.' },
      { q: 'How do I pay?',
        a: 'Once: upfront, or 50/50.' }
    ]
  },

  /* ============================ AI Search Monthly ============================ */
  {
    id: 'monthly',
    url: '/monthly/',
    name: 'AI Search Monthly',
    short: 'Monthly',
    kind: 'Month to month',
    scope: 'Your website and the outside sources AI reads',
    unit: '/month',
    schemaUnit: 'MON',
    billing: 'Billed monthly. Cancel any month.',
    card: {
      text: 'A re-check every month, new and refreshed pages, reviews and listings kept current, and a leads report.',
      points: ['Monthly re-check across AI engines', 'New and refreshed selling pages', 'Leads report: calls, forms, bookings'],
      cta: 'See Monthly'
    },
    meta: {
      title: 'AI Search Monthly: Ongoing AI Search Optimization, Month to Month | searchwin.ai',
      description: 'Monthly AI search optimization for your website and the outside sources AI reads: re-checks, new pages, reviews, listings and a leads report. Local from $450 a month, national and international from $850.',
      og: 'AI Search Monthly: keep winning new questions, month after month'
    },
    hero: {
      kicker: 'AI Search Monthly · month to month',
      title: 'Keep winning new questions. Every month.',
      lead: 'Ongoing work on your website and the outside sources AI reads: re-check, build, strengthen, report.'
    },
    offers: [
      {
        id: 'monthly-local', audience: 'local', from: { usd: 450, eur: 400, gbp: 350 },
        covers: [
          'Re-check: 10 questions × 3 AI engines',
          '1 page refreshed or added a month',
          '4 Google posts a month',
          'Review monitoring and reply drafts',
          'Listings kept consistent',
          'Leads report: calls, forms, bookings'
        ]
      },
      {
        id: 'monthly-national', audience: 'national', from: { usd: 850, eur: 750, gbp: 650 },
        covers: [
          'Re-check: 20 questions × 4 AI engines',
          'Share of AI mentions vs competitors',
          '1 new answer page a month',
          '1 page refresh a month',
          'Review platform upkeep',
          'Leads report by page'
        ]
      }
    ],
    priceNote: 'More questions, pages, locations or outreach raise the price. You get the exact scope and price in writing before you pay.',
    rule: MONTHLY_RULE,
    sections: ['model', 'timeline', 'versus', 'team', 'faq'],
    model: {
      title: 'One loop, every month',
      steps: [
        { name: 'Re-check', text: 'The same questions re-asked on every engine. New ones added.' },
        { name: 'Build', text: 'The page for the question you are not winning yet.' },
        { name: 'Strengthen', text: 'Reviews, listings and mentions kept current.' },
        { name: 'Report', text: 'Leads by source and page. Next month’s plan.' }
      ]
    },
    timeline: {
      title: 'The monthly rhythm',
      steps: [
        { when: 'Week 1', title: 'Re-check and plan', text: 'Questions re-asked. You get the month’s list.' },
        { when: 'Weeks 2–3', title: 'Pages and profiles', text: 'Agents draft, people edit, you approve.' },
        { when: 'Week 4', title: 'Report', text: 'Answers, leads and next month’s list.' }
      ]
    },
    versus: {
      title: 'Monthly or Pages?',
      lead: 'Two different jobs. Many businesses run both.',
      columns: [
        { tag: 'AI Search Monthly', url: '/monthly/', title: 'Keeps your existing site and profiles winning.',
          items: ['Works on what you already have', 'A few pages a month', 'Reviews, listings and mentions'], foot: 'Best when your site covers your main services' },
        { tag: 'Pages', url: '/pages/', title: 'Builds a separate hub of conversion pages.',
          items: ['A new hub on your domain', '100+ pages in the first 6 months', 'Comparisons, costs, locations'], foot: 'Best when buyers ask more than your site answers' }
      ]
    },
    excluded: NOT_INCLUDED,
    faq: [
      { q: 'Do I need a sprint first?',
        a: MONTHLY_RULE + ' If AI can’t read your site or your facts disagree, the sprint fixes that first.' },
      { q: 'Can I cancel?',
        a: 'Yes, any month. There is no minimum term, and everything stays yours.' },
      { q: 'How is this different from Pages?',
        a: 'Monthly works on the site and profiles you already have. Pages builds a separate hub of new pages, at volume.' },
      { q: 'How do you report leads?',
        a: 'Calls, forms and bookings by source and by page, every month.' },
      { q: 'Can you guarantee a number of leads?',
        a: 'No. What we do guarantee is the work: the month’s list ships, and the report shows what it changed.' }
    ]
  },

  /* ============================ Pages ============================ */
  {
    id: 'pages',
    url: '/pages/',
    name: 'Pages',
    longName: 'Organic conversion pages',
    short: 'Pages',
    kind: 'Month to month',
    scope: 'A hub of organic conversion pages on your domain',
    unit: '/month',
    schemaUnit: 'MON',
    billing: 'Billed monthly. Cancel any month.',
    card: {
      text: 'A hub on your domain with a page for each high-intent search: services, locations, comparisons, costs. Built to be quoted, to rank and to convert.',
      points: ['100+ pages in the first 6 months', 'Every page ends in a call, a form or a booking', 'Leads tracked to the page'],
      cta: 'See Pages'
    },
    meta: {
      title: 'Pages: Organic Conversion Pages for AI Search and Google | searchwin.ai',
      description: 'A content hub on your domain: service, location, comparison and cost pages aimed at high-intent searches in Google and AI answers, each built to convert. 100+ pages in 6 months. From $800 a month.',
      og: 'Pages: a page for every question buyers ask before they choose'
    },
    hero: {
      kicker: 'Pages · organic conversion pages',
      title: 'A page for every question buyers ask.',
      lead: 'A content hub on your domain, aimed at high-intent searches in Google and AI. Every page ends in a call, a form or a booking.'
    },
    offers: [
      {
        id: 'pages', audience: null, from: { usd: 800, eur: 700, gbp: 600 },
        covers: [
          'Done-for-you setup and launch',
          '100+ pages in the first 6 months',
          'First pages live in days',
          'Every agent and feature included',
          'A person edits every page'
        ]
      }
    ],
    priceNote: 'The price depends on how many pages you publish and how fast. You get it in writing before you pay.',
    sections: ['why', 'steps', 'formats', 'anatomy', 'features', 'timeline', 'team', 'faq'],
    why: {
      title: 'Buyers ask hundreds of questions. Most sites answer a few.',
      cards: [
        { title: 'They research first', text: 'Comparisons, costs, locations: buyers ask AI all of it before they call.' },
        { title: 'AI answers from pages', text: 'No page of yours on the question means AI quotes someone else.' },
        { title: 'Leads, not visits', text: 'Pages are picked by buying intent, and each one ends in an enquiry.' }
      ]
    },
    steps: {
      title: 'From a question to a lead',
      items: [
        { title: 'Learn your business', text: 'One fact base every page is written from.' },
        { title: 'Find high-intent searches', text: 'Questions, comparisons and locations, ranked by intent.' },
        { title: 'Write pages that sell', text: 'Agents draft, a person edits, you approve.' },
        { title: 'Publish to your domain', text: 'A hub in a folder or on a subdomain.' },
        { title: 'Build trust', text: 'Internal links, citations and backlinks.' },
        { title: 'Refresh and track', text: 'Pages updated, leads tracked to the page.' }
      ]
    },
    formats: {
      title: 'Built for how buyers search',
      items: [
        { title: 'Service pages', text: 'One per service, industry or use case.' },
        { title: 'Location pages', text: 'Your service in each place you sell.' },
        { title: 'Comparison pages', text: '“X vs Y” and “best for”.' },
        { title: 'Alternatives pages', text: 'For buyers who know a competitor.' },
        { title: 'Cost pages', text: 'Price ranges and what drives them.' },
        { title: 'Category pages', text: 'Product groups and catalog sections.' },
        { title: 'Guides and FAQs', text: 'Short answers to buying questions.' },
        { title: 'Visuals', text: 'Tables and diagrams that get quoted.' }
      ]
    },
    anatomy: {
      title: 'Every page answers, proves and asks',
      items: [
        { title: 'The answer first', text: 'In the opening lines, in words AI can quote.' },
        { title: 'Proof next to the claim', text: 'Reviews, credentials, cases, numbers.' },
        { title: 'A clear offer', text: 'What is included, for whom, at what price range.' },
        { title: 'One next step', text: 'A call, a form or a booking, in view on a phone.' },
        { title: 'Structured for machines', text: 'Schema, clean headings, internal links.' },
        { title: 'Fast and tracked', text: 'Quick to load, every enquiry tied to its page.' }
      ]
    },
    features: {
      title: 'Included in every plan',
      items: [
        { title: 'Content hub', text: '100+ pages published on your domain in the first 6 months.' },
        { title: 'Leads dashboard', text: 'Every enquiry, its status and its source.' },
        { title: 'Buyer journey tracking', text: 'The pages each lead read before reaching out.' },
        { title: 'Spam protection', text: 'Junk filtered before it reaches you.' },
        { title: 'Quality backlinks', text: 'Authority that search engines and AI trust.' },
        { title: 'Custom analytics views', text: 'The numbers that matter to you.' }
      ]
    },
    timeline: {
      title: 'What to expect',
      steps: [
        { when: 'Week 1', title: 'Research and plan', text: 'We learn your business and map the searches.' },
        { when: 'Weeks 2–4', title: 'First pages live', text: 'The hub is set up and the first pages are published.' },
        { when: 'Month 2', title: 'Authority', text: 'Links and citations start. Pages get indexed.' },
        { when: 'Months 3–4', title: 'First enquiries', text: 'Pages rank and get cited. The first enquiries usually arrive.' },
        { when: 'Month 4 on', title: 'Compounding', text: 'New pages every month, older ones refreshed.' }
      ]
    },
    faq: [
      { q: 'What are organic conversion pages?',
        a: 'Pages built for one high-intent search each: a service in a location, a comparison, a cost question. They rank in Google, get quoted by AI and end in one next step.' },
      { q: 'Is this the same as SEO?',
        a: 'No. SEO chases rankings and traffic. Pages starts from buying intent and counts enquiries.' },
      { q: 'Is the content written by AI?',
        a: 'AI agents research and draft from a fact base about your business. A person edits and fact-checks every page, and you approve it.' },
      { q: 'Where do the pages live?',
        a: 'On your domain, in a folder such as yourbusiness.com/guides/ or on a subdomain. You own every page.' },
      { q: 'How soon will I see leads?',
        a: 'The hub is live in under 30 days. The first enquiries usually arrive around month 3 or 4. It depends on your market, and we don’t promise a number.' },
      { q: 'Do I need the AI Search Sprint first?',
        a: 'Not always. If AI can read your site and your facts are consistent, Pages can start on its own. The free audit tells you.' }
    ]
  }
];

/* ---------------------------------------------------------------- helpers */

export function findSolution(id) {
  return SOLUTIONS.find((s) => s.id === id) || null;
}

/** Every plan a visitor can ask for on /start/: one per solution and audience. */
export function allOffers() {
  return SOLUTIONS.flatMap((s) => s.offers.map((o) => ({
    ...o,
    solution: s,
    audienceLabel: o.audience ? AUDIENCES[o.audience].label : null,
    name: o.audience ? `${s.name}, ${AUDIENCES[o.audience].label.toLowerCase()}` : s.name
  })));
}

export function findOffer(id) {
  return allOffers().find((o) => o.id === id) || null;
}

/** "1,500" */
export function formatPrice(n) {
  return Number(n).toLocaleString('en-US');
}

/** "$900", "€1,400" */
export function money(currencyId, n) {
  const c = CURRENCIES.find((x) => x.id === currencyId) || CURRENCIES[0];
  return `${c.symbol}${formatPrice(n)}`;
}

/** "from $900 one-off", "from £350/month" */
export function fromPrice(offer, currencyId) {
  const unit = offer.solution.unit;
  return `from ${money(currencyId, offer.from[currencyId])}${unit.startsWith('/') ? '' : ' '}${unit}`;
}

/** "$900, €850 or £750" */
export function allCurrencies(offer) {
  const parts = CURRENCIES.map((c) => money(c.id, offer.from[c.id]));
  return `${parts.slice(0, -1).join(', ')} or ${parts[parts.length - 1]}`;
}
