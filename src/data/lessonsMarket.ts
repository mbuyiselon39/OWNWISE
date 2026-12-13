import { Lesson } from '../types';

const g = (version = '1.6.0') => ({
  owner: 'OwnWise Academy Curriculum Team',
  author: 'OwnWise Academy Content Author',
  reviewer: 'Independent financial education reviewer',
  approver: 'OwnWise Academy Head of Education',
  publishedOn: '2026-03-09',
  lastReviewed: '2026-10-04',
  nextReview: '2027-04-04',
  jurisdiction: 'South Africa',
  version,
  status: 'Published' as const,
  sources: [
    'OwnWise Academy editorial standard v1.6',
    'Plain-language explanation authored for this collection; no third-party text reproduced',
  ],
});

export const MARKET_LESSONS: Lesson[] = [
  /* ------------------------------------------------------------------ */
  /* JSE                                                                 */
  /* ------------------------------------------------------------------ */
  {
    id: 'L23-jse',
    slug: 'the-jse-and-why-an-exchange-exists',
    schoolId: 'shares',
    level: 2,
    title: 'The JSE: what an exchange actually does',
    minutes: 28,
    summary:
      'An exchange is not a casino and it does not set prices. It is a regulated marketplace where buyers and sellers meet, where listing rules force companies to disclose information, and where a clearing and settlement chain decides who owns what. This lesson explains the JSE role, its markets, its listing rules and what it does not do.',
    objectives: [
      'Explain the core economic function of a stock exchange',
      'Describe the main markets operated by the JSE',
      'Explain listing requirements and continuing disclosure obligations',
      'State clearly what an exchange does not do for an investor',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'Beginners often imagine that "the market" is a single authority that decides whether a share is good or bad, or that the exchange guarantees a fair price. It does not. Understanding what the JSE is responsible for, and what it is not, prevents a whole category of misunderstanding about risk, liquidity and disclosure.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'Imagine a very strict school tuck shop. It is not the tuck shop that decides how much a packet of chips is worth. Buyers and sellers decide that between themselves. What the tuck shop does is provide a safe, supervised place to trade, make sure nobody sells fake goods, and keep a record of who bought what.',
          'An exchange is that supervised place, but for ownership of companies. It does not make anybody rich and it cannot stop a business from failing. It mainly makes trading orderly and makes sure companies tell everybody the same information at the same time.',
        ],
      },
      {
        kind: 'formal',
        title: 'Formal definition',
        body: [
          'A stock exchange is a licensed, regulated market on which listed securities are admitted to trading. It provides price discovery through an electronic order book, operates or connects to clearing and settlement arrangements, and imposes listing requirements and continuing obligations on issuers.',
          'In South Africa, the JSE Limited operates equity, bond, derivative and interest rate markets. It is licensed as an exchange under the Financial Markets Act and supervised within the market infrastructure framework.',
        ],
      },
      {
        kind: 'detail',
        title: 'The main markets at a glance',
        bullets: [
          'Equities: ordinary shares and preference shares of listed companies, including the Main Board and the AltX growth board.',
          'Bonds: listed debt issued by government, state-owned entities, corporates and municipalities.',
          'Derivatives: futures and options on equity indices, single stocks, currencies and commodities.',
          'Interest rate and currency markets: hedging instruments used by institutions and corporates.',
          'Exchange traded funds and exchange traded notes: listed funds and debt instruments that trade like shares.',
          'Real estate investment trusts: listed property vehicles that distribute rental income.',
        ],
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: how a trade finds a price',
        formula: 'Price = the level where willing buyers and willing sellers meet in the order book',
        steps: [
          'You enter a buy order for 500 shares at a limit of R10.05.',
          'Your broker routes the order to the exchange order book.',
          'The book shows resting sell orders: 300 shares at R10.05 and 400 shares at R10.06.',
          'Your order matches 300 shares at R10.05. The remaining 200 wait at R10.05.',
          'The last traded price becomes R10.05 and is published to the market.',
          'Nothing on the exchange decided that R10.05 was correct. You and the seller did, at that moment.',
        ],
        body: [
          'This is price discovery. It is continuous, it is public, and it can change within seconds. That is why a quoted price is a record of the last agreement, not a valuation of the business.',
        ],
      },
      {
        kind: 'detail',
        title: 'What listing requires of a company',
        bullets: [
          'Admission criteria covering financial history, free float and corporate governance',
          'A prospectus or pre-listing statement with audited financial information',
          'A board with independent directors and an audit committee',
          'Timely disclosure of price-sensitive information through the exchange news service',
          'Publication of interim and annual results within prescribed periods',
          'Rules on related-party transactions and shareholder approval for significant matters',
          'Continuing obligations on corporate actions, share dealings by directors and insider trading',
        ],
      },
      {
        kind: 'risks',
        title: 'What the exchange does not do',
        bullets: [
          'It does not guarantee that a share will rise, hold its value or remain liquid',
          'It does not approve a company as a good investment',
          'It does not protect you from a bad decision at a high price',
          'It does not recover money lost when a business fails',
          'It does not act as your broker or hold your cash',
          'It does not remove the risk of fraud or accounting manipulation, though it reduces it through disclosure rules',
        ],
      },
      {
        kind: 'context',
        title: 'South African context',
        body: [
          'The JSE is one of the largest exchanges in Africa by market capitalisation, with listings spanning mining, financials, industrials, telecommunications, healthcare, consumer and property. The AltX board exists for smaller growing companies, and the JSE operates the news service through which listed companies publish regulated announcements.',
          'A company that lists is subject to continuing obligations that a private company never faces. That is a genuine advantage for minority investors, because information must be released publicly rather than only to a few.',
        ],
      },
      {
        kind: 'misconceptions',
        title: 'Common misconceptions',
        bullets: [
          '"The JSE sets the share price." It publishes the price at which market participants agree to trade.',
          '"Listed means safe." Listed businesses fail and delist. Listing is a regulatory status, not a credit rating.',
          '"If the price falls, someone is manipulating it." Most price moves reflect new information, changed expectations or flows of buyers and sellers.',
          '"Only institutions can access the exchange." Any investor can gain access through a licensed broker or platform.',
        ],
      },
      {
        kind: 'questions',
        title: 'Questions to ask',
        bullets: [
          'On which board is this company listed, and does that change the reporting burden?',
          'How liquid is the share in rand terms on a normal day?',
          'When does the company report results next?',
          'Has the company published any trading statements or sensitive announcements recently?',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'An exchange is a regulated marketplace, not a judge of value',
          'The JSE operates equities, bonds and derivatives markets',
          'Listing brings disclosure obligations that help minority investors',
          'Prices are discovered continuously and can change quickly',
          'The exchange does not guarantee performance, liquidity or recovery',
        ],
      },
    ],
    quiz: [
      {
        id: 'q23-1',
        type: 'multiple-choice',
        prompt: 'Which of these is the clearest example of something a stock exchange does not do?',
        options: [
          'Publish the price at which trades occurred',
          'Require listed companies to disclose price-sensitive information',
          'Guarantee that a listed share will remain liquid and retain value',
          'Operate an order book for listed securities',
        ],
        correctIndex: 2,
        whyCorrect: 'An exchange provides a marketplace and enforces disclosure, but it cannot guarantee liquidity or protect an investment value.',
        whyOthersWrong: [
          'Publishing trade prices is a core function of an exchange.',
          'Continuing disclosure is imposed through listing rules.',
          'Operating an order book is the exchange fundamental mechanism.',
        ],
        lessonLink: 'library-instruments',
      },
      {
        id: 'q23-2',
        type: 'true-false',
        prompt: 'A listing on a major exchange means the company has been approved as a good investment.',
        options: ['True', 'False'],
        correctIndex: 1,
        whyCorrect: 'Admission confirms that regulatory and disclosure criteria have been met. It is not an assessment of whether the shares are fairly valued or likely to perform.',
        whyOthersWrong: ['Listing is a regulatory status, not a quality rating or a valuation opinion.'],
        lessonLink: 'library-instruments',
      },
    ],
    governance: g(),
    worksheet: {
      title: 'Worksheet: the exchange and the issuer',
      items: [
        'Company name, share code and board',
        'Market capitalisation and free float',
        'Date and period of the last results',
        'Date of the next scheduled reporting',
        'Any trading statement or sensitive announcement in the last year',
        'The one disclosure I should read before deciding anything',
      ],
    },
    furtherLearning: ['Strate, CSDPs and brokers', 'What a share is', 'Market capitalisation and the cheap-share myth'],
  },

  /* ------------------------------------------------------------------ */
  /* STRATE / CSDP / BROKERS                                             */
  /* ------------------------------------------------------------------ */
  {
    id: 'L24-strate',
    slug: 'strate-csdps-and-brokers',
    schoolId: 'shares',
    level: 2,
    title: 'Strate, CSDPs and brokers: who actually holds your shares',
    minutes: 26,
    summary:
      'Between your buy order and your name on a register sits a chain of regulated institutions. This lesson explains Strate as the central securities depository, the role of a CSDP, what a broker does, what a nominee account means, and how settlement determines your entitlement to a dividend.',
    objectives: [
      'Explain the role of Strate as central securities depository',
      'Describe what a CSDP does and why it matters to you',
      'Distinguish a broker from a custodian and from the exchange',
      'Explain nominee holding, beneficial ownership and settlement',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'Most new investors never see the difference between the broker app on their phone and the institution that legally holds their shares. That distinction becomes very important when a dividend is late, when a corporate action election must be made, or when an intermediary fails.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'You buy tickets to a concert. The ticket office does not keep a drawer with your name on it. Instead, there is one big official register in a safe building, and a person whose job is to keep that register correct.',
          'The big safe register is the depository. The person keeping your part of the register is your participant. The shop that sold you the ticket is your broker. You are the real owner, even if your name is not written on the official register yourself.',
        ],
      },
      {
        kind: 'formal',
        title: 'The chain, in order',
        bullets: [
          'Investor: you, the beneficial owner of the securities and the economic benefits.',
          'Broker: the licensed intermediary that accepts your order, executes it and often provides a platform.',
          'Exchange: the market on which the order is matched with a counterparty.',
          'Clearing: the process of confirming obligations between the trading parties.',
          'Strate: the central securities depository that records uncertificated securities in South Africa.',
          'CSDP: a central securities depository participant, authorised to hold and transfer securities in Strate on behalf of clients.',
          'Custodian or nominee: the entity that holds securities for clients and appears in the register.',
          'Issuer and its transfer secretaries: the company, which relies on the register to determine entitlements.',
        ],
      },
      {
        kind: 'detail',
        title: 'What each party is answerable for',
        bullets: [
          'Broker: best execution of your instruction, client money rules, fees disclosure and complaints handling.',
          'CSDP: accurate electronic holding records, transfers, corporate action processing and reporting to clients.',
          'Strate: the integrity and finality of the electronic register and settlement process.',
          'Exchange: orderly trading, market surveillance and listing enforcement.',
          'Issuer: accurate financial reporting and timely corporate action communication.',
          'You: correct instructions, current contact details, and keeping evidence of your holdings.',
        ],
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: settlement and dividend entitlement',
        formula: 'Trade date + settlement period = settlement date; entitlement is decided on the record date',
        steps: [
          'You buy 1 000 shares on Monday with T+3 settlement.',
          'Settlement occurs on Thursday. The register is updated on a settlement basis.',
          'A company declares a dividend with an ex-date and a record date.',
          'To receive it, you must have bought before the ex-date, so that your trade settles before the record date.',
          'Buying on or after the ex-date means the seller is recorded as the holder and receives the dividend.',
          'The payment arrives on the payment date, net of dividend withholding tax.',
        ],
        body: [
          'This is why the ex-date, not the payment date, is the date that decides whether you are paid. It is the single most common source of confusion about dividends.',
        ],
      },
      {
        kind: 'detail',
        title: 'Nominee accounts and beneficial ownership',
        body: [
          'In a nominee structure, the broker or custodian holds shares in its own name on your behalf. You are the beneficial owner, which means you carry the economic benefit and the voting rights, exercised through the nominee. In a direct registration, your name appears on the register.',
          'Nominee holding is normal and efficient. It does mean that notices, elections and voting instructions reach you through an intermediary, and that cut-off dates matter more rather than less.',
        ],
      },
      {
        kind: 'risks',
        title: 'What can go wrong',
        bullets: [
          'Using an unlicensed intermediary that never buys the shares at all',
          'Client money not being properly segregated',
          'Missing a corporate action election deadline because a notification went to an old email address',
          'Confusing a platform balance with a legal register entry during a system failure',
          'Withdrawing shares without understanding the CSDP transfer process and its costs',
          'Failing to verify that an institution is authorised to provide the service it advertises',
        ],
      },
      {
        kind: 'context',
        title: 'South African context',
        body: [
          'South African listed securities are held in uncertificated electronic form through Strate, with CSDPs acting as the participant layer between investors and the depository. Securities Transfer Tax applies to the transfer of securities, and brokerage, investor protection levies and platform fees appear alongside it.',
          'Because the settlement chain is regulated and intermediated, the practical protection for a retail investor comes from using licensed firms, checking that client money is segregated and keeping statements and contract notes.',
        ],
      },
      {
        kind: 'questions',
        title: 'Questions to ask a broker or platform',
        bullets: [
          'Are you authorised to provide this service, and what is the full fee schedule?',
          'Is client money segregated from your own funds, and which bank holds it?',
          'Who is the CSDP, and how do I obtain a statement of my holdings?',
          'How do I give voting instructions, and how far in advance?',
          'What happens to my holdings if your business closes?',
          'How do I complain, and to whom can I escalate?',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'Strate is the central securities depository for South African securities',
          'A CSDP is the participant that holds securities in Strate for clients',
          'Your broker executes; it does not necessarily hold the register entry',
          'Nominee holding makes you a beneficial owner, not the registered holder',
          'Settlement timing decides dividend entitlement',
        ],
      },
    ],
    quiz: [
      {
        id: 'q24-1',
        type: 'multiple-choice',
        prompt: 'In the South African settlement chain, what is Strate?',
        options: [
          'A stockbroker that executes retail orders',
          'The central securities depository that records electronic securities holdings',
          'The regulator that licenses financial advisers',
          'A fund manager that pools investor money',
        ],
        correctIndex: 1,
        whyCorrect: 'Strate operates as the central securities depository and records uncertificated securities, with CSDPs as the participant layer serving investors.',
        whyOthersWrong: [
          'Brokers execute orders; they are participants rather than the depository itself.',
          'Regulatory licensing is the role of the conduct authority, not the depository.',
          'Pooling investor money is the role of a fund or unit trust, not the depository.',
        ],
        lessonLink: 'library-instruments',
      },
    ],
    governance: g(),
    worksheet: {
      title: 'Worksheet: my settlement chain',
      items: [
        'Which licensed firm I use, and what service it provides',
        'Who the CSDP is and how I obtain a statement',
        'Whether my money is segregated, and where',
        'The full fee list, including levies and taxes',
        'How I will receive notices and voting instructions',
        'The escalation route if something goes wrong',
      ],
    },
    furtherLearning: ['The JSE and why an exchange exists', 'How to attend an AGM intelligently', 'Dividend dates and dividend traps'],
  },

  /* ------------------------------------------------------------------ */
  /* MONEY MARKET                                                        */
  /* ------------------------------------------------------------------ */
  {
    id: 'L25-money-market',
    slug: 'money-market-and-cash-instruments',
    schoolId: 'bonds',
    level: 2,
    title: 'Money market and cash instruments',
    minutes: 24,
    summary:
      'The money market is where short-term cash is lent and borrowed, from treasury bills to call accounts and money market funds. It is where an emergency fund belongs, and it is the asset class most often mistaken for a risk-free place to grow wealth.',
    objectives: [
      'List the main money market instruments',
      'Explain how a money market fund maintains a stable unit price',
      'Calculate the real return on cash after inflation and tax',
      'State when money market is appropriate and when it is not',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'Cash is the correct home for an emergency fund and a poor home for a thirty-year retirement goal. Understanding the difference between nominal safety and real erosion is one of the most practical lessons in personal finance.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'Money market is like lending your bicycle to the neighbours for a week at a time. They pay you a small amount, they always give it back quickly, and you can ask for it again next week.',
          'It is safe in the short term because the lendings are very short and the borrowers are usually strong. But the small amount you earn may be less than the amount prices went up, so after years you can buy less than before.',
        ],
      },
      {
        kind: 'formal',
        title: 'The instruments',
        bullets: [
          'Treasury bills: short-dated government borrowing, issued at a discount and repaid at face value.',
          'Bank call and notice deposits: accessible cash earning the bank rate, with notice periods for higher rates.',
          'Fixed deposits: money locked for a set term at a set rate, often with an early-withdrawal penalty.',
          'Negotiable certificates of deposit: tradable bank deposits used by institutions.',
          'Commercial paper: short-term corporate borrowing, carrying issuer credit risk.',
          'Repurchase agreements: secured short-term lending against collateral.',
          'Money market unit trusts: pooled funds investing in the above, priced to maintain a stable unit value.',
        ],
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: nominal versus real return on cash',
        formula: 'Real return approx = Nominal return - Inflation; after tax, subtract the tax on interest',
        steps: [
          'A money market fund pays 7.5% nominal for the year.',
          'Inflation is 5.5%, so the pre-tax real return is roughly 2.0%.',
          'Interest is taxable, so suppose the after-tax return is 6.0% for a given taxpayer.',
          'After-tax real return is now about 0.5%.',
          'If inflation were 6.5% and the after-tax return 6.0%, the real return would be negative.',
          'The nominal balance always looks reassuring. The purchasing power is the number that matters.',
        ],
      },
      {
        kind: 'risks',
        title: 'Risks in supposedly safe cash',
        bullets: [
          'Inflation risk: the dominant long-term risk for cash',
          'Tax on interest, which reduces the real return further',
          'Reinvestment risk: rates fall and your rate is reset lower',
          'Credit risk in commercial paper or non-bank deposits',
          'Liquidity terms: notice periods and penalties for early access',
          'Institution risk above any applicable deposit protection limit',
          'Behavioural risk: treating a full money market account as a reason not to invest at all',
        ],
      },
      {
        kind: 'detail',
        title: 'Money market funds and the stable unit price',
        body: [
          'A money market unit trust aims to maintain a constant unit price and distribute income as it accrues. This is possible because it holds short-dated, high-quality instruments and values them conservatively. It is not a bank deposit and it is not guaranteed, although its short duration makes large price movements unusual.',
          'Read the fund minimum investment, the fee, the credit quality of the holdings and whether the price is indeed held stable before assuming it behaves like a bank balance.',
        ],
      },
      {
        kind: 'detail',
        title: 'When cash is the right answer',
        bullets: [
          'An emergency fund covering essential expenses for a few months',
          'Money needed for a defined goal within roughly one to two years',
          'A sinking fund for a known future expense such as school fees or tax',
          'Part of a defensive allocation where the objective is stability rather than growth',
        ],
      },
      {
        kind: 'misconceptions',
        title: 'Common misconceptions',
        bullets: [
          '"Cash is risk-free." It is close to risk-free in nominal rand terms and risky in real terms.',
          '"A fixed deposit is the same as investing." It is lending at a fixed rate, with limited upside.',
          '"A higher rate always means a better product." Check the notice terms, penalties and the credit standing of the institution.',
          '"I will wait in cash for the perfect moment." Timing has an opportunity cost and rarely works as intended.',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'Money market is short-term lending to strong institutions',
          'Nominal safety can hide real erosion',
          'Tax and inflation together determine real return',
          'Cash is correct for near-term money and poor for long horizons',
          'Read notice periods, penalties and credit quality',
        ],
      },
    ],
    quiz: [
      {
        id: 'q25-1',
        type: 'calculation',
        prompt: 'Cash earns 7% nominal. Inflation is 5% and tax on the interest reduces your return to 5.6%. What is your approximate after-tax real return?',
        options: ['2.0%', '0.6%', '7.0%', 'Negative 1.4%'],
        correctIndex: 1,
        whyCorrect: 'Approximately 5.6% after tax minus 5.0% inflation = 0.6%.',
        whyOthersWrong: [
          'That is the pre-tax real return and ignores tax on interest.',
          'That is the nominal return before inflation.',
          'The after-tax return still exceeds inflation in this example.',
        ],
        lessonLink: 'library-instruments',
      },
    ],
    governance: g(),
    worksheet: {
      title: 'Worksheet: my cash plan',
      items: [
        'Essential monthly expenses times three',
        'Where the emergency fund is held and its access terms',
        'Nominal rate, inflation and the real return',
        'Notice period and early-access penalty',
        'Money needed within two years, and where it sits',
        'Money that will not be needed for ten years, and why it is not in cash',
      ],
    },
    furtherLearning: ['Bonds: lending instead of owning', 'Budget, emergency fund and order of operations', 'Inflation and purchasing power calculator'],
  },

  /* ------------------------------------------------------------------ */
  /* CFDS                                                                */
  /* ------------------------------------------------------------------ */
  {
    id: 'L26-cfds',
    slug: 'contracts-for-difference-explained',
    schoolId: 'alternatives',
    level: 5,
    title: 'Contracts for difference: margin, costs and why they are not shares',
    minutes: 28,
    summary:
      'A contract for difference pays the difference between an entry and an exit price without you owning the underlying asset. This lesson covers the mechanics, the leverage, the financing and spread costs, the margin call and the specific reasons CFD losses can exceed a beginner expectation.',
    objectives: [
      'Explain how a CFD payoff is calculated',
      'Identify the costs that apply while a position is open',
      'Explain margin, leverage and a margin call',
      'State why a CFD is not a substitute for owning a share',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'Contracts for difference are marketed to retail investors as an easy way to trade shares with a small deposit. The marketing emphasises the small deposit. The risk sits in the multiplication, the financing cost and the possibility of losing more than you deposited with the provider.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'You do not buy the bicycle. You shake hands with someone and agree that if the bicycle price rises by R100, they pay you R100, and if it falls by R100, you pay them R100.',
          'Because the handshake only requires a small deposit, people start making much bigger bets than their deposit. If the price moves against them, they owe more than they put down. That is a margin call.',
        ],
      },
      {
        kind: 'formal',
        title: 'Formal definition',
        body: [
          'A contract for difference is a bilateral derivative contract between an investor and a provider, under which the parties exchange the difference between the opening price and the closing price of a reference asset, multiplied by the number of units.',
          'The investor does not own the underlying asset, has no voting rights and receives no dividends as owner. The provider may hedge its own exposure, but the contract is with the provider, which introduces counterparty risk.',
        ],
        formula: 'Profit or loss = (Exit price - Entry price) x Units x Direction',
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: a leveraged long CFD',
        formula: 'P/L = (Exit - Entry) x Units ; effective leverage = Position value / Margin',
        steps: [
          'You buy 1 000 CFD units on a share at R50, so the position value is R50 000.',
          'The provider requires 10% margin, so you deposit R5 000.',
          'The share rises 5% to R52.50. Your gain is R2 500, which is 50% of your deposit.',
          'The share falls 5% to R47.50. Your loss is R2 500, which is also 50% of your deposit.',
          'A 10% fall to R45 wipes out the entire R5 000 deposit, before any costs.',
          'If the fall is larger than 10% before you close, you can owe the provider money.',
        ],
      },
      {
        kind: 'detail',
        title: 'The costs that quietly accumulate',
        bullets: [
          'Spread: the difference between the provider buy and sell price, charged on entry in effect',
          'Commission: often a percentage of position value rather than a flat fee',
          'Overnight financing: a daily charge when holding a leveraged long position, based on an interest rate plus a provider margin',
          'Short financing adjustments on short positions where applicable',
          'Currency conversion when the reference asset is priced in another currency',
          'Inactivity or platform fees in some arrangements',
          'Wider spreads during volatile or illiquid periods',
        ],
      },
      {
        kind: 'risks',
        title: 'The specific dangers',
        bullets: [
          'Losses can exceed your deposit when the market gaps through your stop',
          'Stops are not guaranteed and may fill far from the trigger price',
          'Financing costs erode a position even when the price does not move',
          'Providers may change margin requirements at short notice, forcing closure',
          'Counterparty risk: your contract is with the provider, not the exchange',
          'Conflict of interest where the provider is the counterparty to client losses',
          'High leverage makes a normal market fluctuation a portfolio event',
          'Complexity makes it easy to size a position ten times larger than intended',
        ],
        caution: 'CFDs are high risk and can result in losses exceeding the amount deposited. They are not suitable for most retail investors and are not a substitute for owning shares.',
      },
      {
        kind: 'context',
        title: 'South African context',
        body: [
          'CFD providers operating in South Africa are subject to conduct regulation, and responsible providers are required to disclose the proportion of retail client accounts that lose money. Read that disclosure, and read the margin and financing terms, rather than the advertised leverage.',
          'Tax treatment of derivative gains and losses depends on the specific facts, including whether the activity is treated as trading rather than investment. That is a question for a registered tax practitioner.',
        ],
      },
      {
        kind: 'misconceptions',
        title: 'Common misconceptions',
        bullets: [
          '"It is the same as buying the share, just cheaper." You own no asset, receive no dividend and carry provider risk.',
          '"A stop-loss guarantees my maximum loss." Gaps and volatility can produce fills well beyond the trigger.',
          '"Small deposit means small risk." The small deposit is what makes the exposure large relative to your capital.',
          '"The provider makes money only from fees." Some providers profit directly from client losses, which is why disclosure of conflicts matters.',
        ],
      },
      {
        kind: 'questions',
        title: 'Ask before opening any CFD account',
        bullets: [
          'What percentage of retail clients lose money with this provider?',
          'What is the total cost of holding this position for one month?',
          'What margin will be required, and can it change without my consent?',
          'Can my liability exceed my deposit, and under what conditions?',
          'Is the provider regulated, and what is the counterparty arrangement?',
          'Can I explain the payoff without looking at the platform?',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'A CFD exchanges a price difference and owns nothing',
          'Leverage multiplies both the return and the loss',
          'Financing and spread costs accrue while the position is open',
          'Losses can exceed the deposit',
          'CFDs are not a cheaper version of share ownership',
        ],
      },
    ],
    quiz: [
      {
        id: 'q26-1',
        type: 'risk-identification',
        prompt: 'With R5 000 margin controlling R50 000 of exposure, a 10% fall in the underlying asset means what?',
        options: [
          'A 10% loss of your margin',
          'Approximately the entire margin, before costs',
          'A 10% gain',
          'No loss until the position expires',
        ],
        correctIndex: 1,
        whyCorrect: 'A 10% move on R50 000 is R5 000, which is the full margin posted. Financing and spread costs would push the account negative.',
        whyOthersWrong: [
          'The leverage means the percentage movement is multiplied by ten on your capital.',
          'A fall in the underlying asset cannot produce a gain on a long position.',
          'Losses are calculated continuously, not only at expiry.',
        ],
        lessonLink: 'library-instruments',
      },
    ],
    governance: g(),
    worksheet: {
      title: 'Worksheet: CFD cost and risk check',
      items: [
        'Provider name and regulatory status',
        'Position value, margin and effective leverage',
        'Spread plus commission on entry',
        'Overnight financing per day and per month',
        'Maximum loss in rands if the market gaps 15% against me',
        'The retail loss disclosure percentage',
      ],
    },
    furtherLearning: ['Leverage, derivatives and margin calls', 'Position sizing and the arithmetic of recovery', 'Scams and investor protection'],
  },

  /* ------------------------------------------------------------------ */
  /* TAX-FREE / WRAPPERS                                                 */
  /* ------------------------------------------------------------------ */
  {
    id: 'L27-wrappers',
    slug: 'tax-free-savings-accounts-and-wrappers',
    schoolId: 'tax',
    level: 3,
    title: 'Tax-free savings accounts and the wrapper concept',
    minutes: 22,
    summary:
      'A wrapper is a container that changes the tax treatment of whatever sits inside it. This lesson explains the tax-free savings account and other wrapper concepts, why contribution limits exist, what happens when you exceed them, and how to compare a wrapper with a direct investment without pretending tax rules are permanent.',
    objectives: [
      'Explain what an investment wrapper is',
      'Describe the main features of a tax-free savings account',
      'Explain why exceeding the contribution limit is costly',
      'Compare a wrapper and a direct account on the same underlying investment',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'The same fund can produce different after-tax outcomes depending on the wrapper it sits in. Understanding wrappers is often worth more than a small difference in fund performance, and it costs nothing to get right.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'Think of a lunchbox that keeps some food tax-free. You can put different sandwiches inside it, but the box has a maximum size, and if you overfill it you get a penalty.',
          'Different boxes have different rules. Choosing the right box does not change the sandwich, but it changes what you actually get to eat.',
        ],
      },
      {
        kind: 'formal',
        title: 'What a wrapper is',
        body: [
          'A wrapper is a legal or product structure that determines how the returns from the underlying investments are taxed. The underlying investment may be a share, an ETF, a unit trust or cash, and the wrapper determines whether income, capital gains and withdrawals receive specific treatment.',
          'In South Africa, wrappers include the tax-free savings account, retirement products such as retirement annuities, endowment policies, and ordinary discretionary accounts. Each has its own rules on contributions, access and tax.',
        ],
      },
      {
        kind: 'detail',
        title: 'Tax-free savings account features',
        bullets: [
          'An annual contribution limit and a lifetime contribution limit apply, and both change over time',
          'Contributions above the annual limit attract a penalty tax, which can be severe',
          'Growth, interest and dividends inside the wrapper receive the specific treatment provided by legislation',
          'Withdrawals are generally permitted, but you cannot replace the contribution space used',
          'Any underlying investment permitted by the provider can usually be held inside the wrapper',
          'The wrapper is available through banks, asset managers and investment platforms',
        ],
        caution: 'We deliberately do not state current rand limits. Confirm the annual and lifetime limits for the applicable tax year on the SARS website or with a registered tax practitioner before contributing.',
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: why exceeding the limit is expensive',
        formula: 'Penalty applies to the excess contribution, not to the whole account',
        steps: [
          'Suppose the annual limit is an amount you have already fully used.',
          'You contribute an additional amount in the same tax year by mistake.',
          'The excess is subject to a penalty tax at a high rate, determined by current legislation.',
          'The penalty reduces the benefit of the wrapper substantially, sometimes to less than a taxable account would have cost.',
          'Track contributions yourself, because a platform may not block an excess if multiple accounts are held.',
          'Confirm the current penalty rate and limit with SARS before making a larger contribution.',
        ],
      },
      {
        kind: 'detail',
        title: 'How to compare wrappers fairly',
        bullets: [
          'Identify the same underlying investment in both cases',
          'Apply the actual fees of each wrapper, including platform and administration costs',
          'Apply the tax treatment that would apply to you, not a generic rate',
          'Consider access restrictions and the exit costs of each',
          'Consider contribution limits and whether you are likely to exceed them',
          'Consider your estate, because some products interact with beneficiary nominations',
        ],
      },
      {
        kind: 'risks',
        title: 'Common wrapper risks',
        bullets: [
          'Breaching the contribution limit and triggering a penalty',
          'Treating a tax benefit as a reason to buy a poor underlying investment',
          'Illiquidity in retirement wrappers until the preservation age',
          'High platform fees inside an otherwise efficient wrapper',
          'Poor record keeping across multiple platforms',
          'Assuming a wrapper protects against investment risk, which it does not',
        ],
      },
      {
        kind: 'misconceptions',
        title: 'Common misconceptions',
        bullets: [
          '"Tax-free means risk-free." A tax-free wrapper changes tax, not performance or volatility.',
          '"I can withdraw and replace the contribution." You cannot reclaim the used contribution space.',
          '"One wrapper is always better." It depends on your tax position, horizon and contribution level.',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'A wrapper changes tax, not the underlying investment',
          'Limits and penalties are the main practical constraints',
          'Track contributions across all accounts',
          'Compare on the same underlying asset, after all fees',
          'Never treat a tax benefit as a substitute for investment analysis',
        ],
      },
    ],
    quiz: [
      {
        id: 'q27-1',
        type: 'true-false',
        prompt: 'Exceeding the annual tax-free savings account contribution limit can result in a penalty tax on the excess.',
        options: ['True', 'False'],
        correctIndex: 0,
        whyCorrect: 'Contributions above the annual limit attract a penalty tax on the excess amount, with the rate set by current legislation.',
        whyOthersWrong: ['The limit is a legal constraint, and exceeding it carries a specific penalty rather than being a minor technicality.'],
        lessonLink: 'library-long-term-investing',
      },
    ],
    governance: g(),
    worksheet: {
      title: 'Worksheet: wrapper comparison',
      items: [
        'Underlying investment held in each option',
        'Annual and administration fees',
        'Tax treatment of income and growth',
        'Contribution limits and current usage',
        'Access restrictions and exit costs',
        'The tax year relied on, and the date verified',
      ],
    },
    furtherLearning: ['South African tax concepts for investors', 'Unit trusts: units, mandates and cost stack', 'Budget, emergency fund and order of operations'],
  },

  /* ------------------------------------------------------------------ */
  /* STOKVELS / COMMUNITY                                                */
  /* ------------------------------------------------------------------ */
  {
    id: 'L28-stokvels',
    slug: 'stokvels-and-investment-clubs',
    schoolId: 'financial-planning',
    level: 2,
    title: 'Stokvels, investment clubs and shared money',
    minutes: 24,
    summary:
      'Collective saving is one of the most powerful financial traditions in South Africa. This lesson covers how stokvels and investment clubs work, what should be written down before money is pooled, how decisions should be made, and the specific governance failures that damage groups.',
    objectives: [
      'Explain the different purposes a stokvel can serve',
      'List the governance rules a group should agree in writing',
      'Distinguish saving groups from investment clubs',
      'Identify the warning signs of a poorly governed group',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'Much of South Africa saves collectively. Groups fail for predictable reasons that have nothing to do with investment returns: unclear rules, one person holding all the money, no records, and no agreed process for disputes. Those are fixable in an afternoon.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'A stokvel is when friends agree to put money in a pot every month. Sometimes one person takes the whole pot each month. Sometimes the pot is saved for a big event, or invested.',
          'The important part is that everyone agrees what happens before the money goes in. If nobody wrote it down, people remember differently later.',
        ],
      },
      {
        kind: 'formal',
        title: 'Types of group',
        bullets: [
          'Rotating savings group: each member receives the pooled contribution in turn.',
          'Burial or funeral society: funds are held to cover funeral and related costs for members and dependants.',
          'Goal-based savings club: money accumulates for a specific purpose such as school fees or a group purchase.',
          'Investment club: contributions are invested in assets and members share the returns and the risk.',
          'Community lending group: funds are lent to members or the local community, creating credit risk that must be managed.',
        ],
      },
      {
        kind: 'detail',
        title: 'What must be in the constitution',
        bullets: [
          'The purpose, and what the group is not for',
          'The contribution amount and date, and what happens when a member misses a payment',
          'Who may hold money, on what account, and with what number of signatures',
          'How records are kept and where they are stored',
          'How decisions are made and whether certain decisions require a unanimous vote',
          'How disputes are resolved and how a member may leave',
          'What happens to a member share on death, resignation or default',
          'How money is invested, if at all, and who has the authority to execute a transaction',
          'How often members receive a written statement, and in what form',
        ],
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: keep the numbers visible',
        formula: 'Member balance = Total contributions made - Withdrawals received + Share of declared growth',
        steps: [
          'Twenty members contribute R1 000 each per month, giving R20 000 a month and R240 000 a year.',
          'Bank the contributions into an account requiring two or more signatories.',
          'Record every contribution in a shared ledger that members can inspect.',
          'If the group lends to members, record the amount, the rate, the repayment date and the decision maker.',
          'At year end, produce a one-page statement of contributions, withdrawals, growth, expenses and balances.',
          'Distribute or roll over the balance according to the constitution, with members signing acknowledgement.',
        ],
      },
      {
        kind: 'risks',
        title: 'Warning signs in a group',
        bullets: [
          'One person holds all the money with no second signatory',
          'No written constitution, or a constitution nobody has read',
          'No statements issued, or statements that cannot be reconciled',
          'Loans to members recorded informally or not at all',
          'Pressure to invest the group money in an outside opportunity promising high returns',
          'Officials serving indefinitely without re-election',
          'No process for a member to leave and receive their share',
          'Disputes settled by argument rather than by agreed rules',
        ],
      },
      {
        kind: 'context',
        title: 'South African context',
        body: [
          'Stokvels are a well-established form of collective saving in South Africa, with member numbers in the millions. Groups may register for tax purposes, depending on their scale and activities, and some banks and asset managers offer specific accounts for them.',
          'If a group pools money for investment, the same regulatory and risk questions apply as for an individual: is the provider licensed, is the asset understood, and is the money accessible under the agreed rules?',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'Write the rules down before the money arrives',
          'Two signatories and a shared ledger prevent most failures',
          'Issue a written statement at least once a year',
          'Record member loans formally, with a repayment schedule',
          'Group money is not immune to investment fraud',
        ],
      },
    ],
    quiz: [
      {
        id: 'q28-1',
        type: 'multiple-choice',
        prompt: 'Which single measure most reduces the risk of money going missing in a stokvel?',
        options: [
          'Electing a popular chairperson',
          'Requiring two signatories and keeping a shared ledger that members can inspect',
          'Investing all contributions in one high-growth share',
          'Meeting only once a year',
        ],
        correctIndex: 1,
        whyCorrect: 'Dual authorisation and visible records are the most direct controls against misappropriation and honest error.',
        whyOthersWrong: [
          'Popularity is not a control and may reduce challenge to an official.',
          'Concentration increases risk rather than protecting the fund.',
          'Infrequent meetings reduce oversight.',
        ],
        lessonLink: 'library-long-term-investing',
      },
    ],
    governance: g(),
    worksheet: {
      title: 'Worksheet: group rules checklist',
      items: [
        'Purpose of the group, in one sentence',
        'Contribution amount, date and consequences of a missed payment',
        'Signatories and where the account is held',
        'How and where records are kept',
        'Decision rules for investment and lending',
        'What happens when a member leaves or dies',
      ],
    },
    furtherLearning: ['Budget, emergency fund and order of operations', 'Scams and investor protection', 'How to attend an AGM intelligently'],
  },

  /* ------------------------------------------------------------------ */
  /* SHARE SCHEMES                                                       */
  /* ------------------------------------------------------------------ */
  {
    id: 'L29-schemes',
    slug: 'employee-share-schemes-and-bbeee-ownership',
    schoolId: 'financial-planning',
    level: 3,
    title: 'Employee share schemes and broad-based ownership structures',
    minutes: 28,
    summary:
      'Many South Africans first own shares through an employer scheme or a broad-based ownership structure, not through a broker. This lesson explains what participants usually own, what sits between the share price and their pocket, which documents to read, and what to ask before assuming a benefit.',
    objectives: [
      'Identify the common types of employee and broad-based scheme',
      'Explain how debt in a scheme affects participant value',
      'List the documents a participant should request',
      'Ask the questions that clarify entitlements and exit',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'A persistent misunderstanding in South Africa is that holding shares through a scheme should automatically produce wealth. Sometimes it does. Sometimes the benefit is absorbed by debt, costs and structure before it reaches a participant. The difference is almost always documented, and rarely explained.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'Your school buys a big cake and says every learner owns a piece. That sounds wonderful. But the school borrowed money to buy the cake, and it must repay the loan out of cake sales before anyone eats.',
          'You do own a piece. Whether you get to eat it depends on how much is still owed and what has to be paid first. Ask for the paper that shows the loan.',
        ],
      },
      {
        kind: 'formal',
        title: 'The common structures',
        bullets: [
          'Employee share option plan: a right to buy shares at a set price after a vesting period, subject to conditions.',
          'Employee share purchase plan: employees buy shares, sometimes with a company contribution or discount.',
          'Forfeitable share plan: shares are awarded but can be forfeited if the employee leaves early or performance conditions fail.',
          'Employee share ownership plan: an arrangement, often through a trust, under which employees collectively hold a stake.',
          'Broad-based ownership scheme: a structure that holds shares for the benefit of a defined beneficiary group, often with funding arrangements.',
          'Trust or special purpose vehicle: the legal entity that usually holds the shares and the funding on behalf of participants.',
        ],
      },
      {
        kind: 'detail',
        title: 'What sits between the share price and your pocket',
        bullets: [
          'Funding debt at the structure level, and the interest and capital repayments on it',
          'Vesting conditions and dates before a benefit becomes realisable',
          'Dividend flows that may service debt before reaching participants',
          'Administration, trustee, legal and advisory costs',
          'Employee tax consequences at vesting, acquisition or disposal',
          'Restrictions on selling, and the defined events that allow an exit',
          'Rules on what happens if you resign, are retrenched or die',
        ],
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: the question that matters',
        formula: 'Value to participant = Gross value of the holding - Structure debt - Costs - Tax',
        steps: [
          'Find the number of shares allocated to you, or to your trust, per participant.',
          'Find the current share price and multiply to get gross value.',
          'Find the structure level debt outstanding, and the repayment schedule.',
          'Find the annual cost stack and the dividend flows, and see whether they net off.',
          'Find the tax treatment at the point the benefit reaches you.',
          'Work out the share price at which the remaining value after all deductions becomes positive and meaningful.',
          'Ask for that arithmetic in writing, from the scheme administrator.',
        ],
      },
      {
        kind: 'context',
        title: 'South African context',
        body: [
          'Employee and broad-based ownership structures are widespread in South Africa and have supported genuine wealth creation for many participants. They have also produced disappointment where funding and cost structures meant that headline share gains did not translate into participant value.',
          'This is almost never a fraud. It is a structure that was not explained in plain language. A participant who asks for the key documents and the arithmetic is doing exactly what a shareholder should do.',
        ],
      },
      {
        kind: 'risks',
        title: 'Warning signs',
        bullets: [
          'No participant statement, or statements with no explanation of deductions',
          'No documentation describing the funding or the trust deed',
          'No clear vesting or exit date',
          'Costs that are described as administrative but never quantified',
          'Promises that the value is guaranteed by the employer',
          'No process for asking questions or raising a dispute',
          'A scheme that cannot state what happens on resignation or death',
        ],
      },
      {
        kind: 'questions',
        title: 'Documents to request',
        bullets: [
          'The scheme or trust deed and any rules',
          'The funding agreement and current outstanding balance',
          'Your personal allocation, vesting schedule and conditions',
          'The written basis for any deduction from your benefit',
          'The tax treatment at each stage, with a reference to current guidance',
          'The exit mechanism, permitted sale, and events that trigger settlement',
          'The complaint and dispute process',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'A scheme interest is not the same as directly held listed shares',
          'Debt and costs sit between gross value and participant value',
          'Vesting, exit and tax determine when and how much you receive',
          'Request the deed, the allocation and the funding balance in writing',
          'A structure that cannot explain deductions should be questioned',
        ],
      },
    ],
    quiz: [
      {
        id: 'q29-1',
        type: 'scenario',
        prompt: 'Your scheme shares have doubled in price but your participant statement is lower than expected. What is the most useful first step?',
        options: [
          'Assume fraud and stop attending meetings',
          'Request the trust deed, the outstanding structure debt and the itemised deductions',
          'Sell whatever you can immediately without reading the rules',
          'Ignore it, because share prices move',
        ],
        correctIndex: 1,
        whyCorrect: 'The gap between the share price and your value is usually explained by structure debt, costs and tax. Those are documented and can be inspected.',
        whyOthersWrong: [
          'Fraud is possible but unusual, and abandoning the process removes your ability to ask.',
          'Selling without understanding the rules may breach restrictions or forfeit benefits.',
          'Ignoring an unexplained gap leaves an important question unanswered.',
        ],
        lessonLink: 'library-behaviour-and-protection',
      },
    ],
    governance: g(),
    worksheet: {
      title: 'Worksheet: my scheme interest',
      items: [
        'Structure type and legal entity',
        'Shares or units allocated to me, and vesting dates',
        'Structure debt outstanding and who services it',
        'Dividend flow and how it is applied',
        'Annual costs and who approves them',
        'Tax point and the current guidance relied on',
      ],
    },
    furtherLearning: ['Case studies: ownership structures', 'Dividends and investment income', 'South African tax concepts for investors'],
  },

  /* ------------------------------------------------------------------ */
  /* INSURANCE / ESTATE                                                  */
  /* ------------------------------------------------------------------ */
  {
    id: 'L30-protection',
    slug: 'insurance-wills-and-estate-basics',
    schoolId: 'financial-planning',
    level: 3,
    title: 'Insurance, wills and estate basics for investors',
    minutes: 26,
    summary:
      'A portfolio is part of a financial plan, and a plan fails without protection and continuity. This lesson covers the insurance most investors actually need, what a will and beneficiary nomination do, and why dying without a clear plan can convert a well-invested estate into a costly dispute.',
    objectives: [
      'Distinguish short-term, long-term and income protection insurance',
      'Explain the purpose of a will and an executor',
      'Explain the difference between a beneficiary nomination and a will',
      'Identify the records an executor will need',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'You can build an excellent investment portfolio and lose a large part of its value to an uninsured event or an unnecessarily complex estate. Protection and estate planning are not the exciting part of finance. They are the part that protects everything else.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'Insurance is paying a small amount regularly so that if something terrible happens, a big amount is available. You are not buying a reward. You are buying the removal of a disaster you could not pay for yourself.',
          'A will is a letter saying who should look after your things when you are gone. If you do not write it, the law uses a default plan that may not be the one you wanted.',
        ],
      },
      {
        kind: 'formal',
        title: 'The three broad types of cover',
        bullets: [
          'Short-term insurance: protects assets such as a home, contents or vehicle against defined events.',
          'Long-term insurance: life cover and disability cover that pays a benefit on death or a defined event.',
          'Income protection: replaces part of your income if illness or injury prevents you from earning.',
          'Funeral cover: a defined benefit for funeral costs, often bought separately.',
          'Medical scheme membership: not insurance in the short-term sense, but central to protecting savings from healthcare costs.',
        ],
      },
      {
        kind: 'detail',
        title: 'Wills, executors and beneficiaries',
        body: [
          'A will is a document that sets out how your estate should be dealt with, who should administer it, and who should receive what. The executor is the person or institution appointed to wind up the estate, pay debts and distribute the remainder.',
          'A beneficiary nomination on a retirement fund or policy directs the fund or insurer how to consider paying a benefit. It is not identical to a bequest in a will, and the fund or insurer retains discretion in some structures. Read the rules of each product rather than assuming.',
        ],
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: how much cover is a judgement, not a formula',
        formula: 'Approximate need = Debts + Income replacement + Specific goals - Existing assets and cover',
        steps: [
          'Total outstanding debt, including bond, vehicle and personal loans.',
          'Estimated annual household expenses, multiplied by the number of years the dependants would need support.',
          'Specific goals such as education costs.',
          'Subtract existing liquid assets and any cover already in place, including group benefits.',
          'The remainder indicates the approximate shortfall to consider.',
          'This is a starting point for a conversation with a licensed professional, not a personal recommendation.',
        ],
        caution: 'Insurance needs depend on your dependants, debts, health, income and existing benefits. We do not provide personal advice. Use this arithmetic to understand the components, then consult a licensed adviser.',
      },
      {
        kind: 'risks',
        title: 'Common protection mistakes',
        bullets: [
          'No will, which leaves distribution to the default legal rules',
          'A will that has not been reviewed after marriage, divorce, or the birth of a child',
          'Beneficiary nominations on retirement funds or policies that were never updated',
          'Under-insuring a bond and leaving a family with debt and no home',
          'Over-insuring low-probability events and under-insuring income loss',
          'Cancelling cover to invest the premium, without a replacement for the risk',
          'Not telling anyone where the policies, will and records are kept',
          'Naming a minor as a direct beneficiary with no testamentary trust in place',
        ],
      },
      {
        kind: 'detail',
        title: 'The records an executor will need',
        bullets: [
          'The original signed will and the contact details of the executor',
          'A list of bank accounts, investments and policies, with institution names',
          'A list of debts and regular obligations',
          'Recent statements for retirement products and beneficiary nominations',
          'Property details and any title deeds',
          'Tax numbers and recent returns',
          'A record of digital accounts, kept securely, without passwords written into the will',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'Insurance removes catastrophic risks you cannot self-fund',
          'A will is the document that prevents default rules applying',
          'Beneficiary nominations are not the same as a will',
          'Review both after any major life event',
          'Keep a single, findable record of policies and accounts',
        ],
      },
    ],
    quiz: [
      {
        id: 'q30-1',
        type: 'true-false',
        prompt: 'A beneficiary nomination on a retirement fund is always legally identical to a bequest in a will.',
        options: ['True', 'False'],
        correctIndex: 1,
        whyCorrect: 'They are different mechanisms. A nomination directs the fund how to consider paying a benefit, and the fund rules and applicable legislation govern its effect.',
        whyOthersWrong: ['Treating the two as identical is a common estate-planning error that can produce an unexpected distribution.'],
        lessonLink: 'library-long-term-investing',
      },
    ],
    governance: g(),
    worksheet: {
      title: 'Worksheet: protection and continuity',
      items: [
        'Dependants and the support they would need',
        'Total debts and monthly obligations',
        'Existing cover, including group benefits',
        'Will signed and reviewed on which date',
        'Beneficiary nominations and the date last updated',
        'Where the will, policies and records are kept, and who knows',
      ],
    },
    furtherLearning: ['Retirement: funds, preservation and drawdown', 'Budget, emergency fund and order of operations', 'Building a basic financial plan'],
  },
];
