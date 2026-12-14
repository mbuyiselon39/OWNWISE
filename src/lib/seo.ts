import { PageRoute, Lesson } from '../types';
import { WINGS, wingForSchool, lessonPathForSchool } from '../data/library';
import { LESSONS } from '../data/lessons';
import { GLOSSARY_ALL, FAQS_ALL } from '../data/glossary';
import { ROUTE_PATHS, absoluteCanonical } from './routeMap';

const SITE = 'https://ownwise.og365capital.co.za';
const ORG_ID = `${SITE}/#organization`;
const SITE_ID = `${SITE}/#website`;

export interface SeoMeta {
  title: string;
  description: string;
  keywords: string[];
  /** Short label used in breadcrumbs. */
  label: string;
  section?: string;
  /** Page type for Open Graph. */
  type?: 'website' | 'article';
}

const K = (...k: string[]) => k;

/**
 * PAGE-BY-PAGE SEO
 * Every canonical route has a unique title under 60 characters where possible,
 * a description of 140-160 characters written to match search intent, and a
 * keyword set drawn from the questions readers actually type.
 */
export const SEO: Record<PageRoute, SeoMeta> = {
  home: {
    label: 'Home',
    title: 'OwnWise Academy | Learn How Money and Investing Actually Work',
    description:
      'A free South African library of investor education: seven wings from what a share is to reading financial statements, plus a reference desk and practice rooms.',
    keywords: K('learn investing South Africa', 'financial education South Africa', 'what is a share', 'investing for beginners South Africa', 'JSE for beginners', 'financial literacy course', 'investor education'),
    type: 'website',
  },

  library: {
    label: 'The Library',
    section: 'Library',
    title: 'The Library: Seven Wings of Investor Education | OwnWise Academy',
    description:
      'Browse the collection: foundations, instruments, technical analysis, fundamental analysis, trading frameworks, long-term investing, and behaviour and protection.',
    keywords: K('investor education library', 'share trading curriculum', 'learn technical analysis', 'learn fundamental analysis', 'trading course South Africa', 'study investing online free'),
  },
  'library-foundations': {
    label: 'Foundations',
    section: 'Library',
    title: 'Foundations: What Is Money, a Company and a Share? | OwnWise',
    description:
      'Wing I starts at zero: money, saving, inflation, what a company is and what a share represents, all worked through one fictional South African business.',
    keywords: K('what is a share', 'what is a company', 'how do shares work South Africa', 'what is money', 'inflation explained', 'saving versus investing', 'beginner investing course'),
  },
  'library-instruments': {
    label: 'Instruments',
    section: 'Library',
    title: 'Shares, ETFs, Unit Trusts, Bonds and Property | OwnWise Library',
    description:
      'Wing II explains what you can own in South Africa, how each instrument earns a return, what it costs, and the specific ways each one can lose money.',
    keywords: K('what is an ETF', 'what is a unit trust', 'what is a bond', 'property investing South Africa', 'ordinary vs preference shares', 'types of investments South Africa'),
  },
  'library-technical-analysis': {
    label: 'Technical Analysis',
    section: 'Library',
    title: 'Technical Analysis: Reading Charts Honestly | OwnWise Academy',
    description:
      'Price bars, trend, support and resistance, moving averages and chart patterns, taught as descriptions of recorded trading activity with their limitations.',
    keywords: K('technical analysis for beginners', 'how to read a candlestick chart', 'support and resistance explained', 'moving average explained', 'chart patterns limitations', 'share chart South Africa'),
  },
  'library-fundamental-analysis': {
    label: 'Fundamental Analysis',
    section: 'Library',
    title: 'Fundamental Analysis: Statements, Ratios and Valuation | OwnWise',
    description:
      'Read the three financial statements, calculate quality and price ratios, understand valuation and complete a 28-field company research template.',
    keywords: K('how to analyse a company', 'fundamental analysis course', 'how to value a share', 'P/E ratio explained', 'EV/EBITDA explained', 'company research template'),
  },
  'library-trading-frameworks': {
    label: 'Trading Frameworks',
    section: 'Library',
    title: 'Trading Frameworks: Orders, Risk and Journals | OwnWise Academy',
    description:
      'Order mechanics, position sizing, backtesting evidence, trading journals and simulation discipline, with no strategy sold as profitable.',
    keywords: K('trading for beginners South Africa', 'position sizing explained', 'risk management trading', 'trading journal', 'backtesting explained', 'market vs limit order'),
  },
  'library-long-term': {
    label: 'Long-term and Portfolio',
    section: 'Library',
    title: 'Long-term Investing: Portfolios, Dividends, Tax, Retirement | OwnWise',
    description:
      'Portfolio construction, dividend sustainability, South African tax concepts and retirement planning, explained with dated assumptions and official sources.',
    keywords: K('dividend investing South Africa', 'portfolio construction', 'retirement planning South Africa', 'capital gains tax South Africa', 'dividend withholding tax', 'retirement annuity explained'),
  },
  'library-behaviour': {
    label: 'Behaviour and Protection',
    section: 'Library',
    title: 'Investor Psychology, Shareholder Rights and Scams | OwnWise Academy',
    description:
      'FOMO, anchoring and loss aversion, your rights as a shareholder, how AGMs work, and how to recognise a Ponzi scheme before it costs you.',
    keywords: K('investor psychology', 'FOMO investing', 'shareholder rights South Africa', 'what happens at an AGM', 'how to spot an investment scam', 'Ponzi scheme explained'),
  },

  'start-here': {
    label: 'Orientation',
    section: 'Orientation',
    title: 'Start Here: I Know Nothing About Shares | OwnWise Academy',
    description:
      'The orientation course for absolute beginners: what money is, what a company is, what a share is, and why no share price outcome is guaranteed.',
    keywords: K('investing for absolute beginners', 'what is a share for beginners', 'learn to invest from zero', 'share market explained simply', 'how to start investing South Africa'),
  },
  'learning-paths': {
    label: 'Study Paths',
    section: 'Study',
    title: 'Study Paths: Five Levels from Beginner to Analyst | OwnWise Academy',
    description:
      'A prepared reading order from financial foundations to financial statements and valuation, with lessons, examples, quizzes and assessments at each level.',
    keywords: K('investing learning path', 'financial education levels', 'beginner to advanced investing course', 'structured investing curriculum'),
  },
  courses: {
    label: 'Course Catalogue',
    section: 'Library',
    title: 'Course Catalogue: Seventeen Courses with Full Topic Lists | OwnWise',
    description:
      'Every course in the collection, with module structures and complete topic lists from money fundamentals and shares to valuation and alternatives.',
    keywords: K('investing course catalogue', 'share trading course outline', 'finance course topics', 'investment course South Africa'),
  },

  reference: {
    label: 'Reference Desk',
    section: 'Reference',
    title: 'Reference Desk: Dictionary, Calculators and Terminal | OwnWise',
    description:
      'Look up a term, work through a calculation, or study a market screen. Every reference tool states its formula, its assumptions and its limitations.',
    keywords: K('investment glossary South Africa', 'financial calculators', 'investment calculator South Africa', 'financial dictionary online free'),
  },
  glossary: {
    label: 'Glossary',
    section: 'Reference',
    title: 'Investment Dictionary: Plain-English Finance Terms | OwnWise Academy',
    description:
      'A to Z financial terms defined simply and in detail, with examples, formulas, why each one matters and the mistake beginners usually make.',
    keywords: K('investment dictionary', 'financial terms explained', 'share market glossary', 'market capitalisation meaning', 'ex-dividend date meaning', 'EBITDA meaning'),
  },
  calculators: {
    label: 'Calculators',
    section: 'Reference',
    title: 'Investment Calculators With Formulas Shown | OwnWise Academy',
    description:
      'Compound growth, loss recovery, dividend yield, market capitalisation, fee impact, retirement projections, rental yield and more, with every step shown.',
    keywords: K('compound interest calculator South Africa', 'investment growth calculator', 'loss recovery calculator', 'dividend calculator', 'retirement calculator South Africa', 'market cap calculator'),
  },
  terminal: {
    label: 'Market Terminal',
    section: 'Reference',
    title: 'Market Terminal: Learn to Read a Market Screen | OwnWise Academy',
    description:
      'A watchlist, screener, announcement feed and research journal on clearly labelled fictional instruments, so you can learn without risking money.',
    keywords: K('how to read a stock screener', 'market data for beginners', 'paper trading terminal', 'learn stock screen'),
  },

  practice: {
    label: 'Paper Trading',
    section: 'Practice',
    title: 'Paper Trading: Practise With R100 000 of Virtual Money | OwnWise',
    description:
      'Build a simulated portfolio on fictional prices, record the reason for every trade, and see how costs, concentration and diversification affect the outcome.',
    keywords: K('paper trading South Africa', 'virtual trading simulator free', 'practise investing without money', 'share trading simulator'),
  },
  'portfolio-lab': {
    label: 'Portfolio Lab',
    section: 'Practice',
    title: 'Portfolio Lab: Build a Hypothetical Allocation | OwnWise Academy',
    description:
      'Allocate across cash, bonds, local and international equities and listed property, then inspect the exposure and concentration the mix creates.',
    keywords: K('portfolio allocation tool', 'asset allocation visualiser', 'diversification calculator', 'build a portfolio exercise'),
  },
  'company-analysis': {
    label: 'Company Analysis',
    section: 'Practice',
    title: 'Company Analysis: A 28-Field Research Template | OwnWise Academy',
    description:
      'Research a business from model and moat through revenue, cash flow and valuation to a written thesis and the conditions that would break it.',
    keywords: K('how to research a share', 'company analysis template', 'investment thesis template', 'equity research checklist'),
  },
  'financial-statements': {
    label: 'Statement Lab',
    section: 'Practice',
    title: 'Financial Statements Lab: Why Profit Is Not Cash | OwnWise Academy',
    description:
      'Work through three statements from a fictional company with deliberate warning signs, answer the questions and compare with model answers.',
    keywords: K('how to read financial statements', 'income statement explained', 'balance sheet explained', 'cash flow statement explained', 'profit is not cash'),
  },
  'agm-school': {
    label: 'AGM Simulation',
    section: 'Practice',
    title: 'AGM Simulation: Resolutions, Proxies and Votes | OwnWise Academy',
    description:
      'Read a meeting notice, review ordinary and special resolutions, decide how you would vote and understand what each consideration involves.',
    keywords: K('what happens at an AGM', 'ordinary vs special resolution', 'proxy voting South Africa', 'how to vote at a shareholders meeting'),
  },

  archives: {
    label: 'The Archives',
    section: 'Archives',
    title: 'The Archives: Case Studies and Corporate Actions | OwnWise Academy',
    description:
      'Recorded cases on ownership schemes, rights offers, delistings, business failure and fraud, with fact and illustration clearly separated.',
    keywords: K('share case studies', 'rights offer example', 'delisting explained', 'employee share scheme explained', 'investment fraud case study'),
  },
  'case-studies': {
    label: 'Case Studies',
    section: 'Archives',
    title: 'Case Studies: Ownership, Rights Offers, Failure and Fraud | OwnWise',
    description:
      'Why am I not rich if I own shares? Work through ownership structures, dilutive rights offers, delistings and the anatomy of a Ponzi scheme.',
    keywords: K('why am I not rich owning shares', 'rights offer example', 'delisting case study', 'Ponzi scheme case study', 'employee ownership scheme explained'),
  },
  community: {
    label: 'Reading Room',
    section: 'Reading Room',
    title: 'Reading Room: A Community for Learning, Not Tips | OwnWise Academy',
    description:
      'Beginner questions, annual report reading and AGM discussion in a moderated space where nobody tells anybody what to buy.',
    keywords: K('investing community South Africa', 'beginner investing questions', 'annual report study group'),
  },

  wellness: {
    label: 'Financial Wellness',
    section: 'For Organisations',
    title: 'Financial Wellness Programmes for Employers | OwnWise Academy',
    description:
      'A six-module financial wellness programme measured by understanding rather than product sales, delivered low-data and mobile-first.',
    keywords: K('financial wellness programme South Africa', 'employee financial education', 'financial literacy workplace', 'money skills training'),
  },
  organisations: {
    label: 'Educator and Employer Solutions',
    section: 'For Organisations',
    title: 'Shareholder and Employee Scheme Education | OwnWise Academy',
    description:
      'Structured investor education for employee share schemes, broad-based ownership schemes, employers, universities and community organisations.',
    keywords: K('employee share scheme education', 'B-BBEE ownership scheme training', 'shareholder education programme', 'investor education for companies', 'university financial literacy programme'),
  },
  about: {
    label: 'About',
    section: 'Institution',
    title: 'About OwnWise Academy | A South African Investor Library',
    description:
      'Our mission, our editorial standard, our content governance model and the boundaries that separate education from personalised advice.',
    keywords: K('about OwnWise Academy', 'financial education provider South Africa', 'investor education mission'),
  },
  help: {
    label: 'Help Centre',
    section: 'Institution',
    title: 'Help Centre: Straight Answers to Investor Questions | OwnWise',
    description:
      'What a share is, whether you can lose all your money, why a low price is not cheap, how dividends work and what happens at an AGM.',
    keywords: K('investing questions answered', 'can I lose money in shares', 'why did I not get a dividend', 'what is a share', 'low price share cheap'),
  },
  contact: {
    label: 'Contact',
    section: 'Institution',
    title: 'Contact OwnWise Academy | Questions, Corrections, Programmes',
    description:
      'Ask about the collection, report an error in a lesson or a calculation, suggest a topic, or discuss an institutional education programme.',
    keywords: K('contact OwnWise Academy', 'financial education enquiry South Africa'),
  },
  legal: {
    label: 'Legal and Disclosures',
    section: 'Institution',
    title: 'Legal, Privacy, Terms and Disclosures | OwnWise Academy',
    description:
      'Educational disclaimer, investment risk warning, tax disclaimer, privacy notice, terms of use, cookie notice and accessibility statement.',
    keywords: K('OwnWise Academy legal', 'educational disclaimer', 'investment risk warning', 'privacy notice South Africa'),
  },
  dashboard: {
    label: 'Learner Dashboard',
    section: 'Account',
    title: 'Learner Dashboard and Reading Record | OwnWise Academy',
    description: 'Your completed lessons, knowledge-check results, bookmarks and reading record, kept in one place so you can see what you have studied and what comes next.',
    keywords: K('learning dashboard', 'investing study progress'),
  },

  'accessibility': {
    label: 'Accessibility',
    section: 'Institution',
    title: 'Accessibility Statement and WCAG Commitments | OwnWise Academy',
    description:
      'Our accessibility commitments: keyboard operation, visible focus, screen-reader labels, contrast ratios, reduced motion and accessible charts.',
    keywords: K('accessibility statement', 'WCAG 2.2 AA', 'accessible financial education'),
  },
  privacy: {
    label: 'Privacy Notice',
    section: 'Policies',
    title: 'Privacy Notice: What We Collect and Why | OwnWise Academy',
    description:
      'Data minimisation, consent, retention, your rights and the limited information this education platform collects. We never sell learner data.',
    keywords: K('privacy notice', 'POPIA education platform', 'data protection South Africa'),
  },
  terms: {
    label: 'Terms of Use',
    section: 'Policies',
    title: 'Terms of Use and Educational Disclaimer | OwnWise Academy',
    description:
      'The terms governing use of this education platform, the distinction between education and regulated advice, and the limits of our liability.',
    keywords: K('terms of use', 'educational disclaimer', 'financial education terms'),
  },
  search: {
    label: 'Search',
    title: 'Search the Collection: Lessons, Terms and Tools | OwnWise Academy',
    description:
      'Search every lesson, shelf, glossary entry, calculator, case study and answered question in the OwnWise Academy collection. Find a term, a topic or a tool in seconds.',
    keywords: K('search investing lessons', 'find financial term', 'investing course search'),
  },
  downloads: {
    label: 'Downloads',
    section: 'Library',
    title: 'Downloadable Study Packs, Worksheets and Formula Sheets | OwnWise',
    description:
      'Download the complete curriculum, worksheet pack, dictionary, formula sheet and casebook. Print or share, free and without an account.',
    keywords: K('investing worksheets pdf', 'financial education download', 'share market study notes', 'investment formula sheet', 'printable investing worksheets', 'JSE study material'),
  },
  sitemap: {
    label: 'Site Index',
    title: 'Site Index: Every Page and Lesson | OwnWise Academy',
    description:
      'A complete, human-readable index of the collection: seven wings, every written lesson, the reference desk, practice rooms, archives and policies.',
    keywords: K('site index', 'ownwise academy sitemap', 'all lessons list'),
  },
  'not-found': {
    label: 'Page Not Found',
    title: 'Page Not Found | OwnWise Academy',
    description: 'That page is not in the collection. Search the catalogue, browse the seven wings, or start again at the library index. Nothing has been lost.',
    keywords: K('page not found'),
  },

  lesson: {
    label: 'Lesson',
    section: 'Library',
    title: 'Library Lesson | OwnWise Academy',
    description:
      'A structured lesson from the OwnWise Academy library: objectives, a plain-English explanation, worked calculations, risks, common mistakes and a knowledge check.',
    keywords: K('investing lesson'),
  },
};

/* ------------------------------------------------------------------ */
/* JSON-LD builders                                                    */
/* ------------------------------------------------------------------ */
const breadcrumb = (route: PageRoute, lesson?: Lesson) => {
  const meta = SEO[route];
  const items: { name: string; item: string }[] = [
    { name: 'Home', item: `${SITE}/` },
  ];

  if (lesson) {
    const wing = wingForSchool(lesson.schoolId);
    items.push({ name: 'Library', item: `${SITE}/library/` });
    items.push({ name: wing.title, item: `${SITE}${wing.path}` });
  } else if (meta.section && meta.section !== 'Home') {
    const sectionPath: Record<string, string> = {
      Library: '/library/',
      Reference: '/reference/',
      Practice: '/practice/',
      Archives: '/archives/',
      Policies: '/policies/',
    };
    if (sectionPath[meta.section]) {
      items.push({ name: meta.section, item: `${SITE}${sectionPath[meta.section]}` });
    }
    if (route === 'library' || route === 'reference' || route === 'archives') items.pop();
  }

  const path = lesson
    ? lessonPathForSchool(lesson.schoolId, lesson.slug)
    : ROUTE_PATHS[route];

  items.push({ name: lesson ? lesson.title : meta.label, item: `${SITE}${path}` });

  return {
    '@type': 'BreadcrumbList',
    '@id': `${SITE}${path}#breadcrumb`,
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.item,
    })),
  };
};

export function buildJsonLd(route: PageRoute, lesson?: Lesson): object[] {
  const meta = SEO[route];
  const path = lesson ? lessonPathForSchool(lesson.schoolId, lesson.slug) : ROUTE_PATHS[route];
  const url = `${SITE}${path}`;

  const graph: object[] = [
    {
      '@type': 'EducationalOrganization',
      '@id': ORG_ID,
      name: 'OwnWise Academy',
      url: `${SITE}/`,
      description:
        'A South African library of investor education, arranged in seven wings from first principles to financial statement analysis and investor protection.',
      slogan: 'Understand Money. Understand Investing. Build Wisely.',
      areaServed: { '@type': 'Country', name: 'South Africa' },
      inLanguage: 'en-ZA',
      knowsAbout: [
        'personal finance', 'shares', 'exchange traded funds', 'unit trusts', 'bonds',
        'property investment', 'retirement planning', 'taxation', 'financial statements',
        'valuation', 'portfolio construction', 'shareholder rights', 'investment fraud',
      ],
      publishingPrinciples: `${SITE}/about/`,
    },
    {
      '@type': 'WebSite',
      '@id': SITE_ID,
      url: `${SITE}/`,
      name: 'OwnWise Academy',
      inLanguage: 'en-ZA',
      publisher: { '@id': ORG_ID },
      potentialAction: {
        '@type': 'SearchAction',
        target: { '@type': 'EntryPoint', urlTemplate: `${SITE}/search/?q={search_term_string}` },
        'query-input': 'required name=search_term_string',
      },
    },
    breadcrumb(route, lesson),
  ];

  if (lesson) {
    graph.push({
      '@type': 'LearningResource',
      '@id': `${url}#lesson`,
      name: lesson.title,
      description: lesson.summary,
      url,
      inLanguage: 'en-ZA',
      educationalLevel: `Level ${lesson.level}`,
      learningResourceType: 'Lesson',
      educationalUse: 'self study',
      isAccessibleForFree: true,
      timeRequired: `PT${lesson.minutes}M`,
      teaches: lesson.objectives,
      author: { '@id': ORG_ID },
      publisher: { '@id': ORG_ID },
      dateModified: lesson.governance.lastReviewed,
      datePublished: lesson.governance.publishedOn,
      isPartOf: { '@type': 'Course', name: lesson.title.split(':')[0] },
    });
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: lesson.quiz.map((q) => ({
        '@type': 'Question',
        name: q.prompt,
        acceptedAnswer: { '@type': 'Answer', text: q.whyCorrect },
      })),
    });
    return graph;
  }

  if (route === 'home' || route === 'help') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: FAQS_ALL.slice(0, 24).map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    });
  }

  if (route === 'home' || route === 'start-here') {
    graph.push({
      '@type': 'Course',
      '@id': `${SITE}/orientation/#course`,
      name: 'Start Here: I Know Nothing About Shares',
      description:
        'A free beginner course covering money, companies and shares through one fictional South African business, with worked calculations and quizzes.',
      provider: { '@id': ORG_ID },
      inLanguage: 'en-ZA',
      isAccessibleForFree: true,
      educationalLevel: 'Beginner',
      numberOfCredits: 5,
      teaches: LESSONS.slice(0, 5).map((l) => l.title),
    });
  }

  if (route === 'glossary') {
    graph.push({
      '@type': 'DefinedTermSet',
      '@id': `${url}#terms`,
      name: 'OwnWise Academy Investment Dictionary',
      description: meta.description,
      inLanguage: 'en-ZA',
      hasDefinedTerm: GLOSSARY_ALL.slice(0, 80).map((g) => ({
        '@type': 'DefinedTerm',
        name: g.term,
        description: g.simple,
        inDefinedTermSet: `${url}#terms`,
      })),
    });
  }

  if (route.startsWith('library')) {
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${url}#collection`,
      name: meta.title,
      description: meta.description,
      url,
      inLanguage: 'en-ZA',
      isPartOf: { '@id': `${SITE}/library/#collection` },
      hasPart: WINGS.flatMap((w) => w.shelves).slice(0, 12).map((s) => ({
        '@type': 'LearningResource',
        name: s.title,
        description: s.summary,
        educationalLevel: `Level ${s.level}`,
      })),
    });
  }

  if (['practice', 'portfolio-lab', 'company-analysis', 'financial-statements', 'agm-school', 'terminal', 'calculators'].includes(route)) {
    graph.push({
      '@type': 'WebApplication',
      '@id': `${url}#app`,
      name: meta.label,
      description: meta.description,
      url,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'ZAR' },
      isAccessibleForFree: true,
    });
  }

  if (route === 'sitemap' || route === 'downloads') {
    graph.push({
      '@type': 'ItemList',
      '@id': `${url}#index`,
      name: 'Site index',
      itemListElement: Object.entries(ROUTE_PATHS).map(([r, p], i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: SEO[r as PageRoute].label,
        url: `${SITE}${p}`,
      })),
    });
  }

  return graph;
}

export function applySeo(route: PageRoute, lesson?: Lesson) {
  if (typeof document === 'undefined') return;
  const paths = ROUTE_PATHS;
  const meta = SEO[route];
  const path = lesson ? lessonPathForSchool(lesson.schoolId, lesson.slug) : paths[route];
  const canonical = lesson ? `${SITE}${path}` : absoluteCanonical(route);

  const title = lesson
    ? `${lesson.title} | OwnWise Academy Library`
    : meta.title;
  const description = lesson
    ? `${lesson.summary} Level ${lesson.level}, ${lesson.minutes} minute read. Reviewed ${lesson.governance.lastReviewed}.`
    : meta.description;

  document.title = title;
  const set = (selector: string, attr: string, value: string) => {
    let el = document.head.querySelector(selector) as HTMLElement | null;
    if (!el) {
      el = document.createElement(selector.startsWith('meta') ? 'meta' : 'link');
      const m = selector.match(/\[(name|property|rel)="([^"]+)"\]/);
      if (m) el.setAttribute(m[1], m[2]);
      document.head.appendChild(el);
    }
    el.setAttribute(attr, value);
  };

  set('meta[name="description"]', 'content', description);
  set('meta[name="robots"]', 'content',
    ['dashboard', 'search', 'not-found'].includes(route) ? 'noindex,follow' : 'index,follow,max-image-preview:large,max-snippet:-1');
  const languageLink = document.head.querySelector('link[rel="alternate"][hreflang="en-ZA"]') as HTMLLinkElement | null;
  const regionalLink = languageLink ?? document.createElement('link');
  regionalLink.rel = 'alternate';
  regionalLink.hreflang = 'en-ZA';
  regionalLink.href = canonical;
  if (!languageLink) document.head.appendChild(regionalLink);
  const defaultLink = document.head.querySelector('link[rel="alternate"][hreflang="x-default"]') as HTMLLinkElement | null;
  const fallbackLink = defaultLink ?? document.createElement('link');
  fallbackLink.rel = 'alternate';
  fallbackLink.hreflang = 'x-default';
  fallbackLink.href = canonical;
  if (!defaultLink) document.head.appendChild(fallbackLink);
  set('meta[name="keywords"]', 'content', (lesson ? lesson.objectives.join(', ') : meta.keywords.join(', ')));
  set('link[rel="canonical"]', 'href', canonical);
  set('meta[property="og:title"]', 'content', title);
  set('meta[property="og:description"]', 'content', description);
  set('meta[property="og:url"]', 'content', canonical);
  set('meta[property="og:type"]', 'content', meta.type ?? (lesson ? 'article' : 'website'));
  set('meta[property="og:locale"]', 'content', 'en_ZA');
  set('meta[property="og:image"]', 'content', `${SITE}${lesson ? '/images/archive-desk-800.jpg' : '/images/library-hero-1280.jpg'}`);
  set('meta[property="og:image:width"]', 'content', lesson ? '800' : '1280');
  set('meta[property="og:image:height"]', 'content', lesson ? '533' : '853');
  set('meta[property="og:image:alt"]', 'content', 'OwnWise Academy South African investor education library');
  set('meta[name="twitter:image"]', 'content', `${SITE}${lesson ? '/images/archive-desk-800.jpg' : '/images/library-hero-1280.jpg'}`);
  set('meta[name="twitter:image:alt"]', 'content', 'OwnWise Academy South African investor education library');
  set('meta[name="twitter:title"]', 'content', title);
  set('meta[name="twitter:description"]', 'content', description);
  set('meta[name="twitter:card"]', 'content', 'summary_large_image');

  let ld = document.getElementById('ow-jsonld') as HTMLScriptElement | null;
  if (!ld) {
    ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.id = 'ow-jsonld';
    document.head.appendChild(ld);
  }
  ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': buildJsonLd(route, lesson) });

  // The static head carries one graph for the homepage. Without removing it, a
  // reader who navigates to a lesson is served two conflicting graphs: the
  // homepage FAQ set and the lesson's LearningResource.
  if (route !== 'home' || lesson) {
    document.querySelectorAll('script[type="application/ld+json"]:not(#ow-jsonld)').forEach((node) => node.remove());
  }
}

/** All lesson URLs for the sitemap and site index. */
export const LESSON_URLS = LESSONS.map((l) => ({
  slug: l.slug,
  schoolId: l.schoolId,
  title: l.title,
  path: lessonPathForSchool(l.schoolId, l.slug),
  minutes: l.minutes,
}));
