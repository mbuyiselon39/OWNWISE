import { Lesson } from '../types';

/* Governance defaults for newly authored lessons. Every lesson carries a named
   owner, reviewer, version and review date, per the collection policy. */
const g = (version = '1.5.0', lastReviewed = '2026-10-04') => ({
  owner: 'OwnWise Academy Curriculum Team',
  author: 'OwnWise Academy Content Author',
  reviewer: 'Independent financial education reviewer',
  approver: 'OwnWise Academy Head of Education',
  publishedOn: '2026-02-02',
  lastReviewed,
  nextReview: '2027-04-04',
  jurisdiction: 'South Africa',
  version,
  status: 'Published' as const,
  sources: [
    'OwnWise Academy editorial standard v1.5',
    'Plain-language explanation authored for this collection; no third-party text reproduced',
  ],
});

export const EXTRA_LESSONS: Lesson[] = [
  /* ---------------------------------------------------------------- */
  /* ETFS                                                             */
  /* ---------------------------------------------------------------- */
  {
    id: 'L6-etf',
    slug: 'what-is-an-etf',
    schoolId: 'etfs',
    level: 2,
    title: 'What is an ETF, and what risk does it actually remove?',
    minutes: 24,
    summary:
      'An exchange traded fund is one listed product that can hold a basket of underlying investments. It removes single-company concentration risk. It does not remove market risk, currency risk or the risk that the index itself is concentrated.',
    objectives: [
      'Explain what an ETF is and how it is priced',
      'Distinguish an ETF from a single share and from a unit trust',
      'Read a total expense ratio and a holdings list',
      'State which risks an ETF does not remove',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'Most beginner portfolios are eventually built with a fund rather than twenty separate shares. Understanding what sits inside the fund, what it costs and what it cannot protect you from is the difference between diversification and the feeling of diversification.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'Imagine you want to own a little bit of one hundred different shops, but buying a slice of each one would take weeks and cost a fortune in fees. So a company buys all one hundred slices, puts them in one box, and sells you a small piece of the box. That box is an ETF.',
          'The box is only as good as what is inside it. If the box contains one hundred technology companies, then it is still a technology bet. Diversification is about what is inside, not how many things you own.',
        ],
      },
      {
        kind: 'formal',
        title: 'Formal definition',
        body: [
          'An exchange traded fund is a listed collective investment vehicle that typically tracks an index or another defined basket of assets. It trades on an exchange throughout the trading day at a market price, and charges an ongoing total expense ratio.',
          'Replication may be physical, where the fund buys the underlying securities, or synthetic, where it obtains exposure through a derivative arrangement with a counterparty. The two structures carry different risks.',
        ],
      },
      {
        kind: 'detail',
        title: 'ETF versus share versus unit trust',
        bullets: [
          'A share is ownership of one company. A company failure can wipe out that position.',
          'An ETF is a basket. One company failure affects only its weight in the basket.',
          'A unit trust is also pooled, but is priced once a day at net asset value and is usually actively managed. An ETF trades continuously and is usually passive.',
          'Passive does not mean safe. It means the fund does not attempt to choose holdings.',
        ],
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: what a total expense ratio costs',
        formula: 'Annual cost = Invested amount x TER',
        steps: [
          'You invest R100 000 in an ETF with a TER of 0.45% per year.',
          'Annual cost = R100 000 x 0.0045 = R450.',
          'A comparable fund with a 1.60% TER costs R1 600 per year, or R1 150 more.',
          'Over 25 years, that difference compounds. The fee impact calculator shows the full effect.',
        ],
        body: [
          'The TER is not the whole cost. Brokerage, bid-offer spread, securities transfer tax where applicable and any platform fee sit outside it. Compare total investment cost, not only the headline ratio.',
        ],
      },
      {
        kind: 'risks',
        title: 'What an ETF does not remove',
        bullets: [
          'Market risk: the whole basket can fall',
          'Concentration risk inside the index, for example a market-cap weighted index dominated by a few large companies',
          'Currency risk when the fund holds offshore assets',
          'Tracking difference, where the fund underperforms its index after costs',
          'Liquidity risk in thinly traded ETFs, shown by a wide bid-offer spread',
          'Counterparty risk in synthetic structures',
        ],
      },
      {
        kind: 'misconceptions',
        title: 'Common misconceptions',
        bullets: [
          '"An ETF cannot lose money." It can lose as much as its underlying index.',
          '"More holdings always means more diversified." Twenty holdings in one sector is one bet.',
          '"Global means safer." Global adds currency exposure and offshore market risk.',
        ],
      },
      {
        kind: 'exercise',
        title: 'Practical exercise',
        body: [
          'Open any ETF fact sheet and find four numbers: the TER, the number of holdings, the top ten weightings, and the tracking difference over three years. Then answer: what percentage of the fund sits in its ten largest holdings, and does that match the word "diversified"?',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'An ETF is a basket, not a guarantee',
          'Diversification depends on what is inside the basket',
          'TER is a useful starting point, not the full cost',
          'Index concentration, currency and liquidity risk remain',
        ],
      },
    ],
    quiz: [
      {
        id: 'q6-1',
        type: 'multiple-choice',
        prompt: 'An equity ETF tracks an index dominated by ten large companies. Which statement is most accurate?',
        options: [
          'The ETF eliminates concentration risk because it holds many shares',
          'The ETF carries concentration risk through those ten weightings',
          'The ETF has no market risk because it is listed',
          'The ETF cannot fall unless a company is delisted',
        ],
        correctIndex: 1,
        whyCorrect:
          'Diversification is a property of the holdings and their weights. A market-cap weighted index can be dominated by a handful of names, so the fund inherits that concentration.',
        whyOthersWrong: [
          'Owning many lines does not help if ten of them dominate the portfolio weight.',
          'Being listed says nothing about market risk. A listed fund can fall with its market.',
          'Delisting is a corporate action, not the main driver of fund prices.',
        ],
        lessonLink: 'courses',
      },
    ],
    governance: g(),
    worksheet: {
      title: 'Worksheet: reading an ETF fact sheet',
      items: [
        'Fund name, index and replication method',
        'Total expense ratio',
        'Number of holdings and top ten weightings',
        'Domestic or offshore, and currency exposure',
        'Tracking difference over three and five years',
        'One risk this fund does not remove',
      ],
    },
    furtherLearning: ['Unit trusts and managed funds', 'Portfolio construction', 'Fee impact calculator'],
  },

  /* ---------------------------------------------------------------- */
  /* UNIT TRUSTS                                                      */
  /* ---------------------------------------------------------------- */
  {
    id: 'L7-unit-trust',
    slug: 'unit-trusts-and-managed-funds',
    schoolId: 'unit-trusts',
    level: 2,
    title: 'Unit trusts: units, mandates and the cost stack',
    minutes: 22,
    summary:
      'A unit trust pools money and a manager invests it according to a mandate. Learn how units and net asset value work, what a benchmark measures, and how management, administration, advice and performance fees combine into your real cost.',
    objectives: [
      'Explain units and net asset value',
      'Distinguish active from passive management',
      'Read a fund fact sheet and a benchmark comparison',
      'Identify every layer of fund cost',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'A fund can look excellent and still disappoint once fees are counted. Learning to read the fact sheet, the mandate and the cost stack takes an afternoon and affects every year that follows.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'A unit trust is a big pot. Many people put money in. A manager decides what to buy with the pot. Your money buys units, and each unit is worth the pot divided by the number of units. That value is the net asset value.',
          'The manager is paid every year, whether the pot grows or shrinks. That is why the fee matters even in a bad year.',
        ],
      },
      {
        kind: 'formal',
        title: 'Formal definitions',
        body: [
          'A unit trust is a collective investment scheme in which investors buy units representing a proportional share of the fund portfolio. Net asset value per unit is the value of the fund assets less its liabilities, divided by the number of units in issue.',
          'A mandate is the documented investment objective and constraint set given to the manager. A benchmark is the reference against which the manager performance is measured.',
        ],
        formula: 'NAV per unit = (Fund assets - Fund liabilities) / Units in issue',
      },
      {
        kind: 'detail',
        title: 'Fund categories you will meet',
        bullets: [
          'Money market: very short-term lending, lowest volatility, interest-like returns',
          'Income and bond funds: fixed income, sensitive to interest rates',
          'Balanced and multi-asset funds: a mix of shares, bonds, property and cash inside regulation',
          'Equity funds: shares only, highest expected volatility',
          'Property funds: listed property, rate sensitive',
          'Global and offshore funds: currency and offshore market exposure',
        ],
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: the full cost stack',
        formula: 'Total investment cost = Management + Administration + Advice + Performance fees',
        steps: [
          'Management fee: 1.25% per year.',
          'Administration and platform fee: 0.35% per year.',
          'Adviser fee, if applicable: 0.50% per year.',
          'Performance fee: 0 to 2%, depending on the mandate.',
          'Total, before performance fees: 1.25 + 0.35 + 0.50 = 2.10% per year.',
          'On R250 000 that is R5 250 per year, before a performance fee and before transaction costs inside the fund.',
        ],
        body: [
          'A performance fee shares gains with the manager. Check the hurdle, the high-water mark and whether the fee can be charged for returns the market delivered rather than the manager.',
        ],
      },
      {
        kind: 'risks',
        title: 'Risks to check before choosing a fund',
        bullets: [
          'Manager risk: the person who built the record may leave',
          'Style drift: a fund taking risk outside its mandate',
          'Benchmark mismatch: a fund compared with the wrong index',
          'Valuation risk in funds holding illiquid assets',
          'Concentration risk in a supposedly diversified fund',
          'Liquidity mismatch between redemption terms and underlying assets',
        ],
      },
      {
        kind: 'misconceptions',
        title: 'Common misconceptions',
        bullets: [
          '"Past performance tells me what is coming." It tells you what happened, and often reflects luck or a favourable market.',
          '"A lower fee means lower quality." Sometimes, but an expensive fund is not automatically skilled.',
          '"The benchmark is the return I will get." Fees, taxes and timing sit between you and the benchmark.',
        ],
      },
      {
        kind: 'exercise',
        title: 'Practical exercise',
        body: [
          'Find two South African multi-asset funds. For each, record the mandate, benchmark, three- and five-year performance, full cost, and the largest ten holdings. Then write one sentence on which you would research further and why. Do not decide to invest, only to research.',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'Units represent proportional ownership of the pooled fund',
          'Active management is a fee and a promise, not a guarantee',
          'Total cost is a stack, not a single number',
          'Benchmarks must match the mandate to mean anything',
        ],
      },
    ],
    quiz: [
      {
        id: 'q7-1',
        type: 'calculation',
        prompt: 'A fund charges 1.20% management, 0.30% administration and 0.50% advice. What is the total annual cost on R200 000, before performance fees?',
        options: ['R2 000', 'R4 000', 'R6 000', 'R600'],
        correctIndex: 1,
        whyCorrect: 'Total cost is 1.20 + 0.30 + 0.50 = 2.00%. 2.00% of R200 000 = R4 000 per year.',
        whyOthersWrong: [
          'That equals 1%, which ignores part of the stack.',
          'That equals 3%, which double-counts the advice fee.',
          'That equals 0.3%, which is only the administration fee.',
        ],
        lessonLink: 'courses',
      },
    ],
    governance: g(),
    worksheet: {
      title: 'Worksheet: comparing two unit trusts',
      items: [
        'Fund name and category',
        'Mandate and benchmark',
        'Three- and five-year performance against benchmark',
        'Total investment cost',
        'Largest ten holdings',
        'One conflict of interest to check',
      ],
    },
    furtherLearning: ['ETF and index investing', 'Portfolio construction', 'Fee impact calculator'],
  },

  /* ---------------------------------------------------------------- */
  /* BONDS                                                            */
  /* ---------------------------------------------------------------- */
  {
    id: 'L8-bonds',
    slug: 'bonds-and-fixed-income',
    schoolId: 'bonds',
    level: 2,
    title: 'Bonds: lending instead of owning',
    minutes: 26,
    summary:
      'A bond is a loan. You are the lender. We work through face value, coupons, maturity, yield and duration, then the five risks that actually damage bondholders, and why prices fall when interest rates rise.',
    objectives: [
      'Define face value, coupon and maturity',
      'Calculate a simple running yield',
      'Explain why bond prices move inversely to rates',
      'Separate credit risk from interest-rate risk',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'Fixed income is where many retirees end up, often without understanding that a bond fund can fall. If you lend money for ten years at a fixed rate and rates rise, the value of your loan falls to anybody buying it today. That is not a theory; it is arithmetic.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'A bond is an IOU. A government or company borrows R1 000 from you and promises to pay you R70 every year, then give back the R1 000 at the end. The R70 is the coupon. The end date is maturity.',
          'If the bank starts offering R90 for new loans, nobody wants your R70 IOU at full price. You would have to accept less for it. That is why your bond price falls when interest rates rise.',
        ],
      },
      {
        kind: 'formal',
        title: 'Formal definitions',
        body: [
          'Face value, or principal, is the amount repaid at maturity. The coupon rate is the fixed annual interest paid on face value. Maturity is the date the principal is repaid.',
          'Yield is your annual income expressed as a percentage of the price you paid. Yield to maturity accounts for the price, the coupons and the capital gain or loss if held to maturity. Duration is a measure of price sensitivity to interest rate changes.',
        ],
        formula: 'Running yield = Annual coupon / Price paid x 100',
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: price, yield and a rate move',
        formula: 'Running yield = Coupon / Price ; new price falls when yields rise',
        steps: [
          'A bond has a 7% coupon on R1 000 face value, paying R70 a year.',
          'Bought at R1 000, the running yield is 70 / 1 000 = 7.00%.',
          'If the price falls to R900, the yield rises to 70 / 900 = 7.78%.',
          'Same coupon, lower price, higher yield. Price and yield move in opposite directions.',
          'Now assume rates rise by two percentage points. A bond with a long duration might lose roughly twice its duration in percentage terms. A ten-year duration can lose about 20% of value.',
        ],
      },
      {
        kind: 'risks',
        title: 'The five risks that actually matter',
        bullets: [
          'Credit risk: the issuer may not pay. This is why credit ratings exist.',
          'Default risk: the extreme end of credit risk, where payment stops altogether.',
          'Interest-rate risk: prices fall when rates rise, and long-dated bonds fall most.',
          'Inflation risk: a fixed coupon buys less each year, so real returns can be negative.',
          'Reinvestment risk: coupons received may have to be reinvested at lower rates.',
          'Liquidity risk: some corporate bonds are hard to sell without a discount.',
        ],
      },
      {
        kind: 'detail',
        title: 'Duration in plain language',
        body: [
          'Duration is not the same as maturity, though the two are related. It estimates how much a bond price moves for a one percentage point change in yields. A duration of six means roughly a 6% price change for a 1% rate move. Longer duration, more sensitivity.',
          'This matters because a bond fund advertising "safe income" can hold very long-dated paper and experience substantial capital losses when rates rise.',
        ],
      },
      {
        kind: 'misconceptions',
        title: 'Common misconceptions',
        bullets: [
          '"Bonds cannot lose money." They can, and did, in rate-rise cycles.',
          '"A high coupon means a good bond." The coupon is fixed at issue. The yield reflects the price you paid and the risk you take.',
          '"Government bonds have no risk." They have low credit risk in rand terms. They still carry inflation and duration risk.',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'A bond is a loan, and you are the lender',
          'Coupon is not the same as yield',
          'Price falls as yields rise',
          'Credit and duration risks are different and both matter',
        ],
      },
    ],
    quiz: [
      {
        id: 'q8-1',
        type: 'calculation',
        prompt: 'A bond with a R1 000 face value pays a 6% coupon. You buy it for R800. What is the running yield?',
        options: ['6.00%', '7.50%', '8.00%', '4.80%'],
        correctIndex: 1,
        whyCorrect: 'The coupon is R60. Running yield is 60 / 800 = 7.50%.',
        whyOthersWrong: [
          'That is the coupon rate on face value, not the yield on the price you paid.',
          'That would require a price of about R750.',
          'That is a calculation on the wrong base entirely.',
        ],
        lessonLink: 'courses',
      },
    ],
    governance: g(),
    worksheet: {
      title: 'Worksheet: reading a bond or bond fund',
      items: [
        'Issuer and credit rating',
        'Coupon, maturity and duration',
        'Price paid and running yield',
        'Inflation assumption and real return',
        'What happens to price if rates rise 2%',
        'One reason this may not suit a short horizon',
      ],
    },
    furtherLearning: ['Interest and inflation', 'Portfolio construction', 'Building a basic financial plan'],
  },

  /* ---------------------------------------------------------------- */
  /* PROPERTY                                                         */
  /* ---------------------------------------------------------------- */
  {
    id: 'L9-property',
    slug: 'property-rental-yield-and-leverage',
    schoolId: 'property',
    level: 2,
    title: 'Property: rental yield and the leverage trap',
    minutes: 28,
    summary:
      'Bricks are not automatically safe. We calculate gross and net rental yield, deduct every real cost, then look at what borrowing does to both the return and the loss. We finish with listed property, where the same economics appear in a more liquid form.',
    objectives: [
      'Distinguish gross from net rental yield',
      'List the costs buyers routinely underestimate',
      'Explain how leverage magnifies gains and losses',
      'Compare physical and listed property',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'Property is the most emotionally defended asset class in South Africa and the one most often bought with a spreadsheet that omits half the costs. A 7% gross yield can be a negative net yield once levies, rates, maintenance and vacancies are counted.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'You buy a flat for R1 000 000 and rent it out for R7 000 a month. That sounds like R84 000 a year, but you still pay levies, rates, insurance, repairs and sometimes a manager. What is left is your real rental income.',
          'If you borrowed most of the money, the bank still wants its payment every month, even when the tenant leaves. Borrowing makes a good outcome bigger and a bad outcome much worse.',
        ],
      },
      {
        kind: 'formal',
        title: 'Formal definitions',
        body: [
          'Gross rental yield is annual rent divided by purchase price. Net rental yield deducts operating costs. Neither deducts the bond repayment, because that is financing, not an operating cost.',
          'Leverage is the use of borrowed money. Positive leverage raises your return on your own capital when the asset return exceeds borrowing cost. Negative leverage does the opposite, and it does so quietly.',
        ],
        formula: 'Net yield = (Annual rent - Annual costs) / Purchase price x 100',
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: the numbers a brochure leaves out',
        formula: 'Net yield = (Rent x 12 - Costs) / Price',
        steps: [
          'Purchase price: R1 200 000 including transfer costs.',
          'Monthly rent: R8 000, so annual rent R96 000.',
          'Levies R18 000, rates R9 000, insurance R4 000, maintenance R12 000, vacancy allowance R8 000, managing agent R7 200.',
          'Total operating costs: R58 200.',
          'Net rental income: R96 000 - R58 200 = R37 800.',
          'Gross yield: 96 000 / 1 200 000 = 8.00%.',
          'Net yield: 37 800 / 1 200 000 = 3.15%.',
        ],
        body: [
          'Now add a bond. At 11.5% over 20 years on R1 000 000, the monthly repayment is about R10 664. Your rent is R8 000. Before costs, the property is already short by about R2 664 per month, and after costs the shortfall is far larger. That can still be a deliberate strategy, but it must be a conscious one.',
        ],
      },
      {
        kind: 'risks',
        title: 'Property risks',
        bullets: [
          'Vacancy risk: a tenant leaving can remove the entire income stream',
          'Interest-rate risk on a variable bond',
          'Liquidity risk: selling takes months, not minutes',
          'Concentration risk: one building, one area, one tenant profile',
          'Maintenance surprises, especially in older buildings',
          'Legal and eviction processes that take time and cost money',
          'Property scams and deposit fraud in the buying process',
        ],
      },
      {
        kind: 'detail',
        title: 'Listed property is a different instrument',
        body: [
          'A real estate investment trust is a listed company that owns properties and distributes most of its rental income. You can sell it in a day, which removes much of the liquidity problem but introduces market price volatility. It is also sensitive to interest rates, because higher funding costs reduce distributions.',
          'Look at loan-to-value, occupancy, tenant concentration and the lease expiry profile before judging a distribution yield. A high yield can signal stress.',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'Gross yield flatters; net yield tells the truth',
          'Bond repayments sit outside operating costs but inside your cash flow',
          'Leverage magnifies both directions',
          'Listed property trades liquidity for price volatility',
        ],
      },
    ],
    quiz: [
      {
        id: 'q9-1',
        type: 'calculation',
        prompt: 'Annual rent is R96 000, operating costs are R58 200 and the purchase price is R1 200 000. What is the net rental yield?',
        options: ['8.00%', '3.15%', '4.85%', '11.15%'],
        correctIndex: 1,
        whyCorrect: 'Net income is R96 000 - R58 200 = R37 800. R37 800 / R1 200 000 = 3.15%.',
        whyOthersWrong: [
          'That is the gross yield before any costs.',
          'That is the cost ratio, not the yield.',
          'That adds costs instead of deducting them.',
        ],
        lessonLink: 'courses',
      },
    ],
    governance: g(),
    worksheet: {
      title: 'Worksheet: property cash flow',
      items: [
        'Purchase price including transfer and bond costs',
        'Monthly rent and expected vacancy',
        'Levies, rates, insurance, maintenance and management',
        'Bond repayment at a realistic rate',
        'Net monthly cash flow before tax',
        'What happens to cash flow if the rate rises 2%',
      ],
    },
    furtherLearning: ['Bonds and fixed income', 'Portfolio construction', 'Rental yield calculator'],
  },

  /* ---------------------------------------------------------------- */
  /* TAX                                                              */
  /* ---------------------------------------------------------------- */
  {
    id: 'L10-tax',
    slug: 'south-african-tax-concepts-for-investors',
    schoolId: 'tax',
    level: 4,
    title: 'South African tax concepts for investors',
    minutes: 30,
    summary:
      'A structure-first explanation of the tax concepts that affect investors: income versus capital, base cost, proceeds, dividend withholding tax, tax-free savings accounts and record keeping. Every figure is dated and pointed back to SARS rather than copied as a permanent rule.',
    objectives: [
      'Distinguish income from capital in principle',
      'Explain base cost, proceeds and the structure of a capital gain',
      'Explain what is withheld on dividends and by whom',
      'State why no tax figure on this site is a permanent rule',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'Tax changes returns and changes behaviour. Investors who keep clean records and understand the structure make better decisions and lose less to avoidable errors. Nothing here replaces a registered tax practitioner or the current SARS guidance.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'Some money arrives because you did work or earned interest. Some arrives because something you owned became worth more. Tax treats those differently.',
          'If you bought a share for R40 and sold it for R65, the R25 difference is a capital gain. The R40 you paid is your base cost. Keep the receipt, because without it you cannot prove the R40.',
        ],
      },
      {
        kind: 'formal',
        title: 'Core concepts',
        bullets: [
          'Taxable income is the base on which income tax is calculated after allowable deductions and exemptions.',
          'Base cost is the amount you effectively paid for an asset, including certain allowable acquisition costs.',
          'Proceeds is what you receive on disposal, less allowable disposal costs.',
          'A capital gain or loss is proceeds minus base cost.',
          'Dividend withholding tax is deducted at source by the paying company or regulated intermediary before the dividend reaches you.',
          'PAYE is employees tax withheld by an employer and paid to SARS on your behalf.',
        ],
        formula: 'Capital gain or loss = Proceeds - Base cost',
      },
      {
        kind: 'detail',
        title: 'Income versus capital is a question of fact',
        body: [
          'There is no single checkbox that decides whether a gain is income or capital. Intention, holding period, frequency of transactions, the reason for acquisition and the way the activity is financed and organised all matter. A pattern of frequent buying and selling can indicate a revenue or trading intention, which is treated differently from a long-term investment.',
          'Because the answer changes the tax treatment, this is exactly the kind of question to put to a registered tax practitioner with your full facts.',
        ],
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: the structure of a capital gain',
        formula: 'Gain = Proceeds - Base cost',
        steps: [
          'You bought 1 000 shares at R40 each. Base cost R40 000, plus R400 brokerage = R40 400.',
          'You sell them for R65 each. Proceeds R65 000, less R500 brokerage = R64 500.',
          'Capital gain before any exclusion: R64 500 - R40 400 = R24 100.',
          'The taxable portion is not the whole gain. An inclusion rate applies, and an annual exclusion may apply, both of which depend on the tax year and your circumstances.',
          'We deliberately do not hardcode the inclusion rate or exclusion here. Check the current SARS guidance for the applicable year.',
        ],
      },
      {
        kind: 'risks',
        title: 'Common tax mistakes',
        bullets: [
          'Not keeping purchase records until the asset is sold years later',
          'Assuming a platform tax certificate contains everything you need',
          'Ignoring withholding tax when comparing a dividend yield',
          'Treating a frequent trading pattern as a long-term investment without advice',
          'Applying last year rates to this year returns',
          'Missing filing deadlines for provisional or annual returns',
        ],
      },
      {
        kind: 'warnings',
        title: 'Source discipline on this site',
        body: [
          'No rate, threshold, exclusion or rebate is presented here as permanently applicable. Every tax lesson states its jurisdiction and review date, and points to the official SARS publications for the current figures. Tax law is amended regularly and interpretation can change.',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'Income and capital receive different treatment',
          'Base cost and proceeds are the two halves of a capital gain',
          'Dividend withholding is deducted before payment',
          'Record keeping is a tax strategy',
          'Always confirm current figures with SARS or a professional',
        ],
      },
    ],
    quiz: [
      {
        id: 'q10-1',
        type: 'true-false',
        prompt: 'A capital gain is calculated as proceeds minus base cost.',
        options: ['True', 'False'],
        correctIndex: 0,
        whyCorrect: 'That is the structure of the calculation. The taxable portion then depends on the inclusion rate, exclusions and the tax year.',
        whyOthersWrong: ['The definition being tested is structurally correct, although the taxable amount is not the same as the gain.'],
        lessonLink: 'courses',
      },
    ],
    governance: g('1.5.0', '2026-10-04'),
    worksheet: {
      title: 'Worksheet: your investment tax records',
      items: [
        'Asset, quantity and purchase date',
        'Base cost including allowable acquisition costs',
        'Proceeds and disposal costs',
        'Dividends received and withholding deducted',
        'Tax certificate location',
        'One question for a registered tax practitioner',
      ],
    },
    furtherLearning: ['Dividends and investment income', 'Retirement planning', 'Building a basic financial plan'],
  },

  /* ---------------------------------------------------------------- */
  /* FINANCIAL STATEMENTS                                             */
  /* ---------------------------------------------------------------- */
  {
    id: 'L11-statements',
    slug: 'profit-is-not-cash',
    schoolId: 'financial-statements',
    level: 5,
    title: 'Profit is not cash: reading three statements',
    minutes: 32,
    summary:
      'The income statement answers what happened over a period. The balance sheet answers what is owned and owed at a point in time. The cash-flow statement answers where the cash went. Read together, they expose the companies that report profit while quietly running out of money.',
    objectives: [
      'Explain what each of the three statements answers',
      'Trace revenue to net profit and identify margin pressure',
      'Read working capital and debt from a balance sheet',
      'Reconcile profit to operating cash flow',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'The single most useful analytical question in equity research is whether reported profit is turning into cash. Businesses fail from a cash shortage, not from a lack of accounting profit. This lesson gives you the arithmetic to check.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'The income statement is your report card for the year: what you sold and what you spent. The balance sheet is a photograph on the last day: what you own and what you owe. The cash-flow statement is your bank statement: where the actual money moved.',
          'You can be told you made a profit because a customer promised to pay you later, and still have no money to pay salaries today. That is the whole problem in one sentence.',
        ],
      },
      {
        kind: 'formal',
        title: 'The three statements',
        bullets: [
          'Income statement: revenue, cost of sales, gross profit, operating expenses, operating profit, finance costs, tax, net profit, EPS and HEPS.',
          'Balance sheet: assets, liabilities and equity, with assets and liabilities split into current and non-current.',
          'Cash-flow statement: operating, investing and financing cash flows, ending in the movement in cash.',
          'Free cash flow is operating cash flow less capital expenditure, and is the cash genuinely available for dividends, debt reduction or reinvestment.',
        ],
        formula: 'Free cash flow = Operating cash flow - Capital expenditure',
      },
      {
        kind: 'example',
        title: 'The pattern that precedes trouble',
        body: [
          'A fictional logistics company reported a R30m profit in year one, R24m in year two and a R4m loss in year three. Its operating cash flow fell from R44m to R12m over the same period, while capital expenditure rose from R38m to R61m.',
          'Free cash flow was negative in all three years. The gap was funded by borrowings that rose from R40m to R62m a year. Dividends were still paid in the loss year.',
          'Every one of those facts was visible in the published statements, in the year it happened, without any inside information.',
        ],
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: reconcile profit to cash',
        formula: 'Operating cash flow should track reported profit over a cycle',
        steps: [
          'Start with net profit for the year.',
          'Add back non-cash charges such as depreciation and impairment.',
          'Adjust for movements in working capital: inventory, receivables and payables.',
          'The result is cash generated by operations, before interest and tax as presented.',
          'Compare this with reported profit across three to five periods.',
          'If profit rises while operating cash flow falls, find out why before buying the share.',
        ],
        body: [
          'Rising receivables can mean customers are paying more slowly. Rising inventory can mean goods are not selling. Rising payables can mean the company is leaning on suppliers. None of these is automatically fatal, but each is a question.',
        ],
      },
      {
        kind: 'risks',
        title: 'Red flags worth investigating',
        bullets: [
          'Profit consistently higher than operating cash flow',
          'Debt rising while operating profit falls',
          'Dividends funded by borrowings',
          'Goodwill growing faster than tangible assets',
          'Auditor qualification, resignation or a change of accounting policy',
          'Related-party transactions that are hard to understand',
          'Restatements of previous results',
          'Contingent liabilities disclosed only in the notes',
        ],
      },
      {
        kind: 'exercise',
        title: 'Practical exercise',
        body: [
          'Open the Financial Statements Lab. Read the three years of the fictional company, calculate its debt-to-equity ratio in year three, and identify the year in which free cash flow first turned negative. Then write the one question you would ask the finance director.',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'Each statement answers a different question',
          'Profit is an accounting measure; cash is a fact',
          'Working capital movements explain many profit-to-cash gaps',
          'Reading three to five periods reveals the direction of travel',
        ],
      },
    ],
    quiz: [
      {
        id: 'q11-1',
        type: 'multiple-choice',
        prompt: 'A company reports rising profits while operating cash flow falls for three years. What is the most appropriate first step?',
        options: [
          'Buy the share because profits are rising',
          'Investigate working capital, receivables and payables before drawing a conclusion',
          'Ignore it because profit is the official measure',
          'Assume the auditor is responsible for the gap',
        ],
        correctIndex: 1,
        whyCorrect:
          'A persistent gap between profit and operating cash flow is a question, and working capital is one of the common explanations. Investigate before concluding anything.',
        whyOthersWrong: [
          'Profit without cash is precisely the pattern that precedes trouble.',
          'Profit is an accounting measure, not proof that cash arrived.',
          'The auditor reports on the financial statements, not on your investment conclusion.',
        ],
        lessonLink: 'courses',
      },
    ],
    governance: g(),
    worksheet: {
      title: 'Worksheet: three-period statement comparison',
      items: [
        'Revenue and gross margin by year',
        'Operating profit and net profit by year',
        'Operating cash flow and capital expenditure by year',
        'Free cash flow by year',
        'Borrowings and interest cover by year',
        'The single largest red flag to explain',
      ],
    },
    furtherLearning: ['Company analysis and valuation', 'Statement lab', 'Company research template'],
  },

  /* ---------------------------------------------------------------- */
  /* VALUATION                                                        */
  /* ---------------------------------------------------------------- */
  {
    id: 'L12-valuation',
    slug: 'valuation-two-different-questions',
    schoolId: 'valuation',
    level: 5,
    title: 'Valuation: a good company and a good price are different questions',
    minutes: 30,
    summary:
      'Multiples are shortcuts, and every shortcut hides an assumption. We work through P/E, price to book, EV/EBITDA, free cash flow yield and the structure of a discounted cash flow, then return to the two questions that actually matter.',
    objectives: [
      'Calculate and interpret the main valuation multiples',
      'Explain why enterprise value includes debt',
      'Describe the inputs of a discounted cash flow',
      'Separate business quality from the price paid',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'A wonderful business bought at an excessive price can produce a poor return for a decade. A mediocre business bought cheaply can do well. Valuation is the discipline that keeps those two facts separate.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'Suppose you want to buy a shop that earns R10 000 a year. The owner wants R100 000. You are paying ten years of current profit. That is a price-to-earnings ratio of ten.',
          'If another shop earns the same R10 000 but the owner wants R300 000, you are paying thirty years. The shop is not three times better. It is three times more expensive relative to what it earns.',
        ],
      },
      {
        kind: 'formal',
        title: 'The main multiples',
        bullets: [
          'P/E: price divided by earnings per share. How many years of current earnings you pay for.',
          'Forward P/E: the same, using forecast earnings. Forecasts are estimates.',
          'Price to book: price divided by book value per share. Useful where assets are the business.',
          'Price to sales: price divided by revenue per share. Useful when earnings are temporarily depressed.',
          'EV/EBITDA: enterprise value divided by earnings before interest, tax, depreciation and amortisation. Includes debt in the numerator.',
          'Dividend yield: dividend per share divided by price.',
          'Free cash flow yield: free cash flow divided by market capitalisation.',
        ],
        formula: 'Enterprise value = Market capitalisation + Debt - Cash',
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: P/E from a real set of numbers',
        formula: 'P/E = Price / EPS',
        steps: [
          'Share price: R48.00.',
          'Earnings per share: 320 cents, or R3.20.',
          'P/E = 48.00 / 3.20 = 15.0 times.',
          'Earnings yield, the inverse, is 1 / 15 = 6.7%.',
          'A rival with the same earnings but a price of R24 trades on 7.5 times and a 13.3% earnings yield.',
          'The multiple does not tell you which is better. It tells you what expectations are already in the price.',
        ],
      },
      {
        kind: 'detail',
        title: 'What a discounted cash flow actually does',
        body: [
          'A DCF projects future free cash flows, discounts them back to today at a required rate of return, and adds a terminal value for everything beyond the forecast period. The discount rate reflects the risk of the cash flows.',
          'Its value is not the single number it produces. Its value is that it forces you to state your assumptions: growth rate, margin, capital intensity and required return. Change the discount rate by two percent and the answer can move by a third. Show the sensitivity, never a single target price.',
        ],
      },
      {
        kind: 'misconceptions',
        title: 'Common misconceptions',
        bullets: [
          '"A low P/E means cheap." It can mean earnings are about to fall.',
          '"A high P/E means expensive." It can reflect durable high returns on capital.',
          '"Net asset value tells me what a company is worth." Many valuable assets are not on the balance sheet, and some recorded assets are worth less than stated.',
          '"The DCF gives me the right answer." It gives you the implication of your assumptions.',
        ],
      },
      {
        kind: 'exercise',
        title: 'Practical exercise',
        body: [
          'Choose two companies in the same sector. Calculate P/E, EV/EBITDA and free cash flow yield for both. Then write one paragraph answering the two questions separately: is each a good business, and is either priced sensibly? Do not conclude which is better overall.',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'Every multiple is a compressed assumption',
          'Comparisons only work inside similar businesses',
          'Enterprise value includes the debt you inherit',
          'A DCF is a discipline for stating assumptions, not a truth machine',
          'Business quality and price are separate questions',
        ],
      },
    ],
    quiz: [
      {
        id: 'q12-1',
        type: 'calculation',
        prompt: 'A share trades at R60 with earnings per share of 400 cents. What is the P/E?',
        options: ['6.7 times', '15.0 times', '24.0 times', '4.0 times'],
        correctIndex: 1,
        whyCorrect: 'EPS is R4.00. P/E = 60 / 4 = 15.0 times.',
        whyOthersWrong: [
          'That is the earnings yield, the inverse of the P/E.',
          'That would require EPS of R2.50.',
          'That confuses the EPS in cents with rand.',
        ],
        lessonLink: 'courses',
      },
    ],
    governance: g(),
    worksheet: {
      title: 'Worksheet: valuing one company',
      items: [
        'Price, shares in issue and market capitalisation',
        'Earnings per share and headline earnings per share',
        'P/E, EV/EBITDA and free cash flow yield',
        'Debt, cash and enterprise value',
        'Two closest competitors and their multiples',
        'Three assumptions that would change my conclusion',
      ],
    },
    furtherLearning: ['Financial statements', 'Company research template', 'P/E calculator'],
  },

  /* ---------------------------------------------------------------- */
  /* DIVIDENDS                                                        */
  /* ---------------------------------------------------------------- */
  {
    id: 'L13-dividends',
    slug: 'dividend-dates-and-dividend-traps',
    schoolId: 'dividends',
    level: 3,
    title: 'Dividends: declaration, ex-date, record date and the trap',
    minutes: 26,
    summary:
      'A dividend is a decision, not an obligation. We walk the full timeline from declaration to payment, explain why buying on the wrong day means you never receive it, and show why the highest yield on the board is often the one about to be cut.',
    objectives: [
      'Sequence the five dividend dates correctly',
      'Calculate dividend income, yield and payout ratio',
      'Judge whether a dividend is covered by free cash flow',
      'Recognise the dividend trap',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'The most common complaint from new shareholders is "I never received the dividend". Almost always the cause is the ex-dividend date, not fraud. Learning five dates prevents years of confusion.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'The company says: on Friday we will look at the list of owners and pay each of them R2 for every share. That Friday is the record date.',
          'Because buying a share takes a couple of days to settle, you must buy it a few days before Friday to be on the list. The day it becomes too late is the ex-date. If you buy on that day, the seller gets the money, not you.',
        ],
      },
      {
        kind: 'formal',
        title: 'The five dates, in order',
        bullets: [
          'Declaration date: the board announces the dividend per share.',
          'Last date to trade cum dividend: the final day you can buy and still be entitled.',
          'Ex-dividend date: from this day, a buyer is no longer entitled. The price often adjusts down by roughly the dividend.',
          'Record date: the company checks the register to determine who is paid.',
          'Payment date: the cash reaches entitled shareholders, net of dividend withholding tax.',
        ],
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: income, yield and cover',
        formula: 'Cash = Shares x DPS ; Yield = DPS / Price ; Payout = DPS / EPS',
        steps: [
          'You hold 800 shares. The declared dividend is 145 cents per share.',
          'Cash before withholding tax = 800 x R1.45 = R1 160.',
          'Withholding tax is deducted at source, so the amount received is lower than R1 160.',
          'Share price R29.00, so the yield is 1.45 / 29.00 = 5.00%.',
          'EPS is 180 cents, so the payout ratio is 1.45 / 1.80 = 80.6%.',
          'An 80.6% payout leaves little room for reinvestment or a bad year. Check free cash flow before assuming it will continue.',
        ],
      },
      {
        kind: 'risks',
        title: 'Why a high yield can be a warning',
        bullets: [
          'The price has fallen because the market expects a cut',
          'The dividend is being paid from borrowings rather than cash flow',
          'The payout ratio exceeds 100% of earnings',
          'Maintenance capital expenditure is being deferred to fund the dividend',
          'The business is in structural decline and is distributing its remaining value',
        ],
      },
      {
        kind: 'detail',
        title: 'Total return is the honest measure',
        body: [
          'A share paying a 6% yield that falls 12% in price has delivered a total return of about minus 6% before tax. Income and capital are two components of one outcome. Looking only at the dividend is like judging a business by its revenue and ignoring its costs.',
        ],
      },
      {
        kind: 'misconceptions',
        title: 'Common misconceptions',
        bullets: [
          'The ex-date is not the payment date, and usually comes before the record date.',
          'A dividend is not free money: the share price usually adjusts by roughly the dividend on the ex-date.',
          'A high yield is not a guarantee, and is frequently a forecast of a cut.',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'Learn the five dates and the confusion disappears',
          'Yield is income divided by price, and price moves',
          'Payout ratio and free cash flow test sustainability',
          'Total return combines income and capital',
        ],
      },
    ],
    quiz: [
      {
        id: 'q13-1',
        type: 'multiple-choice',
        prompt: 'You buy shares on the ex-dividend date. Who receives the declared dividend?',
        options: ['You, because you now own the shares', 'The seller, because entitlement was determined before the ex-date', 'The company keeps it', 'It is split between buyer and seller'],
        correctIndex: 1,
        whyCorrect: 'On and after the ex-dividend date, a buyer is not entitled. Entitlement rests with the holder before the ex-date, who is on the register at the record date.',
        whyOthersWrong: [
          'Ownership after the ex-date does not carry the dividend.',
          'A declared dividend is not retained by the company.',
          'Dividends are not split on the basis of the ex-date.',
        ],
        lessonLink: 'courses',
      },
    ],
    governance: g(),
    worksheet: {
      title: 'Worksheet: dividend safety check',
      items: [
        'Dividend per share and yield',
        'Earnings per share and payout ratio',
        'Free cash flow and whether it covers the dividend',
        'Borrowings and trend over three years',
        'Ex-date and record date',
        'One reason the dividend could be cut',
      ],
    },
    furtherLearning: ['Dividend calculator', 'Financial statements', 'Long-term and portfolio wing'],
  },

  /* ---------------------------------------------------------------- */
  /* PORTFOLIO                                                        */
  /* ---------------------------------------------------------------- */
  {
    id: 'L14-portfolio',
    slug: 'allocation-correlation-and-fee-drag',
    schoolId: 'portfolio',
    level: 4,
    title: 'Portfolio construction: allocation, correlation and fee drag',
    minutes: 28,
    summary:
      'A portfolio is a set of decisions about objectives, horizon and exposure, not a list of things you like. We cover risk tolerance versus risk capacity, correlation, rebalancing and the arithmetic of fee drag over decades.',
    objectives: [
      'Distinguish risk tolerance from risk capacity',
      'Explain correlation and why it drives diversification',
      'Describe rebalancing and its trade-offs',
      'Quantify fee drag over a long horizon',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'Most of the variation in a portfolio outcome comes from allocation rather than from selecting individual securities. Getting the allocation and the costs right matters more than finding one brilliant share.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'If you carry one umbrella, one broken handle ruins your day. If you carry three different umbrellas, you are less dependent on any single one. That is diversification.',
          'But if all three umbrellas are made by the same factory, they may all break at once. Correlation is the question of whether your investments fail together.',
        ],
      },
      {
        kind: 'formal',
        title: 'Core concepts',
        bullets: [
          'Risk tolerance is your willingness to accept volatility. Risk capacity is your financial ability to absorb a loss.',
          'Correlation measures how two investments move relative to each other, from minus one to plus one.',
          'Volatility measures dispersion of returns. Drawdown measures the fall from a peak.',
          'Permanent loss is capital that never comes back, which is different from a temporary decline.',
          'Rebalancing returns the portfolio to its target allocation, forcing you to sell what has risen and buy what has fallen.',
        ],
        formula: 'Portfolio return = Weighted average of asset returns - costs',
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: what a 1.8% fee costs over 30 years',
        formula: 'Net return = Gross return - total costs',
        steps: [
          'R500 000 invested for 30 years at an assumed 9% gross return.',
          'Before fees: R500 000 x 1.09^30 = about R6.63m.',
          'With a 1.8% total cost, net return is 7.2%.',
          'After fees: R500 000 x 1.072^30 = about R4.03m.',
          'The fee cost is roughly R2.6m of the final value, more than five times the original capital.',
        ],
        body: [
          'This illustrates why cost is one of the only variables you control with certainty. Assumed returns are illustrations, not forecasts.',
        ],
      },
      {
        kind: 'risks',
        title: 'Concentration risks people miss',
        bullets: [
          'Single company risk, including your employer share scheme',
          'Sector risk, where five holdings all depend on one theme',
          'Currency risk when offshore exposure is unhedged',
          'Home-country risk when almost everything is in one economy',
          'Property concentration when your home and your portfolio are correlated',
          'Liquidity concentration in assets you cannot sell quickly',
        ],
      },
      {
        kind: 'detail',
        title: 'Rebalancing is a discipline, not an optimisation',
        body: [
          'Rebalancing on a schedule or a band removes the decision from the moment when emotion is highest. It is not a guarantee of better returns. It is a way to maintain the risk level you chose when you were thinking clearly.',
          'Rebalancing also has costs and possible tax consequences, so the frequency should be sensible rather than constant.',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'Allocation and cost dominate outcomes',
          'Risk tolerance and risk capacity are different',
          'Diversification works through low correlation, not just count',
          'Rebalancing maintains your chosen risk, it does not predict returns',
        ],
      },
    ],
    quiz: [
      {
        id: 'q14-1',
        type: 'multiple-choice',
        prompt: 'Which is the best description of risk capacity?',
        options: [
          'How comfortable you feel when prices fall',
          'Your financial ability to absorb a loss without damaging your plans',
          'The maximum drawdown of an index',
          'The fee level of a fund',
        ],
        correctIndex: 1,
        whyCorrect: 'Risk capacity is about your financial position and obligations. Risk tolerance is about your willingness to experience volatility.',
        whyOthersWrong: [
          'That describes risk tolerance, an attitude.',
          'That is a market statistic, not your capacity.',
          'Fees are a cost, not a measure of capacity.',
        ],
        lessonLink: 'courses',
      },
    ],
    governance: g(),
    worksheet: {
      title: 'Worksheet: portfolio review',
      items: [
        'Objective and time horizon',
        'Risk tolerance versus risk capacity',
        'Current allocation by asset class',
        'Largest single holding and its percentage',
        'Total investment cost',
        'One concentration I did not notice before',
      ],
    },
    furtherLearning: ['Portfolio lab', 'Fee impact calculator', 'ETFs and index investing'],
  },

  /* ---------------------------------------------------------------- */
  /* PSYCHOLOGY                                                       */
  /* ---------------------------------------------------------------- */
  {
    id: 'L15-psychology',
    slug: 'fomo-anchoring-and-loss-aversion',
    schoolId: 'psychology',
    level: 3,
    title: 'FOMO, anchoring and loss aversion',
    minutes: 24,
    summary:
      'The most expensive mistakes in investing are usually made by intelligent people in a hurry. We examine fear, greed, herd behaviour, anchoring, loss aversion, recency bias and the disposition effect, then build decision rules that survive contact with a real market.',
    objectives: [
      'Name the biases that most affect ordinary investors',
      'Explain why losses feel larger than equivalents gains',
      'Design a decision rule that removes impulse',
      'Keep an investment journal that improves judgement',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'You can understand every ratio on this site and still lose money by selling at the bottom and buying at the top. Behaviour is not a soft subject. It is the part of the process that decides whether your analysis ever gets used.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'Imagine everyone in the playground says a certain card is going to be valuable. You buy it because they are excited. When the excitement stops, nobody wants your card.',
          'Other times you do not want to sell a toy you paid a lot for, even though you no longer play with it, because selling it would mean admitting you paid too much. That is anchoring.',
        ],
      },
      {
        kind: 'formal',
        title: 'The biases that matter most',
        bullets: [
          'FOMO: buying because others appear to be profiting, without research.',
          'Herd behaviour: treating a crowd as evidence.',
          'Anchoring: treating your purchase price as the true value.',
          'Loss aversion: losses hurt roughly twice as much as equivalent gains feel good.',
          'Recency bias: overweighting the last twelve months.',
          'Survivorship bias: studying only the winners.',
          'Disposition effect: selling winners while holding losers, to avoid the feeling of loss.',
          'Overconfidence: underestimating uncertainty after a few good outcomes.',
        ],
      },
      {
        kind: 'scenario',
        title: 'Scenario: the tip at work',
        body: [
          'Everyone says a certain company will triple next month. The share already rose 60% this quarter.',
          'Option A: buy immediately. Option B: research it first. Option C: ignore it.',
          'The disciplined answer is research, and not as a formality. Read the most recent results, check whether operating cash flow supports the profit, look at debt, and ask what the price already assumes.',
          'A tip is a starting point for research. It is never a reason to transact.',
        ],
      },
      {
        kind: 'exercise',
        title: 'Practical exercise',
        body: [
          'Write three decision rules on one page, before you need them. For example: I will not buy any investment I cannot explain in two sentences. I will not act on a tip on the same day I receive it. I will re-read the original thesis before selling.',
          'Then commit to recording, for every trade, the reason, the size and the conditions that would prove you wrong.',
        ],
      },
      {
        kind: 'detail',
        title: 'The investment journal',
        body: [
          'Record the date, the instrument, the size, the price and, most importantly, what you expect to happen and why. Later, compare the expectation with the outcome. This is the only reliable way to separate luck from skill in your own results.',
          'Review quarterly, not daily. Daily review reinforces recency bias and turns noise into a narrative.',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'Your behaviour decides whether your analysis is ever used',
          'Loss aversion makes people hold losing positions too long',
          'Decision rules made in calm conditions protect you in volatile ones',
          'A journal separates luck from skill',
        ],
      },
    ],
    quiz: [
      {
        id: 'q15-1',
        type: 'multiple-choice',
        prompt: 'You refuse to sell a share at R6 because you paid R12. Which bias is most clearly at work?',
        options: ['Herding', 'Anchoring', 'Survivorship bias', 'Home-country bias'],
        correctIndex: 1,
        whyCorrect: 'You are anchoring to your purchase price rather than assessing the business and the price today.',
        whyOthersWrong: [
          'Herding relates to following a crowd, not to your own purchase price.',
          'Survivorship bias relates to studying only the survivors.',
          'Home-country bias relates to geographic concentration.',
        ],
        lessonLink: 'courses',
      },
    ],
    governance: g(),
    worksheet: {
      title: 'Worksheet: my decision rules',
      items: [
        'One rule about buying',
        'One rule about selling',
        'One rule about tips and social media',
        'The size I am allowed to risk on a single idea',
        'How often I will review, and what I will read',
        'One bias I know I am prone to',
      ],
    },
    furtherLearning: ['Scams and investor protection', 'Paper trading', 'Shareholder rights and AGMs'],
  },

  /* ---------------------------------------------------------------- */
  /* SCAMS                                                            */
  /* ---------------------------------------------------------------- */
  {
    id: 'L16-scams',
    slug: 'how-ponzi-schemes-actually-work',
    schoolId: 'scams',
    level: 1,
    title: 'How Ponzi schemes actually work',
    minutes: 20,
    summary:
      'Every Ponzi scheme pays early participants with money from later participants, which is why it feels real for months. We examine the arithmetic, the emotional manipulation, the verification steps and what to do when someone guarantees a return.',
    objectives: [
      'Explain the mechanism of a Ponzi scheme',
      'Test an implausible return with simple arithmetic',
      'Verify a provider independently',
      'State what evidence to keep and how to report',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'Investment fraud is one of the few financial risks that is entirely avoidable if you know the pattern. The pattern does not change. Only the branding does.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'Three friends each give you R10 and you promise to give them back R20 next week. You pay the first friend with the second friend money. The first friend tells everyone how well it worked, so more friends join.',
          'For a while, everyone is happy. Then the new money slows down, and there is nothing left to pay with. Nobody actually earned anything. You just moved money backwards through the queue.',
        ],
      },
      {
        kind: 'formal',
        title: 'Warning signs of investment fraud',
        bullets: [
          'A guaranteed return, of any size',
          'Returns that are unusually high and suspiciously steady',
          'A deadline or pressure to act today',
          'Deposits into a personal bank account, crypto wallet or a newly opened account',
          'No independent audit, or an auditor you cannot verify',
          'No licence, or a licence you cannot verify with the regulator directly',
          'Requests for your broker password or a one-time code',
          'Being told to keep the opportunity secret',
          'Testimonials from people who joined weeks ago',
        ],
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: test the arithmetic',
        formula: 'Future value = Amount x (1 + monthly rate)^months',
        steps: [
          'A promoter offers 30% per month, guaranteed.',
          'R10 000 after 3 months: 10 000 x 1.30^3 = R21 970.',
          'After 12 months: 10 000 x 1.30^12 = R232 980.',
          'After 24 months: about R5.4 million.',
          'Ask what lawful business reliably generates 30% every month, and why it needs your R10 000.',
        ],
        body: [
          'The arithmetic is the fastest test available. It requires no regulatory knowledge and no trust in the promoter. Implausible compounding is implausible however confident the presentation.',
        ],
      },
      {
        kind: 'detail',
        title: 'Verify independently, then verify again',
        body: [
          'Do not use contact details supplied by the person offering the investment. Find the regulator yourself and search for the provider. Ask for the licence category, the audit report and the identity of the custodian holding client money.',
          'If money is not held by a regulated third-party custodian in the investor name, ask why. Legitimate managers can answer that question in one sentence.',
        ],
      },
      {
        kind: 'warnings',
        title: 'If you have already paid',
        body: [
          'Contact your bank immediately. Do not send more money to "unlock" a withdrawal; that is a second stage of the same fraud. Keep every message, receipt, bank record and screenshot. Report to the relevant South African authorities and your bank fraud desk. Speak to someone you trust, and do not carry shame about it; these operations are designed to defeat careful people.',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'A guaranteed return is a question, not an opportunity',
          'Ponzi schemes need new money to survive',
          'Test returns with simple arithmetic before doing anything else',
          'Verify the provider using details you found yourself',
          'Never share passwords or one-time codes',
        ],
      },
    ],
    quiz: [
      {
        id: 'q16-1',
        type: 'scam-detection',
        prompt: 'A provider promises 25% per month, guaranteed, and asks you to deposit into a personal bank account. What should you do?',
        options: ['Deposit a small amount to test it', 'Do not deposit anything, and verify the provider independently', 'Ask a friend to deposit first', 'Deposit quickly before the offer closes'],
        correctIndex: 1,
        whyCorrect: 'A guaranteed 25% monthly return and a personal bank account are both fraud indicators. Do not send money. Verify the licence and custodian arrangement yourself.',
        whyOthersWrong: [
          'Testing with a small amount still funds the scheme and produces early payouts that build false confidence.',
          'Involving a friend spreads the harm and does not verify anything.',
          'Urgency is a manipulation tactic, not a reason to hurry.',
        ],
        lessonLink: 'courses',
      },
    ],
    governance: g(),
    worksheet: {
      title: 'Worksheet: provider verification',
      items: [
        'Provider name and licence number',
        'Where I found the verification details, independent of the provider',
        'Who holds client money, and in whose name',
        'The claimed return, and what the arithmetic implies',
        'Every document I have saved as evidence',
        'The person I will tell before I send any money',
      ],
    },
    furtherLearning: ['Investor psychology', 'Behaviour and protection wing', 'Case studies'],
  },

  /* ---------------------------------------------------------------- */
  /* TECHNICAL ANALYSIS                                               */
  /* ---------------------------------------------------------------- */
  {
    id: 'L17-charts',
    slug: 'reading-a-price-chart-honestly',
    schoolId: 'technical-analysis',
    level: 3,
    title: 'Reading a price chart honestly',
    minutes: 26,
    summary:
      'A chart records what buyers and sellers agreed, and nothing more. We read bars, trend, support and resistance and volume, then spend equal time on the limitations that most chart material omits.',
    objectives: [
      'Read the four numbers in a price bar',
      'Define an uptrend and a range without ambiguity',
      'Explain why support and resistance are zones',
      'State at least four limitations of chart analysis',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'Chart literacy is genuinely useful. It lets you see what happened, where liquidity has been, and how volatile a series actually is. The danger is not charts. The danger is being told that a pattern predicts what happens next.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'A price chart is a record of what people paid, like a scorebook. A scorebook tells you the score so far. It does not tell you the final score.',
          'You can notice that a team usually plays better in the second half, but that is a pattern, not a promise. Markets are the same, and harder, because everyone can see the pattern too.',
        ],
      },
      {
        kind: 'detail',
        title: 'The four numbers in a bar',
        bullets: [
          'Open: the first traded price in the period',
          'High: the highest traded price in the period',
          'Low: the lowest traded price in the period',
          'Close: the last traded price in the period',
          'The body shows open to close. The wick shows the extremes reached.',
          'Volume shows how many units changed hands, which tells you how much agreement there was.',
        ],
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: define a trend without ambiguity',
        steps: [
          'Choose a timeframe and write it down. A daily chart and a weekly chart can disagree honestly.',
          'An uptrend is a sequence of higher swing highs and higher swing lows.',
          'A downtrend is lower highs and lower lows.',
          'A range has neither, with highs and lows roughly contained.',
          'If you cannot label the last three swings, you do not have a trend definition, you have an impression.',
        ],
      },
      {
        kind: 'risks',
        title: 'Limitations of chart analysis',
        bullets: [
          'Pattern identification is subjective and hindsight makes it worse',
          'Published examples are selected after the outcome, which is survivorship bias',
          'Parameter choices for moving averages change the conclusion',
          'Most patterns have modest base rates, not high probabilities',
          'Charts do not incorporate debt, margins or management quality',
          'Thinly traded instruments produce patterns that cannot be executed at scale',
          'Fees and spreads can exceed any edge a short-term pattern offers',
        ],
        caution: 'No pattern on this site is presented as a signal to buy or sell.',
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'A chart is a record, not a forecast',
          'State your timeframe before interpreting anything',
          'Trend and levels are descriptions with definitions',
          'Ask for base rates, not screenshots',
          'Execution costs and liquidity can destroy a small edge',
        ],
      },
    ],
    quiz: [
      {
        id: 'q17-1',
        type: 'multiple-choice',
        prompt: 'Which statement about support and resistance is most defensible?',
        options: [
          'They are precise lines that price always respects',
          'They are zones where trading previously concentrated, and can fail',
          'They guarantee a reversal when touched',
          'They remove the need to check volume or liquidity',
        ],
        correctIndex: 1,
        whyCorrect: 'Levels describe areas where trading previously occurred. They are zones, and they frequently break.',
        whyOthersWrong: [
          'Precise lines imply certainty that does not exist.',
          'A level being touched guarantees nothing at all.',
          'Liquidity and volume are central to whether a level is meaningful.',
        ],
        lessonLink: 'courses',
      },
    ],
    governance: g(),
    worksheet: {
      title: 'Worksheet: describe, then question',
      items: [
        'Instrument, timeframe and data source',
        'The last three swing highs and lows',
        'The trend label and the reason for it',
        'Two nearby levels as zones, with a width',
        'What would invalidate my description',
        'One thing this chart cannot tell me',
      ],
    },
    furtherLearning: ['Trading frameworks', 'Investor psychology', 'Market terminal'],
  },

  /* ---------------------------------------------------------------- */
  /* TRADING FRAMEWORKS                                               */
  /* ---------------------------------------------------------------- */
  {
    id: 'L18-sizing',
    slug: 'position-sizing-and-loss-recovery',
    schoolId: 'trading-frameworks',
    level: 4,
    title: 'Position sizing and the arithmetic of recovery',
    minutes: 24,
    summary:
      'Before deciding what to buy, decide how much can be lost. We calculate position size from stop distance, show why 50% down needs 100% up, and demonstrate how transaction costs turn frequent trading into a structural disadvantage.',
    objectives: [
      'Calculate position size from risk per trade',
      'Explain why recovery percentages rise faster than losses',
      'Quantify the effect of trading costs',
      'State the limits of position sizing',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'A good idea executed too large can end your participation. Position sizing is the part of trading that can be calculated in advance, unlike the outcome, which cannot.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'If you have 10 sweets, do not bet 9 of them on one guess. Bet 1, so you can be wrong nine times and still play.',
          'And if you lose half your sweets, you need to double what is left to get back to where you started. That is much harder than losing half.',
        ],
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: size from the stop, not the conviction',
        formula: 'Position size = (Capital x Risk per trade) / Stop distance',
        steps: [
          'Capital: R100 000. Risk per trade: 1% = R1 000.',
          'Entry price: R50. Stop level: R46. Stop distance: R4 per share.',
          'Position size = R1 000 / R4 = 250 shares.',
          'Position value = 250 x R50 = R12 500, or 12.5% of capital.',
          'If the stop is hit, the loss is approximately R1 000 plus costs, not the full R12 500.',
          'If the stop is gapped through, the loss can be larger. A stop is an instruction, not a guarantee.',
        ],
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: the recovery table',
        formula: 'Required gain = (100 / (100 - loss)) - 1',
        steps: [
          'Down 10%: requires about 11.11% to recover.',
          'Down 20%: requires 25%.',
          'Down 30%: requires about 42.86%.',
          'Down 50%: requires 100%.',
          'Down 75%: requires 300%.',
          'Down 90%: requires 900%.',
        ],
        body: [
          'This is why avoiding large losses matters more than chasing large gains. The arithmetic of recovery is unforgiving, and it operates on your actual capital, not on your confidence.',
        ],
      },
      {
        kind: 'risks',
        title: 'What position sizing cannot do',
        bullets: [
          'It cannot turn a negative-expectancy strategy into a positive one',
          'It cannot remove gap risk or market-wide moves',
          'It cannot protect against fraud or counterparty failure',
          'It cannot compensate for costs that exceed the edge',
          'It cannot stop you from overriding your own rules',
        ],
        caution: 'Trading can lose money faster than investing, and leverage can lose more than you deposited.',
      },
      {
        kind: 'detail',
        title: 'Costs are a certainty, the edge is not',
        body: [
          'A R50 fee per trade does not sound important until you make 100 trades a year. That is R5 000, or 5% of a R100 000 account, before spreads and before being right or wrong. Frequent trading converts a small uncertain edge into a large certain cost.',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'Decide the risk before the entry',
          'Size from the stop distance, not from how strongly you feel',
          'Recovery percentages rise faster than losses',
          'Costs are certain; edges are not',
          'Position sizing manages survival, not profitability',
        ],
      },
    ],
    quiz: [
      {
        id: 'q18-1',
        type: 'calculation',
        prompt: 'Capital R200 000, risk 1% per trade, entry R40, stop R36. What is the position size?',
        options: ['50 shares', '500 shares', '5 000 shares', '200 shares'],
        correctIndex: 1,
        whyCorrect: 'Risk is R2 000. Stop distance is R4. Position size = 2 000 / 4 = 500 shares.',
        whyOthersWrong: [
          'That would risk only R200.',
          'That would risk R20 000, ten times the intended amount.',
          'That ignores the stop distance entirely.',
        ],
        lessonLink: 'courses',
      },
    ],
    governance: g(),
    worksheet: {
      title: 'Worksheet: my risk policy',
      items: [
        'Capital allocated to trading',
        'Maximum risk per trade as a percentage',
        'Maximum total open risk',
        'Entry and stop rules written down',
        'My cost per trade and my expected trades per year',
        'The condition under which I stop for the month',
      ],
    },
    furtherLearning: ['Reading a price chart honestly', 'Paper trading', 'Loss recovery calculator'],
  },

  /* ---------------------------------------------------------------- */
  /* RETIREMENT                                                       */
  /* ---------------------------------------------------------------- */
  {
    id: 'L19-retirement',
    slug: 'retirement-funds-preservation-and-drawdown',
    schoolId: 'retirement',
    level: 4,
    title: 'Retirement: funds, preservation and drawdown',
    minutes: 30,
    summary:
      'Retirement is the longest financial goal most people will ever have. We explain fund types, contribution mechanics, what happens when you change jobs, and why the order of returns matters when you begin withdrawing.',
    objectives: [
      'Distinguish pension, provident, retirement annuity and preservation funds',
      'Explain the consequences of withdrawing on a job change',
      'Describe longevity, inflation and sequence-of-returns risk',
      'Compare living and life annuities',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'Retirement is where time, inflation and longevity risk meet. A decision made at thirty about preservation, or at sixty about drawdown, can change the last two decades of your life more than any share you buy.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'Retirement money is money you will need when you stop working. If you take it out early, you do not just lose the money, you lose all the years it would have grown.',
          'When you retire, you have to decide how to take an income. Take too much each year and the money can run out while you are still alive. That is the risk nobody wants to think about, which is why it is worth understanding early.',
        ],
      },
      {
        kind: 'formal',
        title: 'The main fund types',
        bullets: [
          'Pension fund: an employer-linked fund, subject to rules on contributions and withdrawals.',
          'Provident fund: similar, with historical differences in how the full benefit could be taken at retirement.',
          'Retirement annuity: a personal retirement vehicle, with tax treatment on contributions and withdrawals.',
          'Preservation fund: designed to receive retirement savings when you change jobs, rather than cashing out.',
          'Living annuity: you remain invested and draw a chosen income within regulatory limits, bearing investment and longevity risk.',
          'Life annuity: an insurer pays a guaranteed income for life, removing longevity risk in exchange for flexibility and capital.',
        ],
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: why starting early dominates',
        formula: 'FV = P(1+r)^n + PMT x [((1+r)^n - 1) / r]',
        steps: [
          'Person A contributes R2 500 a month from age 25 to 60, at an assumed 9% annual return.',
          'Person B contributes R5 000 a month from age 40 to 60, at the same assumed return.',
          'A contributes for 420 months. B contributes for 240 months.',
          'A contributes R12 000 more in total, but has 180 additional compounding months.',
          'Under these assumptions A ends with substantially more, despite contributing less than half as much per month.',
          'Change the return assumption and the gap changes. The direction does not.',
        ],
      },
      {
        kind: 'risks',
        title: 'The risks in retirement',
        bullets: [
          'Longevity risk: outliving your money',
          'Inflation risk: a fixed income losing purchasing power',
          'Sequence-of-returns risk: poor returns early in drawdown are far more damaging than the same returns later',
          'Withdrawal risk: drawing too much in the early years',
          'Healthcare cost risk, which rises with age',
          'Fees, which continue throughout drawdown',
          'Behavioural risk: changing strategy after a bad year',
        ],
      },
      {
        kind: 'detail',
        title: 'Preservation, and the cost of cashing out',
        body: [
          'On changing jobs you may be offered the option to take a retirement fund benefit in cash. That decision reduces the capital that would have compounded, may carry tax consequences, and cannot be undone. The alternative, preserving the benefit in an approved fund, keeps the compounding intact.',
          'This is a decision to make with the fund rules and current tax guidance in front of you, ideally with a qualified professional.',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'Time in the market matters more than the monthly amount',
          'Preserve benefits when changing jobs',
          'Sequence of returns matters as soon as you start withdrawing',
          'Living and life annuities transfer risk in different directions',
          'Review the plan periodically, not daily',
        ],
      },
    ],
    quiz: [
      {
        id: 'q19-1',
        type: 'multiple-choice',
        prompt: 'Which risk describes poor investment returns arriving early in retirement drawdown?',
        options: ['Longevity risk', 'Sequence-of-returns risk', 'Inflation risk', 'Liquidity risk'],
        correctIndex: 1,
        whyCorrect: 'Sequence-of-returns risk is the specific danger of weak returns early in the withdrawal period, when capital is being depleted.',
        whyOthersWrong: [
          'Longevity risk is outliving your capital.',
          'Inflation risk is the erosion of purchasing power.',
          'Liquidity risk is about access to cash, not the order of returns.',
        ],
        lessonLink: 'courses',
      },
    ],
    governance: g(),
    worksheet: {
      title: 'Worksheet: retirement snapshot',
      items: [
        'Current retirement savings and fund type',
        'Monthly contribution including employer portion',
        'Years to retirement',
        'One benefit I have not preserved',
        'My assumed inflation and return, stated as assumptions',
        'The next review date',
      ],
    },
    furtherLearning: ['Bonds and fixed income', 'Portfolio construction', 'Retirement projection calculator'],
  },

  /* ---------------------------------------------------------------- */
  /* PLAN                                                             */
  /* ---------------------------------------------------------------- */
  {
    id: 'L20-plan',
    slug: 'budget-emergency-fund-and-order-of-operations',
    schoolId: 'financial-planning',
    level: 1,
    title: 'Budget, emergency fund and the order of operations',
    minutes: 22,
    summary:
      'Investing is one chapter of a financial plan, not the whole book. We set out the order that most people should follow: know your position, cover essentials, clear expensive debt, build a buffer, then invest money you do not need soon.',
    objectives: [
      'Calculate a monthly surplus or deficit',
      'Explain the purpose of an emergency fund',
      'Rank debt by cost, not by size',
      'State the order of operations before investing',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'Most investment disasters are cash-flow problems wearing an investment costume. If you have no buffer and a high-interest account, investing is not the next step. It is a way to convert a temporary setback into a permanent loss.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'Before you buy seeds to grow vegetables, make sure you have food for this week. An emergency fund is food for this week. Investing is seeds.',
          'If you plant all your food, you may starve before the harvest. If you keep some food, you can plant without fear.',
        ],
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: the safe surplus',
        formula: 'Surplus = Net income - All expenses',
        steps: [
          'Net monthly income: R18 000.',
          'Rent, transport, food, utilities, insurance and minimum debt payments: R14 500.',
          'Surplus: R3 500.',
          'Emergency fund target: three months of essential expenses, so R43 500.',
          'If savings are R15 000, the remaining gap is R28 500.',
          'At R3 500 a month, the gap closes in about eight months, before any investing begins.',
        ],
      },
      {
        kind: 'detail',
        title: 'The order of operations',
        body: [
          'One: cover essential living costs within your income. Two: take any employer retirement contribution, because it is free money. Three: clear high-interest consumer debt, where the guaranteed interest saved exceeds most expected investment returns. Four: build an accessible buffer. Five: invest money you will not need for several years. Six: add to long-term goals and review annually.',
          'This is general sequencing, not a personal plan. Your circumstances may justify a different order, particularly where an employer match is conditional on contributions.',
        ],
      },
      {
        kind: 'risks',
        title: 'Financial planning traps',
        bullets: [
          'Investing before holding an accessible buffer',
          'Borrowing to invest while carrying high-interest debt',
          'Ignoring insurance until after an insurable event',
          'No will, or beneficiary nominations that were never updated',
          'Treating a bonus as a permanent raise',
          'Confusing the education, guidance and regulated advice boundaries',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'The surplus is the only money available to invest',
          'A buffer converts emergencies into inconveniences',
          'Debt cost is a guaranteed return when repaid',
          'Investing comes after essentials, buffer and expensive debt',
        ],
      },
    ],
    quiz: [
      {
        id: 'q20-1',
        type: 'scenario',
        prompt: 'You have R5 000 to deploy, a credit card at 22% and no emergency fund. What is the most defensible order?',
        options: [
          'Invest the full R5 000 in an ETF',
          'Use part to start an emergency fund and part to reduce the card balance',
          'Borrow more to invest a larger amount',
          'Buy a single share with high growth potential',
        ],
        correctIndex: 1,
        whyCorrect: 'Without a buffer, an emergency becomes new debt. Repaying 22% debt is a guaranteed saving close to a 22% return. A split addresses both.',
        whyOthersWrong: [
          'Investing with no buffer risks forced selling at the worst moment.',
          'Borrowing to invest adds leverage to an already fragile position.',
          'Concentration adds risk without addressing the debt or the buffer.',
        ],
        lessonLink: 'courses',
      },
    ],
    governance: g(),
    worksheet: {
      title: 'Worksheet: the order of operations',
      items: [
        'Net monthly income and total expenses',
        'Monthly surplus or deficit',
        'Essential expenses times three',
        'Current accessible savings',
        'Highest-cost debt and its interest rate',
        'The date I will revisit this plan',
      ],
    },
    furtherLearning: ['Money fundamentals', 'Budget calculator', 'Emergency fund calculator'],
  },

  /* ---------------------------------------------------------------- */
  /* ALTERNATIVES                                                     */
  /* ---------------------------------------------------------------- */
  {
    id: 'L21-alternatives',
    slug: 'leverage-derivatives-and-margin-calls',
    schoolId: 'alternatives',
    level: 5,
    title: 'Leverage, derivatives and margin calls',
    minutes: 28,
    summary:
      'A plain-English introduction to instruments whose value is derived from something else. We explain leverage, margin, options, futures and contracts for difference, then the specific way each one can lose more than the money you put in.',
    objectives: [
      'Explain what a derivative derives its value from',
      'Distinguish an option from a future',
      'Explain a margin call and how positions are closed',
      'State why leverage changes the loss profile',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'Derivatives are not inherently reckless. They are used by businesses to manage real risks every day. They become dangerous when someone uses leverage without understanding the mechanics of margin, expiry and settlement.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'A derivative is a bet about something else, like the price of maize next season. A farmer uses it to protect against a bad harvest. A speculator uses it to try to profit from a price move.',
          'Leverage is when you only put down a small deposit and borrow the rest. If the price moves against you, the deposit can disappear, and the person who lent you the money asks for more immediately. That request is a margin call.',
        ],
      },
      {
        kind: 'formal',
        title: 'The instrument family',
        bullets: [
          'Option: the right, but not the obligation, to buy or sell at a set price before a set date. The premium is the cost of that right.',
          'Future: a binding agreement to trade at a set price on a set date, settled through an exchange.',
          'Contract for difference: a private contract to exchange the difference between entry and exit prices.',
          'Structured product: a packaged combination, often a note with a derivative embedded in it.',
          'Leverage: controlling a larger exposure than the capital committed.',
          'Margin: the collateral required to hold a leveraged position, and a margin call is a demand to add more.',
        ],
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: leverage in both directions',
        formula: 'Gain or loss % = (Price change / Capital committed) x 100',
        steps: [
          'You commit R10 000 of your own capital and control R100 000 of exposure with 10 times leverage.',
          'The underlying asset rises 5%. Your position gains R5 000, or 50% of your capital.',
          'The underlying asset falls 5%. Your position loses R5 000, or 50% of your capital.',
          'A 10% fall wipes out your capital completely.',
          'Beyond that point, depending on the product, you can owe money.',
        ],
        caution: 'Leveraged and derivative products can lose more than the amount you deposited. Do not use borrowed money to speculate.',
      },
      {
        kind: 'risks',
        title: 'Specific risks by product',
        bullets: [
          'Options: expiry risk, where the premium is lost in full if the condition is not met',
          'Futures: daily variation margin and forced liquidation',
          'CFDs: counterparty risk and financing costs on held positions',
          'Structured products: issuer credit risk and complex payoff formulas',
          'Digital assets: volatility, custody risk, fraud and thin regulation in places',
          'Peer-to-peer and crowdfunding: default risk, illiquidity and limited recovery',
          'Collectibles: valuation uncertainty, illiquidity and authenticity risk',
        ],
      },
      {
        kind: 'warnings',
        title: 'Before you touch a leveraged product',
        bullets: [
          'Can you state the maximum you can lose, in rands, without checking a platform?',
          'Do you know the expiry, settlement and margin terms?',
          'Are you using borrowed money, or money you need within five years?',
          'Can you explain how the payoff is calculated without using the word "probably"?',
          'If you answered no to any of these, this is not the next lesson, it is a later one.',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'A derivative derives its value from an underlying asset',
          'Options grant rights. Futures create obligations.',
          'Leverage amplifies both directions and can exceed deposited capital',
          'Margin calls force action at the worst possible moment',
          'Complexity is a cost, not a feature',
        ],
      },
    ],
    quiz: [
      {
        id: 'q21-1',
        type: 'risk-identification',
        prompt: 'With 10 times leverage, what happens if the underlying asset falls 10%?',
        options: ['Your capital falls 10%', 'Your capital is approximately wiped out', 'Your capital doubles', 'Nothing, because leverage is capped'],
        correctIndex: 1,
        whyCorrect: 'A 10% move against a 10 times leveraged position is 100% of the capital committed, before costs.',
        whyOthersWrong: [
          'Ten times leverage multiplies the percentage move by ten.',
          'Leverage does not create gains when the price falls.',
          'Leverage is not capped in the direction of losses for many products.',
        ],
        lessonLink: 'courses',
      },
    ],
    governance: g(),
    worksheet: {
      title: 'Worksheet: can I explain this product?',
      items: [
        'What the value is derived from',
        'Maximum loss in rands, stated without a platform',
        'Expiry, settlement and margin terms',
        'Counterparty, if any',
        'Total cost including financing and fees',
        'Why this is not simply a leveraged version of a share',
      ],
    },
    furtherLearning: ['Trading frameworks', 'Scams and investor protection', 'Investor psychology'],
  },

  /* ---------------------------------------------------------------- */
  /* AGM                                                              */
  /* ---------------------------------------------------------------- */
  {
    id: 'L22-agm',
    slug: 'how-to-attend-an-agm-intelligently',
    schoolId: 'shareholder-rights',
    level: 5,
    title: 'How to attend an AGM intelligently',
    minutes: 24,
    summary:
      'An annual general meeting is where ownership becomes real. Learn to read the notice, classify each resolution, prepare specific questions, use a proxy, and review the outcome afterwards.',
    objectives: [
      'Distinguish ordinary from special resolutions',
      'Explain proxy voting and beneficial ownership in practice',
      'Prepare three specific questions from the annual report',
      'Review a meeting outcome and reassess the thesis',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'Most small shareholders never attend and never vote. That is a choice, but it should be a choice rather than a default. The notice of meeting is one of the few documents that tells you what management is asking permission to do.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'The AGM is the yearly parents meeting for a company. The head teacher explains the year, and parents vote on things like who sits on the committee and whether the school can take on a new loan.',
          'You can go yourself or send someone with your instructions. That person is your proxy.',
        ],
      },
      {
        kind: 'formal',
        title: 'Ordinary versus special resolutions',
        body: [
          'An ordinary resolution requires a simple majority of votes cast. It typically covers the appointment of directors and auditors, and advisory votes on remuneration.',
          'A special resolution requires a higher threshold, typically seventy-five percent of votes cast. It covers matters such as certain share issuances, constitutional changes and specific authority for corporate actions.',
          'Read what each resolution authorises rather than only its title. A general authority to issue shares for cash is a flexibility request that also carries dilution implications.',
        ],
      },
      {
        kind: 'detail',
        title: 'The three documents to read first',
        bullets: [
          'The audited annual financial statements, starting with the cash-flow statement',
          'The notice of meeting, including every explanatory note',
          'The remuneration implementation report, comparing pay with performance',
        ],
      },
      {
        kind: 'scenario',
        title: 'Scenario: a resolution to place shares under directors control',
        body: [
          'A company seeks authority to issue up to a specified percentage of shares for cash without offering them to existing holders first.',
          'That authority provides speed and flexibility. It also allows dilution, and it may be used in circumstances that are not obvious at the time of the vote.',
          'A sensible question is not "is this good or bad" but "in what circumstances, at what price, and with what limits". Ask for the policy.',
        ],
      },
      {
        kind: 'detail',
        title: 'Beneficial ownership and voting in practice',
        body: [
          'If you hold through a broker or nominee, your name may not appear on the company register. The nominee holds the shares and you are the beneficial owner. Your entitlement to notice and to vote flows through the nominee, often using a platform voting instruction or a form provided with the notice.',
          'Check the cut-off dates. Instructions received after the deadline are not counted.',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'Read what a resolution authorises, not just its heading',
          'Ordinary and special resolutions carry different thresholds',
          'Proxies let you vote without attending',
          'After the meeting, read the voting outcome and reassess',
          'The information you gather matters even when your vote cannot change the result',
        ],
      },
    ],
    quiz: [
      {
        id: 'q22-1',
        type: 'multiple-choice',
        prompt: 'Which resolution type typically requires a higher voting threshold?',
        options: ['Ordinary resolution', 'Special resolution', 'Advisory resolution', 'Procedural resolution'],
        correctIndex: 1,
        whyCorrect: 'Special resolutions generally require a higher majority, commonly seventy-five percent of votes cast, than ordinary resolutions.',
        whyOthersWrong: [
          'Ordinary resolutions typically require a simple majority.',
          'Advisory votes are usually ordinary and non-binding.',
          'Procedural matters are not a separate legal category in this sense.',
        ],
        lessonLink: 'courses',
      },
    ],
    governance: g(),
    worksheet: {
      title: 'Worksheet: AGM preparation',
      items: [
        'Meeting date, time and cut-off for proxy instructions',
        'Each resolution and what it authorises',
        'Three specific questions with page references',
        'My voting intention for each resolution, and the reason',
        'How my holding is registered, and how I vote',
        'What I will read after the meeting',
      ],
    },
    furtherLearning: ['Shareholder rights and AGMs', 'Dividends', 'AGM simulation'],
  },

  /* ---------------------------------------------------------------- */
  /* PROPERTY AS A BEGINNER (already covered) - skip                  */
  /* ---------------------------------------------------------------- */
];
