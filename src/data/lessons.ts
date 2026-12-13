import { Lesson } from '../types';
import { EXTRA_LESSONS } from './lessonsExtra';
import { MARKET_LESSONS } from './lessonsMarket';
import { GOVERNANCE_TEMPLATE } from './curriculum';

const gov = (version: string, lastReviewed: string, sources: string[]) => ({
  ...GOVERNANCE_TEMPLATE,
  version,
  lastReviewed,
  nextReview: '2027-04-04',
  sources,
});

export const START_HERE_COURSE = {
  id: 'start-here',
  title: 'Start Here: I Know Nothing About Shares',
  strapline: 'Our most important course. It assumes you know absolutely zero.',
  level: 1,
  minutes: 96,
  free: true,
  outcomes: [
    'Explain what money does and why inflation quietly eats savings',
    'Explain what a company is and where profit comes from',
    'Explain what a share is, using one simple business',
    'Explain why a share price can halve or multiply, and why that is normal',
  ],
};

const CORE_LESSONS: Lesson[] = [
  /* ------------------------------------------------------------------ */
  /* LESSON 1 - WHAT IS MONEY                                            */
  /* ------------------------------------------------------------------ */
  {
    id: 'L1-money',
    slug: 'what-is-money',
    schoolId: 'money-fundamentals',
    level: 1,
    title: 'Lesson 1: What is money?',
    minutes: 22,
    summary:
      'Before you can understand investing you have to understand the thing you are investing. Money is not wealth. Money is a claim on real goods and services, and the amount it claims changes over time.',
    objectives: [
      'Explain what money is in one sentence',
      'Distinguish saving from investing',
      'Explain inflation and purchasing power',
      'Explain simple and compound interest',
      'Describe the trade-off between safety and growth',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'Most people are never taught what money actually is. They are taught to earn it and spend it. If you do not know what money does over time, you cannot evaluate any investment, because every investment is just a different answer to one question: what should I do with money I do not need today?',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'Money is like a ticket you can swap for stuff. One ticket equals one bread, maybe. If everybody gets lots more tickets but there is the same amount of bread, each ticket buys less bread. That is inflation.',
          'If you keep your ticket in a tin for ten years, you still have one ticket, but bread might cost three tickets now. You did nothing wrong. You just lost quietly.',
          'Investing means giving your ticket to somebody who uses it to build something, hoping they give you back more tickets later. Sometimes they do. Sometimes they cannot.',
        ],
      },
      {
        kind: 'formal',
        title: 'Formal definition',
        body: [
          'Money is a generally accepted medium of exchange, a unit of account and a store of value. Inflation is a sustained increase in the general price level, which reduces the purchasing power of each unit of money. Purchasing power is the quantity of goods and services a fixed amount of money can buy.',
        ],
      },
      {
        kind: 'detail',
        title: 'Saving versus investing',
        body: [
          'Saving means holding money in a form designed to be safe and available, such as a bank account or a money-market fund. Your main risk is that inflation reduces what that money can buy, and that the interest you earn may be taxed.',
          'Investing means exchanging money for an ownership or lending claim, such as a share, a fund or a bond, in the expectation of a return. Your main risk is that the value of that claim falls, sometimes permanently to zero.',
          'Saving protects availability. Investing pursues growth. Neither is automatically better. They solve different problems, and most people need both at the same time.',
        ],
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: what inflation actually does',
        formula: 'Future cost = Today cost x (1 + inflation rate) ^ years',
        steps: [
          'Today a basket of groceries costs R1 000.',
          'Assume inflation averages 6% per year. This is an assumption for teaching, not a forecast.',
          'Year 1: R1 000 x 1.06 = R1 060.',
          'Year 5: R1 000 x 1.06^5 = R1 338.',
          'Year 10: R1 000 x 1.06^10 = R1 791.',
          'Year 20: R1 000 x 1.06^20 = R3 207.',
        ],
        body: [
          'Read that last line again. Over twenty years at an assumed 6%, the same basket roughly triples in price. If your savings earned 3% over the same period, R1 000 grows to about R1 806. In nominal terms you gained R806. In real terms you can buy less than when you started.',
          'This is why "I do not want to risk anything" is itself a risk. It is just a quiet, invisible one.',
        ],
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: compound interest',
        formula: 'Future value = Principal x (1 + rate) ^ years',
        steps: [
          'Simple interest pays only on your original amount. R10 000 at 8% simple for 10 years earns R10 000 x 0.08 x 10 = R8 000.',
          'Compound interest pays on your original amount plus all interest already earned.',
          'Compound: R10 000 x 1.08^10 = R21 589.',
          'Total interest earned: R11 589, against R8 000 simple.',
          'The difference, R3 589, is interest earned on interest.',
        ],
        body: [
          'Compounding is not magic and it is not guaranteed. It is a mathematical description of what happens when a return is retained and then itself earns a return. If the return is negative, compounding works against you with exactly the same efficiency.',
        ],
      },
      {
        kind: 'visual',
        title: 'Visual illustration: the quiet erosion',
        body: [
          'Imagine two lines on a chart starting at R1 000. The savings line rises slowly and steadily. The price line rises faster. In the early years the gap looks unimportant. Somewhere around year eight the lines cross and never meet again. Nothing dramatic happened in any single year. That is the point.',
        ],
      },
      {
        kind: 'pros',
        title: 'Advantages of holding cash savings',
        bullets: [
          'Available when you need it, usually same day',
          'Nominal value does not fall because of market prices',
          'Simple to understand and to track',
          'Right place for an emergency fund',
        ],
      },
      {
        kind: 'cons',
        title: 'Disadvantages of holding only cash savings',
        bullets: [
          'Purchasing power can fall over long periods',
          'Interest is usually below inflation after tax',
          'No participation in business growth',
          'Creates a false sense of having "made it safe"',
        ],
      },
      {
        kind: 'risks',
        title: 'Risks',
        bullets: [
          'Inflation risk: prices rise faster than your interest',
          'Reinvestment risk: rates fall and you must accept less',
          'Opportunity cost: money not participating in growth',
          'Institution risk: above regulated deposit limits, protection may not apply',
        ],
      },
      {
        kind: 'misconceptions',
        title: 'Common misconceptions',
        bullets: [
          '"Cash is risk-free." It is close to risk-free in nominal terms and risky in real terms.',
          '"Inflation is small so it does not matter." Small percentages over long periods are enormous.',
          '"Interest and returns are the same thing." Interest is a contractual payment. A return is an outcome, and can be negative.',
        ],
      },
      {
        kind: 'mistakes',
        title: 'Common beginner mistakes',
        bullets: [
          'Investing money you will need next month',
          'Comparing an interest rate to an investment return without adjusting for risk',
          'Ignoring tax on interest when working out a real return',
          'Assuming last year inflation rate will persist',
        ],
      },
      {
        kind: 'questions',
        title: 'Questions to ask before you act',
        bullets: [
          'When will I need this money?',
          'What is the current inflation rate, and what does that mean for my real return?',
          'Am I being paid for the risk I am taking, or just for waiting?',
        ],
      },
      {
        kind: 'exercise',
        title: 'Practical exercise',
        body: [
          'Write down one regular monthly expense and its price today. Then use our Inflation and Purchasing Power calculator at 6% for 20 years. Write the future price next to it. Keep the page. This single number changes how people think about long-term saving more than any lecture.',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'Money is a claim on goods and services, and that claim shrinks with inflation',
          'Saving protects availability, investing pursues growth',
          'Compound growth works in both directions',
          'Real return is what matters, not the headline number',
        ],
      },
    ],
    quiz: [
      {
        id: 'q1-1',
        type: 'multiple-choice',
        prompt: 'You keep R5 000 in a savings account for 10 years. Inflation averages 6% a year and your interest averages 3% a year, before tax. What has most likely happened?',
        options: [
          'You have more rands and can buy more goods and services',
          'You have more rands and can buy fewer goods and services',
          'You have fewer rands and can buy fewer goods and services',
          'Nothing has changed because savings accounts cannot lose value',
        ],
        correctIndex: 1,
        whyCorrect: 'Your rands grew at 3% but prices grew at 6%. Your nominal amount increased while your purchasing power decreased.',
        whyOthersWrong: [
          'Prices rose faster than your balance, so you can buy less, not more.',
          'The nominal balance does not fall in a savings account. Its buying power falls.',
          'Savings accounts do lose value in real terms, which is exactly the quiet risk being tested here.',
        ],
        lessonLink: 'start-here',
      },
      {
        id: 'q1-2',
        type: 'true-false',
        prompt: 'Compound interest is guaranteed to make you wealthy over time.',
        options: ['True', 'False'],
        correctIndex: 1,
        whyCorrect: 'Compounding is a mathematical process, not a promise. If the rate is negative or zero, compounding reduces your wealth with the same efficiency.',
        whyOthersWrong: ['This is the single most common and most expensive beginner belief. No rate is guaranteed, and compounding applies to losses too.'],
        lessonLink: 'start-here',
      },
    ],
    governance: gov('1.4.0', '2026-10-04', [
      'South African Reserve Bank, inflation target framework (public information, concept reference)',
      'OwnWise Academy editorial standard v1.4',
    ]),
    worksheet: {
      title: 'Worksheet: your real return',
      items: [
        'My current savings balance',
        'Interest rate I am earning',
        'Current inflation rate',
        'My nominal gain this year',
        'My real gain or loss this year',
        'What I will need this money for, and when',
      ],
    },
    furtherLearning: [
      'Lesson 2: What is a company?',
      'Inflation and Purchasing Power calculator',
      'Compound Growth calculator',
    ],
  },

  /* ------------------------------------------------------------------ */
  /* LESSON 2 - WHAT IS A COMPANY                                        */
  /* ------------------------------------------------------------------ */
  {
    id: 'L2-company',
    slug: 'what-is-a-company',
    schoolId: 'money-fundamentals',
    level: 1,
    title: 'Lesson 2: What is a company?',
    minutes: 24,
    summary:
      'A company is a legal structure that can own things, owe things and be owned by people. Once you understand ownership, revenue, expenses, profit, assets, liabilities, debt and equity, shares become obvious rather than mysterious.',
    objectives: [
      'Explain who owns a company',
      'Explain why companies need money',
      'Define revenue, expenses, profit and loss',
      'Define assets, liabilities, debt and equity',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'You cannot understand a share without understanding a company, because a share is a piece of a company. Every valuation ratio, every dividend and every corporate action is downstream of these ten words: revenue, expenses, profit, loss, assets, liabilities, debt, equity, owner, control.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'A company is like a robot that a group of people built together. The robot can earn money by selling things and it can spend money buying supplies. Whatever is left over is profit.',
          'The people who built the robot are the owners. If there are four owners who each put in the same amount, each owns a quarter. A share is just your receipt showing which fraction of the robot is yours.',
          'The robot can also borrow money from the bank. That is debt. Debt has to be paid back whether or not the robot had a good year.',
        ],
      },
      {
        kind: 'formal',
        title: 'Formal definitions',
        body: [
          'Revenue is the total amount earned from selling goods or services in a period, before any costs are deducted.',
          'Expenses are the costs incurred to generate that revenue.',
          'Profit is revenue minus expenses when the result is positive. Loss is the same calculation when the result is negative.',
          'Assets are things the business controls that have economic value. Liabilities are claims against the business by others. Equity is what remains for owners after liabilities are subtracted from assets.',
        ],
      },
      {
        kind: 'example',
        title: 'Worked example: Mbuyiselo Coffee (Pty) Ltd',
        body: [
          'This is a fictional business used throughout the academy. Every number is invented for teaching.',
          'Mbuyiselo runs a coffee shop. In one year: coffee and food sales R1 200 000. That is revenue.',
          'Costs: beans and milk R420 000, staff R380 000, rent R240 000, electricity R60 000, equipment repairs R40 000. Total expenses R1 140 000.',
          'Profit: R1 200 000 minus R1 140 000 = R60 000.',
          'Now the balance sheet. Assets: coffee machines and fridges R180 000, cash in the business account R90 000, money owed by a corporate client R10 000. Total assets R280 000.',
          'Liabilities: an equipment loan of R130 000 and R30 000 owing to a supplier. Total liabilities R160 000.',
          'Equity: R280 000 minus R160 000 = R120 000.',
        ],
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: the accounting equation',
        formula: 'Assets = Liabilities + Equity',
        steps: [
          'Assets R280 000 = Liabilities R160 000 + Equity.',
          'Rearrange: Equity = Assets - Liabilities.',
          'Equity = R280 000 - R160 000 = R120 000.',
          'This equation is always true. It is the entire balance sheet in one line.',
        ],
        body: [
          'Notice something important. Mbuyiselo made a profit of R60 000 but the equity is R120 000. Profit is a flow over a period. Equity is a stock at a point in time. They are related, not identical, and confusing them is one of the most common beginner errors.',
        ],
      },
      {
        kind: 'detail',
        title: 'Why companies need money',
        body: [
          'A company needs capital for three broad reasons. To start, because equipment and stock must be bought before the first customer walks in. To grow, because a second branch needs a deposit, fittings and staff before it earns anything. To survive, because a business with a good long-term position can still run out of cash during a difficult year.',
          'There are only two ways to get that capital. Borrow it, which creates a liability and a legal obligation to repay with interest, or sell ownership, which gives up a fraction of future profits and a fraction of control.',
          'Shares exist because of that second option.',
        ],
      },
      {
        kind: 'risks',
        title: 'Risks owners carry',
        bullets: [
          'Profit is not guaranteed and losses are possible',
          'Debt must be serviced before owners receive anything',
          'Owners are paid last in an insolvency',
          'Control can be reduced if more shares are issued',
        ],
      },
      {
        kind: 'misconceptions',
        title: 'Common misconceptions',
        bullets: [
          '"Profit means the business has money." Profit is an accounting measure. Cash is a separate fact. Lesson on cash flow covers this.',
          '"A company with big revenue is a good company." Revenue with uncontrolled costs produces losses.',
          '"The founder always owns the company." Ownership depends entirely on who holds the shares.',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'Assets = Liabilities + Equity, always',
          'Profit is a period flow, equity is a point-in-time balance',
          'Companies raise capital by borrowing or by selling ownership',
          'Owners are paid after lenders',
        ],
      },
    ],
    quiz: [
      {
        id: 'q2-1',
        type: 'calculation',
        prompt: 'A company has assets of R900 000 and liabilities of R350 000. What is its equity?',
        options: ['R1 250 000', 'R550 000', 'R350 000', 'It cannot be calculated from this information'],
        correctIndex: 1,
        whyCorrect: 'Equity = Assets - Liabilities = R900 000 - R350 000 = R550 000.',
        whyOthersWrong: [
          'Adding them reverses the equation. Assets already include the claim of liabilities.',
          'That is the liability figure, not the residual for owners.',
          'Two of the three balance sheet totals are enough to find the third.',
        ],
        lessonLink: 'start-here',
      },
    ],
    governance: gov('1.4.0', '2026-10-04', [
      'OwnWise Academy editorial standard v1.4',
      'Concepts consistent with the IFRS Framework for Financial Reporting (concept reference only)',
    ]),
    worksheet: {
      title: 'Worksheet: read one real income statement line by line',
      items: [
        'Company name and reporting period',
        'Revenue',
        'Largest expense',
        'Operating profit',
        'Net profit',
        'One question I still cannot answer',
      ],
    },
    furtherLearning: ['Lesson 3: What is a share?', 'School of Financial Statements', 'Financial Statement Lab'],
  },

  /* ------------------------------------------------------------------ */
  /* LESSON 3 - WHAT IS A SHARE                                          */
  /* ------------------------------------------------------------------ */
  {
    id: 'L3-share',
    slug: 'what-is-a-share',
    schoolId: 'shares',
    level: 1,
    title: 'Lesson 3: What is a share?',
    minutes: 28,
    summary:
      'One business, worth R100 000, divided into 100 000 shares. That is R1 per share. Own 10 000 of them and you own 10%. Then we watch the price move to 50c, R1, R1.50 and R5, and you learn the lesson most people learn expensively: nothing about ownership guarantees wealth.',
    objectives: [
      'Explain what a share represents',
      'Calculate ownership percentage from shares held',
      'Explain why a share price can fall or rise dramatically',
      'Describe the difference between company performance and investor outcome',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'This is the lesson the whole academy is built around. If you only ever complete one lesson, complete this one. It takes the abstract idea of "shares" and turns it into arithmetic you can check yourself.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'A share is a slice of a cake. If the cake is cut into 100 000 equal slices and you have 10 000 slices, you have a tenth of the cake.',
          'Here is the part nobody explains. The cake can get bigger if the baker is good. It can also get smaller, or burn, or turn out to be mostly air.',
          'The price of a slice is just what the last person was willing to pay for it. Not what it is worth. What someone paid.',
        ],
      },
      {
        kind: 'formal',
        title: 'Formal definition',
        body: [
          'A share is a unit of ownership in a company, conferring a proportional claim on the company residual assets and profits and, for ordinary shares, a proportional vote in certain company decisions.',
        ],
      },
      {
        kind: 'example',
        title: 'The example: Mbuyiselo Coffee (Pty) Ltd',
        body: [
          'Still fictional. Every number invented for teaching.',
          'The business is valued at R100 000.',
          'It is divided into 100 000 shares.',
          'R100 000 divided by 100 000 shares = R1 per share.',
          'You buy 10 000 shares at R1 each, costing R10 000.',
          'Your ownership: 10 000 divided by 100 000 = 10%.',
          'You now own 10% of the profits, 10% of the dividends if any are declared, and 10% of the votes.',
        ],
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: price per share',
        formula: 'Price per share = Company value / Number of shares',
        steps: [
          'Company value: R100 000.',
          'Shares issued: 100 000.',
          'Price per share = R100 000 / 100 000 = R1.00.',
          'Check: 100 000 shares x R1.00 = R100 000. Consistent.',
        ],
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: your ownership percentage',
        formula: 'Ownership % = Shares you hold / Total shares issued x 100',
        steps: [
          'Shares held: 10 000.',
          'Total shares issued: 100 000.',
          '10 000 / 100 000 = 0.10.',
          '0.10 x 100 = 10%.',
        ],
      },
      {
        kind: 'visual',
        title: 'Now watch the same share do four different things',
        body: [
          'Same business. Same 10 000 shares. Four different prices. Nothing about your ownership changed at any point.',
        ],
      },
      {
        kind: 'scenario',
        title: 'Scenario A: the share falls to 50c',
        body: [
          'Your 10 000 shares are now worth 10 000 x R0.50 = R5 000.',
          'You invested R10 000. Your unrealised loss is R5 000, or 50%.',
          'Why might this happen? Mbuyiselo lost the lease. A competitor opened opposite. Costs rose faster than prices. Or simply, more people wanted to sell than to buy that month, and price is set by the last trade.',
          'To recover to R10 000 the share must rise from 50c to R1. That is a 100% gain from here.',
        ],
      },
      {
        kind: 'scenario',
        title: 'Scenario B: the share stays at R1 for five years',
        body: [
          'Your 10 000 shares are still worth R10 000 after five years.',
          'If the company paid no dividend, your total return over five years is zero, before inflation. After inflation you are measurably poorer.',
          'This is the scenario nobody advertises. Holding shares for a long time does not automatically make you richer. Time only helps if the underlying business becomes more valuable.',
        ],
      },
      {
        kind: 'scenario',
        title: 'Scenario C: the share rises to R1.50',
        body: [
          'Your 10 000 shares are worth 10 000 x R1.50 = R15 000.',
          'Unrealised gain R5 000, or 50%. Note this is a paper gain. It becomes cash only if you sell and someone buys at that price.',
        ],
      },
      {
        kind: 'scenario',
        title: 'Scenario D: the share rises to R5',
        body: [
          'Your 10 000 shares are worth R50 000. Unrealised gain R40 000.',
          'Understand what had to happen for this. The business is now valued at 100 000 x R5 = R500 000, five times its earlier value. Either profits grew substantially, or expectations of future profits grew, or both.',
          'Also understand what did not happen. Nobody guaranteed it, nobody owed it to you, and the same company could have gone the other way.',
        ],
      },
      {
        kind: 'detail',
        title: 'The four things that are not the same',
        body: [
          'Company performance is what the business actually does: revenue, profit, cash flow, debt.',
          'Share price is what the most recent buyer and seller agreed. It reflects performance plus expectation plus emotion.',
          'Dividend is a decision by directors to distribute some profit. Profitable companies often decline to pay.',
          'Investor return is your personal outcome, which depends on the price you paid, the price you received, any dividends, any fees and any tax.',
          'These four are related. They are not the same thing. A good company can be a bad investment if you overpaid. A weak company can produce a good outcome if you bought it cheaply and sold to someone more optimistic.',
        ],
      },
      {
        kind: 'misconceptions',
        title: 'Common misconceptions',
        bullets: [
          '"Shares always go up over time." They do not. Individual shares can fall and never recover.',
          '"If the company makes profit I will receive money." Only if directors declare a dividend.',
          '"A higher share price means a better company." Price must be read against shares in issue. See the market capitalisation lesson.',
          '"Owning 10% means I can tell them what to do." Ownership and control are related but not identical, and small shareholders are usually outvoted.',
        ],
      },
      {
        kind: 'mistakes',
        title: 'Common beginner mistakes',
        bullets: [
          'Treating a paper gain as money already earned',
          'Assuming a long holding period is itself a strategy',
          'Ignoring fees and tax when working out what you actually made',
          'Confusing a rising price with a strengthening business',
        ],
      },
      {
        kind: 'warnings',
        title: 'Warning signs',
        bullets: [
          'Anyone promising a specific return from shares',
          'Being urged to buy quickly before an "opportunity" closes',
          'Price movements you cannot connect to any company news',
        ],
      },
      {
        kind: 'questions',
        title: 'Questions to ask before buying any share',
        bullets: [
          'What does this company actually sell, and to whom?',
          'How does it make money?',
          'What is the total company worth, not just the price of one share?',
          'What could go wrong, and has the price already accounted for it?',
          'What would make me change my mind about this?',
        ],
      },
      {
        kind: 'exercise',
        title: 'Practical exercise',
        body: [
          'Take any company you know. Find its share price and its number of shares in issue. Multiply them. That is market capitalisation, and it is the subject of the next lesson. Then answer: does the price alone tell you whether this share is expensive?',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'A share is a proportional slice of ownership, profit claim and votes',
          'Price per share is company value divided by shares in issue',
          'Ownership percentage is your shares divided by total shares',
          'Price can halve, flatline for years, or multiply, and none of it is owed to you',
          'Company performance, share price, dividend and your return are four different things',
        ],
      },
    ],
    quiz: [
      {
        id: 'q3-1',
        type: 'calculation',
        prompt: 'A company is worth R100 000 and has 100 000 shares in issue. You own 10 000 shares. What percentage do you own?',
        options: ['1%', '10%', '100 000%', 'It depends on the share price'],
        correctIndex: 1,
        whyCorrect: '10 000 / 100 000 = 0.10 = 10%. Ownership depends on the share count, not on the price.',
        whyOthersWrong: [
          'That would be 1 000 shares out of 100 000.',
          'That is the total share count, not a percentage.',
          'Ownership percentage is a ratio of shares held to shares issued. Price does not feature in it.',
        ],
        lessonLink: 'start-here',
      },
      {
        id: 'q3-2',
        type: 'scenario',
        prompt: 'You buy 10 000 shares at R1. Five years later the price is still R1 and no dividend was ever paid. Inflation averaged 6% a year. What happened to you?',
        options: [
          'You made a 0% return so you are even',
          'You lost money in real terms because your purchasing power fell',
          'You gained because time always rewards shareholders',
          'You gained the inflation rate',
        ],
        correctIndex: 1,
        whyCorrect: 'Your nominal return is 0%. Because prices rose about 34% over five years, your R10 000 buys noticeably less than it did. Your real return is negative.',
        whyOthersWrong: [
          'Even nominally is not even, once inflation and any fees are counted.',
          'Time is not a strategy. Only business value growth rewards patience.',
          'Inflation reduces you, it does not pay you.',
        ],
        lessonLink: 'start-here',
      },
    ],
    governance: gov('1.4.0', '2026-10-04', [
      'OwnWise Academy editorial standard v1.4',
      'JSE Limited public investor education material (concept reference)',
    ]),
    worksheet: {
      title: 'Worksheet: your ownership arithmetic',
      items: [
        'Company value I believe applies',
        'Total shares in issue',
        'Price per share I calculated',
        'Shares I would buy',
        'My ownership percentage',
        'Price at which I would admit I was wrong',
      ],
    },
    furtherLearning: [
      'A R1 share is not automatically cheaper than a R500 share',
      'What exactly do I own? Ordinary and preference shares',
      'If I buy R1 000 of shares, what happens?',
    ],
  },

  /* ------------------------------------------------------------------ */
  /* LESSON 4 - THE BIG MYTH                                             */
  /* ------------------------------------------------------------------ */
  {
    id: 'L4-market-cap-myth',
    slug: 'r1-share-not-cheaper-than-r500-share',
    schoolId: 'shares',
    level: 1,
    title: 'A R1 share is not automatically cheaper than a R500 share',
    minutes: 26,
    summary:
      'The single most damaging beginner belief in South African investing is that a low-priced share is a bargain and a high-priced share is expensive. Price is per unit. Value is the whole business. Here is the arithmetic that permanently corrects it.',
    objectives: [
      'Define market capitalisation',
      'Calculate market capitalisation from price and shares in issue',
      'Explain why price alone says nothing about value',
      'Identify why low-priced shares carry additional risks',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'Countless South Africans have bought shares purely because the price looked small. A 20c share feels reachable. A R500 share feels expensive. Both feelings are wrong, and the arithmetic is simple enough to check in ten seconds.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'Imagine two shops selling sweets in packets. Shop A sells packets of 10 sweets for R1. Shop B sells packets of 1 000 sweets for R500.',
          'Shop A looks cheaper. But one sweet from Shop A costs 10c. One sweet from Shop B costs 50c. Now which is cheaper? It depends on the sweet, not on the price on the packet.',
          'A share price is the price on the packet. Market capitalisation is the price of the whole shop.',
        ],
      },
      {
        kind: 'formal',
        title: 'Formal definition and formula',
        formula: 'Market capitalisation = Share price x Shares in issue',
        body: [
          'Market capitalisation is the total market value of a company ordinary shares at a given moment. It is the price of one share multiplied by the total number of shares in issue.',
        ],
      },
      {
        kind: 'example',
        title: 'The comparison that fixes the misconception',
        body: [
          'Both companies below are fictional.',
          'Company A: 10 billion shares in issue, share price R1. Market capitalisation = 10 000 000 000 x R1 = R10 billion.',
          'Company B: 10 million shares in issue, share price R100. Market capitalisation = 10 000 000 x R100 = R1 billion.',
          'Company A has a share price of R1. Company B has a share price of R100.',
          'Company A is ten times larger than Company B.',
          'The R1 share is the bigger, not the cheaper, company.',
        ],
      },
      {
        kind: 'calculation',
        title: 'Step-by-step: run both numbers yourself',
        formula: 'Market cap = Price x Shares in issue',
        steps: [
          'Company A: R1 x 10 000 000 000 = R10 000 000 000 = R10bn.',
          'Company B: R100 x 10 000 000 = R1 000 000 000 = R1bn.',
          'Ratio: R10bn / R1bn = 10.',
          'Company A is 10x the size of Company B despite a price 100x smaller.',
        ],
      },
      {
        kind: 'detail',
        title: 'So what does tell you if a share is expensive?',
        body: [
          'Price compared to earnings: the P/E ratio. How many years of current profit are you paying for?',
          'Price compared to book value: are you paying more or less than the accounting net asset value?',
          'Price compared to sales, and enterprise value compared to EBITDA.',
          'Debt, because a cheap-looking company carrying heavy debt is not cheap.',
          'Growth and durability of earnings, because a fair price for a growing business is different from a fair price for a shrinking one.',
          'You will learn each of these properly in the Valuation school. The point here is only that none of them is the share price on its own.',
        ],
      },
      {
        kind: 'risks',
        title: 'Why very low-priced shares carry extra risk',
        bullets: [
          'Often smaller companies with shorter operating histories',
          'Frequently thinner trading volume, so wider spreads and harder exits',
          'A 5c move on a 20c share is a 25% swing, which attracts speculation',
          'More susceptible to pump-and-dump manipulation in low liquidity',
          'A low price can also result from a collapsed price, which is a warning rather than a bargain',
        ],
      },
      {
        kind: 'misconceptions',
        title: 'Common misconceptions',
        bullets: [
          '"It is only 20c so I cannot lose much." You can lose all of it.',
          '"It has room to double." A 20c share can go to 10c just as easily as 40c.',
          '"R500 is too expensive for me." Some companies split shares to keep prices accessible. The price tells you nothing about the business.',
        ],
      },
      {
        kind: 'questions',
        title: 'Questions to ask',
        bullets: [
          'What is the market capitalisation?',
          'How many shares are in issue?',
          'What are earnings per share, and what P/E does that imply?',
          'How much debt sits alongside this equity?',
          'Why is the price this low? Is it a split, a collapse, or simply the share count?',
        ],
      },
      {
        kind: 'exercise',
        title: 'Practical exercise',
        body: [
          'Open our Market Capitalisation calculator. Enter a price of R1 with 10 billion shares, then a price of R100 with 10 million shares. Then invert them. Write one sentence explaining to a friend why the R1 share is the larger company.',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'Market capitalisation equals price times shares in issue',
          'Price is per unit. It is not a measure of value',
          'A R1 share can be a far larger company than a R500 share',
          'Cheapness is judged against earnings, assets, cash flow, debt and growth',
          'Very low-priced shares often carry liquidity and manipulation risk',
        ],
      },
    ],
    quiz: [
      {
        id: 'q4-1',
        type: 'calculation',
        prompt: 'Company A has 10 billion shares at R1. Company B has 10 million shares at R100. Which statement is correct?',
        options: [
          'Company B is larger because its share price is 100x higher',
          'Company A is larger, with a market cap 10x that of Company B',
          'They are the same size because R1 x 10bn is the same as R100 x 10m',
          'Market capitalisation cannot be compared between companies',
        ],
        correctIndex: 1,
        whyCorrect: 'Company A market cap is R10bn (10bn x R1). Company B market cap is R1bn (10m x R100). Company A is ten times larger.',
        whyOthersWrong: [
          'Price is per share, not per company. You must multiply by shares in issue.',
          'R10bn and R1bn are different by a factor of ten.',
          'Market capitalisation is specifically designed to be compared between companies.',
        ],
        lessonLink: 'start-here',
      },
    ],
    governance: gov('1.4.0', '2026-10-04', [
      'OwnWise Academy editorial standard v1.4',
      'JSE Limited public market data methodology (concept reference)',
    ]),
    worksheet: {
      title: 'Worksheet: price is not value',
      items: [
        'Share price',
        'Shares in issue',
        'Market capitalisation I calculated',
        'Reported earnings',
        'Implied P/E',
        'Total debt',
        'One reason this share might actually be cheap, or expensive',
      ],
    },
    furtherLearning: ['Company Analysis and Valuation school', 'Market Capitalisation calculator', 'P/E calculator'],
  },

  /* ------------------------------------------------------------------ */
  /* LESSON 5 - WHAT DO I OWN                                            */
  /* ------------------------------------------------------------------ */
  {
    id: 'L5-what-do-i-own',
    slug: 'what-exactly-do-i-own',
    schoolId: 'shareholder-rights',
    level: 2,
    title: 'I own shares. What exactly do I own?',
    minutes: 30,
    summary:
      'Owning shares does not mean receiving money every year. This lesson separates ordinary from preference shares, explains voting rights and economic interest, walks through the AGM, and shows why a company can make a profit and still pay you nothing.',
    objectives: [
      'Distinguish ordinary from preference shares',
      'Explain voting rights and economic interest',
      'Describe what happens at an AGM',
      'Explain why profitable companies may pay no dividend',
    ],
    blocks: [
      {
        kind: 'why',
        title: 'Why this matters',
        body: [
          'Thousands of South Africans hold shares through employee schemes or broad-based ownership programmes without ever being told what those shares entitle them to. That gap is the reason this academy exists.',
        ],
      },
      {
        kind: 'eli10',
        title: 'Explain it like I am 10',
        body: [
          'Ordinary shares are the normal kind. You get a slice of whatever is left over and a vote on big decisions.',
          'Preference shares are more like a loan wearing a share costume. They usually get a fixed payout first, but often do not get to vote.',
          'The AGM is the yearly meeting where the owners get to ask the managers questions and vote.',
        ],
      },
      {
        kind: 'detail',
        title: 'Ordinary versus preference shares',
        bullets: [
          'Ordinary shares: usually carry votes, rank last for payouts, return is unlimited but uncertain.',
          'Preference shares: usually pay a fixed rate before ordinary holders, often carry limited or no votes, return is generally capped.',
          'Voting rights let you influence resolutions such as appointing directors.',
          'Economic interest is your share of profits and distributions. It is possible to have votes with little economic interest, or the reverse.',
        ],
      },
      {
        kind: 'detail',
        title: 'What happens at an AGM',
        bullets: [
          'The company presents audited annual results',
          'Directors and auditors are appointed',
          'Remuneration policy and implementation reports are voted on',
          'Shareholders may ask questions directly',
          'Resolutions pass by ordinary majority or, for special resolutions, a higher threshold',
          'You may attend in person or appoint a proxy to vote for you',
        ],
      },
      {
        kind: 'scenario',
        title: 'The scenario that surprises everyone',
        body: [
          'A company makes R40 million profit. You own 1%. You expect R400 000.',
          'The directors decide to retain the entire R40 million to fund a new facility. Dividend declared: nil.',
          'This is entirely normal and entirely legal. Retained profit belongs to shareholders on paper, but you cannot spend paper. Your return now depends on whether the market later values that facility as worth more than the cash spent.',
          'Alternatively the directors declare half as a dividend. Then you receive R200 000, subject to dividend withholding tax.',
          'Profit is a fact. Distribution is a decision.',
        ],
      },
      {
        kind: 'detail',
        title: 'Minority shareholders',
        body: [
          'If you own 1% and another party owns 55%, that party effectively controls board appointments and ordinary resolutions. Your protections are largely procedural: your right to information, your right to vote on specified matters, your right to ask questions, and certain protections under company law and listing rules.',
          'Being a minority shareholder is not automatically bad. It does mean your outcome depends heavily on how the majority allocates capital.',
        ],
      },
      {
        kind: 'misconceptions',
        title: 'Common misconceptions',
        bullets: [
          '"I own shares so I get paid every year." No. Only if a dividend is declared.',
          '"Owning shares means I own company assets." The company owns its assets. You own a claim on the company.',
          '"My vote does not matter so the AGM is irrelevant." The information and the questions matter even when the vote is not decisive.',
        ],
      },
      {
        kind: 'takeaways',
        title: 'Key takeaways',
        bullets: [
          'Ordinary shares carry votes and uncertain returns. Preference shares are usually fixed and often voteless.',
          'Profit and distribution are separate decisions.',
          'AGMs are where ownership becomes real.',
          'Minority holders depend on majority capital allocation.',
        ],
      },
    ],
    quiz: [
      {
        id: 'q5-1',
        type: 'scenario',
        prompt: 'A company reports a large profit but declares no dividend and retains everything. What is your position as a shareholder?',
        options: [
          'The company has broken its promise to you',
          'You receive no cash, and your return now depends on the market valuing the retained capital',
          'You are entitled to demand a payment',
          'The profit is automatically paid into your account',
        ],
        correctIndex: 1,
        whyCorrect: 'Dividends are at the discretion of directors. Retained profit stays inside the company and benefits shareholders only if the market later values it.',
        whyOthersWrong: [
          'No dividend promise exists unless a preference share specifies one.',
          'Minority shareholders generally cannot compel a distribution.',
          'Dividends require a declaration, a record date and a payment date.',
        ],
        lessonLink: 'start-here',
      },
    ],
    governance: gov('1.4.0', '2026-10-04', [
      'OwnWise Academy editorial standard v1.4',
      'Companies Act 71 of 2008 (concept reference only, not legal advice)',
    ]),
    worksheet: {
      title: 'Worksheet: decode your own holding',
      items: [
        'Company and share class I hold',
        'Number of shares',
        'Total shares in issue',
        'My percentage',
        'Whether I hold directly or through a nominee',
        'Last dividend declared per share',
        'Date of the last AGM',
      ],
    },
    furtherLearning: ['AGM School', 'Dividends and Investment Income school', 'How to attend an AGM intelligently'],
  },
];

export const LESSONS: Lesson[] = [...CORE_LESSONS, ...EXTRA_LESSONS, ...MARKET_LESSONS];

export const LESSON_BY_ID = Object.fromEntries(LESSONS.map((l) => [l.id, l]));

/** Lessons that belong to a given wing, in reading order. */
export const lessonsForSchool = (schoolId: string) =>
  LESSONS.filter((l) => l.schoolId === schoolId);

export const lessonBySlug = (slug: string) => LESSONS.find((l) => l.slug === slug);

/* ------------------------------------------------------------------ */
/* How you buy your first share - the 10 step journey                  */
/* ------------------------------------------------------------------ */
export const FIRST_SHARE_STEPS = [
  {
    step: 1,
    title: 'Understand your financial position',
    detail:
      'Before any product, know your income, expenses, debt and what you own. Use the Net Worth and Budget calculators. If you cannot state your monthly surplus, this is the step to complete first.',
    caution: 'This step has no product in it. That is deliberate.',
  },
  {
    step: 2,
    title: 'Establish an emergency fund',
    detail:
      'Most educators suggest holding enough accessible money to cover several months of essential expenses. The exact number is personal. What matters is that money you invest should not be money you might need next month.',
    caution: 'Never invest your emergency fund in pursuit of higher returns.',
  },
  {
    step: 3,
    title: 'Understand your investment objective',
    detail:
      'Write down what the money is for and when you will need it. A goal with no date cannot be planned for. Your time horizon, liquidity needs and tolerance for loss shape everything that follows.',
    caution: 'Objectives change. Revisit this yearly.',
  },
  {
    step: 4,
    title: 'Choose an investment platform or broker',
    detail:
      'We do not recommend providers. We teach you what to assess: the full fee schedule including custody and inactivity fees, the range of available investments, account types, minimums, tax documentation, user experience, and regulatory status.',
    caution: 'Verify that a provider is licensed before you send money anywhere.',
  },
  {
    step: 5,
    title: 'Fund the investment account',
    detail:
      'Understand settlement times, supported funding methods, and whether funds are held with a regulated custodian. Keep records of every deposit.',
    caution: 'Never share passwords or one-time codes with anyone, including anyone claiming to be from your broker.',
  },
  {
    step: 6,
    title: 'Research the investment',
    detail:
      'Use the Company Analysis template. What does it sell, to whom, how does it make money, what is the debt, what is the track record of cash flow, and what could disrupt it. Write down what you know and what you do not.',
    caution: 'If you cannot explain how the business earns money, you are not ready to buy it.',
  },
  {
    step: 7,
    title: 'Understand the order you are placing',
    detail:
      'A market order executes at the best available current price. A limit order executes only at your specified price or better, and may not execute at all. Understand the bid, the offer, the spread and what a large spread tells you about liquidity.',
    caution: 'In thinly traded shares a market order can fill at a surprisingly poor price.',
  },
  {
    step: 8,
    title: 'Purchase',
    detail:
      'Place the order, confirm the fill price and quantity, and record the trade date, price, fees and your reasoning at the time. This record becomes your most valuable learning tool later.',
    caution: 'Record your reasoning now, not in a year when memory has rewritten it.',
  },
  {
    step: 9,
    title: 'Monitor the business, not only the price',
    detail:
      'Price moves daily for reasons unrelated to the business. Read the results announcements, the annual report and the trading statements. Ask whether the reasons you bought still hold.',
    caution: 'Checking a price daily teaches you nothing about a company.',
  },
  {
    step: 10,
    title: 'Keep learning',
    detail:
      'Move through Levels 3, 4 and 5. Learn to read the three financial statements, understand valuation, and follow corporate actions properly.',
    caution: 'Completing a course does not make you an adviser or an analyst.',
  },
];

/* ------------------------------------------------------------------ */
/* AGM preparation                                                     */
/* ------------------------------------------------------------------ */
export const AGM_PLAYBOOK = {
  before: [
    'Read the annual results and the auditor report',
    'Read the notice of the meeting in full',
    'Review each proposed resolution and what it authorises',
    'Review major corporate actions during the year, including any share issues',
    'Prepare specific questions, written down, with the page reference you are asking about',
  ],
  during: [
    'Listen to how management describes the year versus what the numbers say',
    'Understand which resolutions are ordinary and which are special',
    'Ask specific questions rather than general complaints',
    'Vote, or confirm how your proxy was recorded',
    'Note the answers given, and who gave them',
  ],
  after: [
    'Read the post-meeting announcement and the voting outcomes',
    'Compare the answers you received with the results you read',
    'Reassess whether the reasons you hold the shares still stand',
    'Write one paragraph in your journal about what changed',
  ],
};

/* ------------------------------------------------------------------ */
/* Risk school - the loss recovery table                               */
/* ------------------------------------------------------------------ */
export const LOSS_RECOVERY_ROWS = [10, 20, 30, 50, 70, 75, 90];

export const computeRecovery = (lossPct: number) => (100 / (100 - lossPct) - 1) * 100;

/* ------------------------------------------------------------------ */
/* Financial statements lab - fictional company                        */
/* ------------------------------------------------------------------ */
export const FICTIONAL_COMPANY = {
  name: 'Zanele Logistics Ltd',
  note: 'Every figure below is fictional and invented for teaching. Zanele Logistics Ltd does not exist.',
  incomeStatement: [
    { line: 'Revenue', year1: 420, year2: 462, year3: 471 },
    { line: 'Cost of sales', year1: -294, year2: -328, year3: -353 },
    { line: 'Gross profit', year1: 126, year2: 134, year3: 118, bold: true },
    { line: 'Operating expenses', year1: -74, year2: -83, year3: -95 },
    { line: 'Operating profit', year1: 52, year2: 51, year3: 23, bold: true },
    { line: 'Finance costs', year1: -11, year2: -18, year3: -27 },
    { line: 'Profit before tax', year1: 41, year2: 33, year3: -4, bold: true },
    { line: 'Taxation', year1: -11, year2: -9, year3: 0 },
    { line: 'Net profit', year1: 30, year2: 24, year3: -4, bold: true },
  ],
  balanceSheet: [
    { line: 'Property, plant and equipment', year3: 268 },
    { line: 'Goodwill', year3: 64 },
    { line: 'Inventories', year3: 71 },
    { line: 'Receivables', year3: 118 },
    { line: 'Cash and equivalents', year3: 9 },
    { line: 'Total assets', year3: 530, bold: true },
    { line: 'Interest-bearing borrowings', year3: -284 },
    { line: 'Trade and other payables', year3: -96 },
    { line: 'Provisions', year3: -18 },
    { line: 'Total liabilities', year3: -398, bold: true },
    { line: 'Total equity', year3: 132, bold: true },
  ],
  cashFlow: [
    { line: 'Cash generated by operations', year1: 44, year2: 31, year3: 12 },
    { line: 'Tax paid', year1: -9, year2: -8, year3: -3 },
    { line: 'Capital expenditure', year1: -38, year2: -52, year3: -61 },
    { line: 'Free cash flow', year1: -3, year2: -29, year3: -52, bold: true },
    { line: 'Net borrowings raised', year1: 40, year2: 55, year3: 62 },
    { line: 'Dividends paid', year1: -12, year2: -14, year3: -6 },
  ],
  redFlags: [
    'Revenue grew but gross profit margin fell from 30% to 25%',
    'Operating expenses grew faster than revenue in every year',
    'Finance costs more than doubled while operating profit collapsed',
    'The company reported accounting profit in years 1 and 2 while free cash flow was already negative',
    'Cash on the balance sheet fell from R58m to R9m across three years',
    'Borrowings rose every year, largely to fund capital expenditure',
    'Dividends were paid in all three years, including from borrowed money',
    'A net loss was reported in year 3 while a dividend was still paid',
  ],
  questions: [
    'In which year did the company report an accounting loss?',
    'In which year did free cash flow first turn negative?',
    'Why is that gap the single most important fact in these statements?',
    'Was the year 3 dividend covered by free cash flow?',
    'What is the debt-to-equity ratio in year 3?',
    'If you owned 2% of the equity, what would you want to ask the board?',
  ],
};
