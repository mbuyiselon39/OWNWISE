import { PageRoute } from '../types';

export interface Shelf {
  /** Anchor id within the wing, also usable as a deep-link fragment. */
  id: string;
  title: string;
  summary: string;
  level: 1 | 2 | 3 | 4 | 5;
  /** Where the primary reading or exercise for this shelf lives. */
  route: PageRoute;
  bullets: string[];
  caution?: string;
}

export interface Wing {
  id: string;
  numeral: string;
  title: string;
  shelfLabel: string;
  route: PageRoute;
  path: string;
  subtitle: string;
  intro: string;
  note?: string;
  accent: 'forest' | 'navy' | 'brass' | 'burgundy';
  shelves: Shelf[];
}

export const WINGS: Wing[] = [
  {
    id: 'foundations',
    numeral: 'I',
    title: 'Foundations',
    shelfLabel: 'First principles',
    route: 'library-foundations',
    path: '/library/foundations/',
    subtitle: 'Money, companies and what a share actually is.',
    intro:
      'The ground floor of the library. Nothing is assumed. We begin with what money does over time, build a single fictional business, divide it into shares, and only then introduce a stock exchange. If you read one wing from beginning to end, read this one.',
    accent: 'forest',
    shelves: [
      {
        id: 'money',
        title: 'Money, saving and inflation',
        summary: 'What money is, why saving is not the same as investing, and why cash loses purchasing power quietly.',
        level: 1,
        route: 'start-here',
        bullets: [
          'The three functions of money and why a medium of exchange is not automatically a store of value',
          'Simple versus compound interest, worked through in rands',
          'Inflation and purchasing power over ten and twenty years',
          'The trade-off between availability, safety and growth',
        ],
        caution: 'No investment product is introduced in this shelf. That is deliberate.',
      },
      {
        id: 'company',
        title: 'What a company is',
        summary: 'Revenue, expenses, profit, loss, assets, liabilities, debt and equity, using one fictional coffee shop.',
        level: 1,
        route: 'library-foundations',
        bullets: [
          'Who owns a company, and what ownership actually entitles you to',
          'Why businesses need capital, and the only two ways to raise it',
          'The accounting equation: assets equal liabilities plus equity',
          'Why profit is a period flow while equity is a point-in-time balance',
        ],
      },
      {
        id: 'share',
        title: 'What a share is',
        summary: 'R100 000 divided into 100 000 shares is R1 a share. Own 10 000 and you own ten percent. Then the price moves.',
        level: 1,
        route: 'start-here',
        bullets: [
          'Shares in issue, price per share and ownership percentage',
          'Four price scenarios from 50 cents to five rand on the same holding',
          'Why company performance, share price, dividends and your return are four different facts',
          'Why holding for a long time is not itself a strategy',
        ],
      },
      {
        id: 'market-capitalisation',
        title: 'Market capitalisation and the cheap-share myth',
        summary: 'A R1 share is not automatically cheaper than a R500 share. Ten billion shares at R1 is a larger company than ten million at R100.',
        level: 2,
        route: 'library-instruments',
        bullets: [
          'The market capitalisation formula, and why size is not value',
          'Shares in issue, free float and weighted average share counts',
          'Earnings per share and headline earnings per share',
          'Why very low-priced shares often carry additional liquidity and manipulation risk',
        ],
        caution: 'This is a compulsory shelf before any valuation work.',
      },
      {
        id: 'returns',
        title: 'How people make and lose money',
        summary: 'Capital growth, dividends, compounding and business growth, set against insolvency, dilution, delisting and emotion.',
        level: 2,
        route: 'library-behaviour',
        bullets: [
          'Capital gains, total return and the effect of costs',
          'Why a profitable company may never pay you a dividend',
          'Insolvency, rights offers, suspensions and delisting',
          'The behavioural mistakes that turn a good holding into a bad outcome',
        ],
      },
    ],
  },
  {
    id: 'instruments',
    numeral: 'II',
    title: 'Instruments',
    shelfLabel: 'What you can own',
    route: 'library-instruments',
    path: '/library/instruments/',
    subtitle: 'Shares, funds, bonds, property and cash, and what each one actually is.',
    intro:
      'A catalogue of the things a South African investor can own. Each instrument is described by its legal structure, its return sources and its failure modes, in that order. Nothing here is a recommendation, and nothing is ranked as best.',
    accent: 'navy',
    shelves: [
      {
        id: 'shares',
        title: 'Ordinary and preference shares',
        summary: 'Voting rights, economic interest, dividends, capital growth and the position of a minority holder.',
        level: 2,
        route: 'library-instruments',
        bullets: [
          'Ordinary versus preference shares, and voting versus non-voting classes',
          'Listed versus unlisted ownership, and what a share code identifies',
          'The order book, bid, offer, spread, volume and liquidity',
          'Why owning shares does not mean receiving money every year',
        ],
      },
      {
        id: 'market-structure',
        title: 'The JSE, Strate, CSDPs and brokers',
        summary: 'What an exchange does, who holds your shares, how settlement works and what a nominee account means.',
        level: 2,
        route: 'library-instruments',
        bullets: [
          'The economic function of an exchange and its limits',
          'Listing requirements and continuing disclosure obligations',
          'Strate as central securities depository and the CSDP participant layer',
          'Brokers, custodians, nominees and beneficial ownership',
          'Settlement timing and how it decides dividend entitlement',
        ],
        caution: 'An exchange does not guarantee liquidity, value or recovery. It provides a marketplace and enforces disclosure.',
      },
      {
        id: 'money-market',
        title: 'Money market and cash instruments',
        summary: 'Treasury bills, call accounts, fixed deposits and money market funds, and the real return on cash.',
        level: 2,
        route: 'library-instruments',
        bullets: [
          'The instruments that make up the money market',
          'How a money market fund holds a stable unit price',
          'Nominal versus real return after inflation and tax',
          'Notice periods, penalties and institution risk',
          'When cash is the right answer, and when it is not',
        ],
      },
      {
        id: 'cfds',
        title: 'Contracts for difference and margin',
        summary: 'How a CFD payoff is calculated, what it costs to hold, and why losses can exceed your deposit.',
        level: 5,
        route: 'library-trading-frameworks',
        bullets: [
          'The bilateral contract and why you own no underlying asset',
          'Margin, leverage and the mechanics of a margin call',
          'Spread, commission and overnight financing costs',
          'Counterparty and conflict-of-interest risk',
          'Why a CFD is not a cheaper version of share ownership',
        ],
        caution: 'CFDs are high risk and can lose more than the amount deposited. They are not suitable for most retail investors.',
      },
      {
        id: 'etfs',
        title: 'ETFs and index investing',
        summary: 'One listed product holding a basket of investments. Diversification without the elimination of risk.',
        level: 2,
        route: 'library-instruments',
        bullets: [
          'Index construction, market-cap weighting and equal weighting',
          'Physical versus synthetic replication',
          'Total expense ratio, tracking difference and tracking error',
          'Currency exposure and what a global ETF adds to a portfolio',
        ],
        caution: 'An ETF reduces certain concentration risks. It does not remove market risk.',
      },
      {
        id: 'funds',
        title: 'Unit trusts and managed funds',
        summary: 'Pooled money, a mandate, a benchmark and a full cost stack you need to be able to read.',
        level: 2,
        route: 'library-instruments',
        bullets: [
          'Units, net asset value and how a fund is priced',
          'Active versus passive management, and what a benchmark measures',
          'Fund categories from money market to global equity',
          'Management, administration, adviser and performance fees',
        ],
      },
      {
        id: 'bonds',
        title: 'Bonds and fixed income',
        summary: 'Being the lender rather than the owner, from coupons and yield to duration and default risk.',
        level: 2,
        route: 'library-instruments',
        bullets: [
          'Face value, coupon, maturity and price',
          'Yield to maturity versus the coupon rate',
          'Credit, interest-rate, inflation and reinvestment risk',
          'Why bond prices fall when interest rates rise',
        ],
      },
      {
        id: 'property',
        title: 'Physical and listed property',
        summary: 'Bricks, bonds, tenants and levies, plus REITs and the listed alternative.',
        level: 2,
        route: 'library-instruments',
        bullets: [
          'Deposits, transfer costs, bond costs, rates, levies and maintenance',
          'Rental yield, net yield and negative cash flow',
          'Leverage and the liquidity limits of physical property',
          'REIT distributions, loan-to-value, occupancy and lease expiry',
        ],
      },
    ],
  },
  {
    id: 'technical-analysis',
    numeral: 'III',
    title: 'Technical Analysis',
    shelfLabel: 'Reading a chart honestly',
    route: 'library-technical-analysis',
    path: '/library/technical-analysis/',
    subtitle: 'What price and volume records can and cannot tell you.',
    intro:
      'This wing exists because chart literacy is genuinely useful and genuinely oversold. We teach price bars, trend, support and resistance, volume and moving averages as descriptions of recorded trading activity. We do not teach that any pattern predicts the future, and we do not present any indicator as a signal to act on.',
    note:
      'Library policy: chart study is descriptive. Every shelf in this wing ends with its limitations, and every worked example states the timeframe, the instrument and the fact that the data is illustrative.',
    accent: 'brass',
    shelves: [
      {
        id: 'price-bars',
        title: 'Price bars and candlesticks',
        summary: 'The four numbers in every bar, and why a red or green body is only a convention.',
        level: 2,
        route: 'library-technical-analysis',
        bullets: [
          'Open, high, low and close, and the timeframe each bar represents',
          'What a long wick, a short body and a gap actually record',
          'Why candlestick colour is a convention and not a signal',
          'Volume as the second dimension of any bar',
        ],
        caution: 'A single bar describes one period of agreement between buyers and sellers. It forecasts nothing.',
      },
      {
        id: 'trend',
        title: 'Trend and market structure',
        summary: 'Higher highs and higher lows, and the honest limits of drawing a line across a chart.',
        level: 2,
        route: 'library-technical-analysis',
        bullets: [
          'Defining an uptrend, downtrend and range without ambiguity',
          'The choice of timeframe and why two readers can disagree honestly',
          'Breakouts and failed breakouts as evidence, not prophecy',
          'Why trend following accepts many small losses',
        ],
        caution: 'Trend is identified after the fact. Position sizing, not conviction, is what manages the risk.',
      },
      {
        id: 'support-resistance',
        title: 'Support, resistance and liquidity',
        summary: 'Levels where trading previously concentrated, and why they are zones rather than lines.',
        level: 3,
        route: 'library-technical-analysis',
        bullets: [
          'Why prior trading areas draw attention',
          'Round numbers, order clustering and thin liquidity',
          'Support and resistance as zones with a width',
          'The danger of drawing levels to fit a preferred conclusion',
        ],
        caution: 'Any level drawn after the fact will look convincing. Write levels down before the session.',
      },
      {
        id: 'moving-averages',
        title: 'Moving averages and momentum',
        summary: 'Smoothing a price series, and reading standard indicators without pretending they are instructions.',
        level: 3,
        route: 'library-technical-analysis',
        bullets: [
          'Simple versus exponential moving averages',
          'The lag that is built into every average, and why that matters',
          'Momentum, relative strength and mean reversion as descriptions',
          'Why parameter choices change the conclusion',
        ],
        caution: 'Changing a parameter until the chart looks predictive is curve fitting, not analysis.',
      },
      {
        id: 'patterns',
        title: 'Chart patterns and their record',
        summary: 'What triangles and head-and-shoulders are, and the evidence problem that surrounds them.',
        level: 3,
        route: 'library-technical-analysis',
        bullets: [
          'The vocabulary of continuation and reversal patterns',
          'Base rates: how often a pattern resolves in a given direction',
          'Survivorship and hindsight bias in published examples',
          'How to record pattern outcomes in your own journal',
        ],
        caution: 'We do not present any pattern as a high-probability signal. Published examples are almost always selected after the outcome.',
      },
      {
        id: 'chart-literacy',
        title: 'Chart literacy check',
        summary: 'A short assessment: read a supplied chart, state what it records, and state what it cannot tell you.',
        level: 3,
        route: 'reference',
        bullets: [
          'Identify timeframe, instrument and data source before reading anything',
          'Separate description from interpretation in your own notes',
          'State two scenarios and the condition that would invalidate each',
          'Distinguish an illustrative chart from live market data',
        ],
        caution: 'All charts on this site are built from fictional prices and are labelled as such.',
      },
    ],
  },
  {
    id: 'fundamental-analysis',
    numeral: 'IV',
    title: 'Fundamental Analysis',
    shelfLabel: 'Reading the business',
    route: 'library-fundamental-analysis',
    path: '/library/fundamental-analysis/',
    subtitle: 'Financial statements, ratios, valuation and a research checklist that ends in a thesis.',
    intro:
      'The quiet reading room. Three statements, a set of quality and price ratios, and a written research template. The two questions that govern this wing are different from each other: is this a good company, and am I paying a sensible price for it?',
    accent: 'forest',
    shelves: [
      {
        id: 'statements',
        title: 'The three financial statements',
        summary: 'Income statement, balance sheet and cash-flow statement, each answering a different question.',
        level: 5,
        route: 'financial-statements',
        bullets: [
          'Revenue through to headline earnings per share',
          'Assets, liabilities, equity, goodwill and working capital',
          'Operating, investing and financing cash flows',
          'Why a business can report accounting profit while running out of cash',
        ],
      },
      {
        id: 'ratios',
        title: 'Quality ratios',
        summary: 'Margins, return on equity, return on invested capital, debt and interest cover.',
        level: 5,
        route: 'library-fundamental-analysis',
        bullets: [
          'Which ratios measure profitability and which measure funding structure',
          'Why return on invested capital is harder to manipulate than earnings',
          'Net debt, interest cover and maturity profiles',
          'Comparing a company with its own history before comparing it with peers',
        ],
      },
      {
        id: 'valuation',
        title: 'Valuation',
        summary: 'P/E, price to book, EV/EBITDA, free cash flow yield, DCF concepts and margin of safety.',
        level: 5,
        route: 'library-fundamental-analysis',
        bullets: [
          'Multiples, what each one assumes, and when it is meaningless',
          'Enterprise value and why debt belongs in a takeover price',
          'Discounted cash flow: discount rate, terminal value and sensitivity',
          'Why a good company can be an unattractive investment at a high price',
        ],
        caution: 'A valuation is a set of assumptions. We always show the sensitivity, never a single target price.',
      },
      {
        id: 'research',
        title: 'The research checklist',
        summary: 'Twenty-eight fields from business model to thesis-breaking conditions.',
        level: 3,
        route: 'company-analysis',
        bullets: [
          'What the company sells, to whom, and how the money arrives',
          'Revenue, cost and cash-flow drivers over several periods',
          'Valuation against peers and against its own history',
          'Bull, base and bear cases, plus what information is missing',
        ],
      },
      {
        id: 'red-flags',
        title: 'Warning signs in reported results',
        summary: 'Cash conversion, rising debt, restatements, related parties and going-concern language.',
        level: 5,
        route: 'financial-statements',
        bullets: [
          'Persistent gaps between profit and operating cash flow',
          'Debt rising while operating profit falls',
          'Dividends paid out of borrowings',
          'Auditor qualifications and changes of auditor',
        ],
      },
    ],
  },
  {
    id: 'trading-frameworks',
    numeral: 'V',
    title: 'Trading Frameworks',
    shelfLabel: 'Process, not prediction',
    route: 'library-trading-frameworks',
    path: '/library/trading-frameworks/',
    subtitle: 'Order mechanics, position sizing, journals and backtesting discipline.',
    intro:
      'Practical frameworks for anyone who intends to trade rather than hold. The emphasis is deliberately unglamorous: how an order actually behaves, how much you can lose before the outcome is decided at all, and how to record what you did so that you can learn from it. No strategy here is sold as profitable.',
    note:
      'Library policy: this wing contains no performance claims and no buy or sell recommendations. All worked examples use fictional prices. Trading can lose money faster than investing, and leverage can lose more than you deposited.',
    accent: 'burgundy',
    shelves: [
      {
        id: 'orders',
        title: 'Order types and execution',
        summary: 'Market, limit, stop and stop-limit orders, and what actually happens to your instruction.',
        level: 3,
        route: 'reference',
        bullets: [
          'Market orders and the risk of a poor fill in a thin market',
          'Limit orders: price certainty in exchange for execution uncertainty',
          'Stops, gaps and why a stop is not a guaranteed price',
          'Settlement, costs and the difference between a quote and a trade',
        ],
      },
      {
        id: 'risk',
        title: 'Risk and position sizing',
        summary: 'Deciding how much is at risk before deciding what to buy.',
        level: 4,
        route: 'calculators',
        bullets: [
          'Risk per trade as a percentage of capital, and why small matters',
          'Position size from stop distance, not from conviction',
          'Loss recovery arithmetic: 50 percent down needs 100 percent up',
          'Correlation: ten positions in one theme is one position',
        ],
        caution: 'Position sizing cannot make a negative-expectancy strategy profitable. It only controls how fast you learn that.',
      },
      {
        id: 'backtesting',
        title: 'Backtesting and evidence',
        summary: 'Testing a rule on history without fooling yourself.',
        level: 4,
        route: 'practice',
        bullets: [
          'Writing the rule down precisely before testing it',
          'Look-ahead bias, survivorship bias and point-in-time data',
          'Costs, spreads and slippage in a realistic test',
          'Why a single good backtest is not evidence of an edge',
        ],
      },
      {
        id: 'journal',
        title: 'The trading journal',
        summary: 'The most valuable document a trader can keep, and the one most people skip.',
        level: 3,
        route: 'practice',
        bullets: [
          'Recording the reason for a decision at the moment you make it',
          'Screenshots, timeframe, size and risk before entry',
          'Outcome versus process: reviewing decisions that were right for the wrong reason',
          'A monthly review routine you will actually follow',
        ],
      },
      {
        id: 'simulation',
        title: 'Simulation before capital',
        summary: 'A virtual portfolio with recorded reasoning and a fixed fee per trade.',
        level: 3,
        route: 'practice',
        bullets: [
          'Placing virtual buy and sell instructions with a written rationale',
          'Watching diversification and concentration change',
          'Seeing the effect of costs on frequent trading',
          'Resetting the portfolio and reviewing what you learned',
        ],
        caution: 'Simulated results are not evidence that real capital will achieve the same outcome. Prices in the simulator are fictional.',
      },
    ],
  },
  {
    id: 'long-term',
    numeral: 'VI',
    title: 'Long-term & Portfolio',
    shelfLabel: 'Building for decades',
    route: 'library-long-term',
    path: '/library/long-term-investing/',
    subtitle: 'Asset allocation, dividends, tax and retirement.',
    intro:
      'The reading room for goals measured in decades. Allocation, diversification, rebalancing, fee drag, dividend sustainability and the South African tax framework, all explained as concepts with dated, sourced boundaries rather than fixed figures.',
    accent: 'navy',
    shelves: [
      {
        id: 'portfolio',
        title: 'Portfolio construction',
        summary: 'Objectives, horizons, risk capacity, correlation and the difference between volatility and permanent loss.',
        level: 4,
        route: 'portfolio-lab',
        bullets: [
          'Risk tolerance is an attitude. Risk capacity is a fact about your finances.',
          'Strategic allocation, rebalancing and the cost of tinkering',
          'Domestic, offshore, sector and single-company exposure',
          'Benchmarking and risk-adjusted return without over-fitting',
        ],
      },
      {
        id: 'dividends',
        title: 'Dividends and income',
        summary: 'Declaration, ex-date, record date and payment date, plus payout ratios and dividend traps.',
        level: 3,
        route: 'library-long-term',
        bullets: [
          'Why profitable companies often pay nothing',
          'Dividend yield, payout ratio and dividend cover',
          'Withholding tax and reinvestment',
          'Why a very high yield is often a warning',
        ],
      },
      {
        id: 'tax',
        title: 'South African tax concepts',
        summary: 'Income versus capital, base cost, dividend withholding, tax-free savings accounts and record keeping.',
        level: 4,
        route: 'library-long-term',
        bullets: [
          'Why the capital or revenue character of a gain matters',
          'Base cost and proceeds as the two halves of a capital gain',
          'The wrapper concept and what tax-free really refers to',
          'Why we state a tax year and a review date for every figure',
        ],
        caution: 'Education only. No rate, threshold or exclusion on this site is presented as permanently applicable. Confirm current figures with SARS.',
      },
      {
        id: 'retirement',
        title: 'Retirement',
        summary: 'Pension, provident, retirement annuity and preservation funds, then drawdown and longevity risk.',
        level: 4,
        route: 'library-long-term',
        bullets: [
          'Contribution structures and the effect of changing jobs',
          'Inflation, longevity and sequence-of-returns risk',
          'Living versus life annuities',
          'Beneficiary nominations and estate considerations',
        ],
      },
    ],
  },
  {
    id: 'behaviour',
    numeral: 'VII',
    title: 'Behaviour & Protection',
    shelfLabel: 'The reader, and the world',
    route: 'library-behaviour',
    path: '/library/behaviour-and-protection/',
    subtitle: 'Investor psychology, shareholder rights, AGMs and fraud.',
    intro:
      'The final wing is about the two things outside the spreadsheet: your own judgement and the conduct of others. Behavioural biases, the rights that come with ownership, how to attend an annual general meeting properly, and how to recognise an investment fraud before it costs you.',
    accent: 'burgundy',
    shelves: [
      {
        id: 'psychology',
        title: 'Investor psychology',
        summary: 'FOMO, herd behaviour, anchoring, loss aversion and the discipline that counteracts them.',
        level: 3,
        route: 'library-behaviour',
        bullets: [
          'Why losses hurt roughly twice as much as equivalent gains feel good',
          'Anchoring to a purchase price that the market has forgotten',
          'Decision rules and journals as a defence against your own mood',
          'Reviewing a failed decision without rewriting the reason you made it',
        ],
      },
      {
        id: 'shareholder-rights',
        title: 'Shareholder rights and AGMs',
        summary: 'Resolutions, proxies, remuneration votes and the questions worth asking.',
        level: 5,
        route: 'agm-school',
        bullets: [
          'Ordinary versus special resolutions and what each authorises',
          'Registered versus beneficial ownership, nominees and CSDPs',
          'Preparing for an AGM by reading the notice and the results',
          'Voting decisions and their consequences',
        ],
      },
      {
        id: 'corporate-actions',
        title: 'Corporate actions',
        summary: 'Dividends, rights offers, splits, consolidations, buybacks, schemes and delistings.',
        level: 4,
        route: 'case-studies',
        bullets: [
          'Rights offers and the arithmetic of dilution',
          'Splits and consolidations that change price but not value',
          'Schemes of arrangement and what happens at a takeover',
          'Deadlines that decide entitlements, and the cost of missing them',
        ],
      },
      {
        id: 'protection',
        title: 'Scams and investor protection',
        summary: 'Ponzi and pyramid schemes, cloned platforms, phishing and pressure selling.',
        level: 1,
        route: 'library-behaviour',
        bullets: [
          'Why a guaranteed return is a question, not an opportunity',
          'The mechanics of paying earlier investors with later deposits',
          'Verifying a provider independently, using details you found yourself',
          'Protecting credentials, one-time codes and personal information',
        ],
        caution: 'We do not publish accusations about named individuals or businesses without verified, reviewed evidence.',
      },
    ],
  },
];

/**
 * Every school belongs to exactly one wing, so a lesson URL always sits under
 * the wing a reader would browse to: /library/<wing>/<lesson-slug>/
 */
export const WING_FOR_SCHOOL: Record<string, string> = {
  'money-fundamentals': 'foundations',
  financial: 'foundations',
  shares: 'instruments',
  etfs: 'instruments',
  'unit-trusts': 'instruments',
  bonds: 'instruments',
  property: 'instruments',
  alternatives: 'instruments',
  'technical-analysis': 'technical-analysis',
  'financial-statements': 'fundamental-analysis',
  valuation: 'fundamental-analysis',
  'trading-frameworks': 'trading-frameworks',
  dividends: 'long-term',
  portfolio: 'long-term',
  retirement: 'long-term',
  tax: 'long-term',
  'financial-planning': 'long-term',
  psychology: 'behaviour',
  scams: 'behaviour',
  'shareholder-rights': 'behaviour',
};

export const wingIdForSchool = (schoolId: string) => WING_FOR_SCHOOL[schoolId] ?? 'foundations';

/** The wing object a school belongs to. */
export const wingForSchool = (schoolId: string) =>
  WINGS.find((w) => w.id === wingIdForSchool(schoolId)) ?? WINGS[0];

/** Canonical lesson path, always under the correct wing. */
export const lessonPathForSchool = (schoolId: string, slug: string) =>
  `${wingForSchool(schoolId).path}${slug}/`;

export const WING_BY_ROUTE = Object.fromEntries(WINGS.map((w) => [w.route, w])) as Record<string, Wing>;

export const SHELF_COUNT = WINGS.reduce((n, w) => n + w.shelves.length, 0);

/** The three annexes of the library, used on the library index page. */
export const LIBRARY_ANNEXES: {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  route: PageRoute;
  path: string;
  items: { label: string; route: PageRoute; path: string; note: string }[];
}[] = [
  {
    id: 'reference',
    title: 'Reference Desk',
    subtitle: 'Consult, do not read sequentially',
    description:
      'Definitions, calculators and a market-data study terminal. Reference material is designed to be looked up while you are reading somewhere else in the library.',
    route: 'reference',
    path: '/reference/',
    items: [
      { label: 'Glossary', route: 'glossary', path: '/reference/glossary/', note: 'Plain-English definitions with examples and formulas' },
      { label: 'Calculators', route: 'calculators', path: '/reference/calculators/', note: 'Every tool with its formula and assumptions shown' },
      { label: 'Market terminal', route: 'terminal', path: '/reference/market-terminal/', note: 'A screener and research journal on fictional instruments' },
    ],
  },
  {
    id: 'practice',
    title: 'Practice Rooms',
    subtitle: 'Learn by doing, with nothing at risk',
    description:
      'Supervised rooms where the work is done rather than read: virtual portfolios, statement analysis, company research and a simulated annual general meeting.',
    route: 'practice',
    path: '/practice/',
    items: [
      { label: 'Paper trading', route: 'practice', path: '/practice/paper-trading/', note: 'R100 000 of virtual money and a mandatory rationale' },
      { label: 'Portfolio lab', route: 'portfolio-lab', path: '/practice/portfolio-lab/', note: 'Build a hypothetical allocation and inspect the exposure' },
      { label: 'Company analysis', route: 'company-analysis', path: '/practice/company-analysis/', note: 'A 28-field research template ending in a thesis' },
      { label: 'Statement lab', route: 'financial-statements', path: '/practice/financial-statements/', note: 'Three statements with deliberate warning signs' },
      { label: 'AGM simulation', route: 'agm-school', path: '/practice/agm-simulation/', note: 'Read a notice, vote on resolutions, see what to consider' },
    ],
  },
  {
    id: 'archives',
    title: 'Archives',
    subtitle: 'Past cases, recorded and labelled',
    description:
      'Case studies of ownership structures, corporate actions, business failure and fraud. Every figure is either verifiable public fact or explicitly marked as a hypothetical illustration.',
    route: 'archives',
    path: '/archives/',
    items: [
      { label: 'Case studies', route: 'case-studies', path: '/archives/case-studies/', note: 'Ownership schemes, rights offers, delistings, failure and scams' },
      { label: 'Reading room', route: 'community', path: '/community/', note: 'Moderated discussion with no tipping permitted' },
      { label: 'Study paths', route: 'learning-paths', path: '/study-paths/', note: 'The five levels, in recommended order' },
    ],
  },
];
