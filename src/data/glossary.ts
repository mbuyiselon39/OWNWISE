import { GlossaryEntry, CaseStudy, FaqItem } from '../types';
import { EXTRA_GLOSSARY, EXTRA_FAQS } from './glossaryExtra';
import { uniqueGlossary, uniqueFaqs } from './glossaryPrelude';

const entry = (e: Omit<GlossaryEntry, 'letter'>): GlossaryEntry => ({
  ...e,
  letter: e.term[0].toUpperCase(),
});

export const GLOSSARY: GlossaryEntry[] = [
  entry({
    term: 'AGM (Annual General Meeting)',
    simple: 'The once-a-year meeting where a company reports to its owners and they get to vote and ask questions.',
    detailed:
      'An annual general meeting is a formal meeting of a company shareholders held at least once a year. Directors present the audited annual results, shareholders appoint or re-appoint directors and auditors, vote on remuneration policy and implementation, and may put questions directly to the board. Certain resolutions require an ordinary majority and others, classified as special resolutions, require a higher threshold.',
    example: 'You own 1 000 shares. The AGM notice proposes appointing a new director. You may attend, ask about that director track record, and vote your 1 000 shares for or against.',
    whyItMatters: 'This is where ownership stops being a number on a screen and becomes a real set of rights.',
    commonMistake: 'Assuming the AGM is a formality. The questions and the information are often more valuable than the vote itself.',
    related: ['Resolution', 'Proxy voting', 'Directors', 'Notice of meeting'],
    relatedLesson: 'agm-school',
  }),
  entry({
    term: 'Anchoring',
    simple: 'Fixating on the price you paid, or on a past high, and treating that number as the truth about value.',
    detailed:
      'Anchoring is a cognitive bias in which an initial piece of information, often a purchase price or a historical peak, disproportionately influences subsequent judgement. Investors anchored to a purchase price often refuse to sell a deteriorating business at a loss because the anchor feels like the "real" price.',
    example: 'You bought at R12. The share now trades at R6 after a profit warning. Anchoring tells you it is "worth" R12 because that is what you paid. The market is pricing what it knows now.',
    whyItMatters: 'Your purchase price is a fact about your history, not a fact about the company future.',
    commonMistake: 'Waiting to "get back to even" in a business whose fundamentals have permanently changed.',
    related: ['Loss aversion', 'Disposition effect', 'Confirmation bias'],
    relatedLesson: 'psychology',
  }),
  entry({
    term: 'Asset',
    simple: 'Something with economic value that a person or business controls.',
    detailed:
      'An asset is a present economic resource controlled by an entity as a result of past events, from which future economic benefits are expected to flow. In personal finance, an asset is anything you own that has monetary value. Note that owning something does not automatically make it income-producing.',
    example: 'Cash, shares, a paid-off vehicle, a rental property, or a company delivery truck.',
    whyItMatters: 'Net worth equals assets minus liabilities. You cannot measure your position without both halves.',
    commonMistake: 'Counting a financed car as an asset without counting the loan against it as a liability.',
    related: ['Liability', 'Net worth', 'Balance sheet'],
    relatedLesson: 'money-fundamentals',
  }),
  entry({
    term: 'Bear market',
    simple: 'A sustained period in which prices fall broadly and pessimism dominates.',
    detailed:
      'A bear market is commonly described as a decline of roughly 20% or more from recent highs across a broad market index, accompanied by widespread negative sentiment. There is no single official definition and the term is used loosely.',
    example: 'An index that peaked at 80 000 and trades at 62 000 has fallen 22.5%, which many commentators would describe as a bear market.',
    whyItMatters: 'Bear markets are normal, not exceptional. Investors who have only experienced rising markets often mistake normal declines for catastrophe.',
    commonMistake: 'Selling in panic at the bottom, then buying back higher once sentiment recovers.',
    related: ['Bull market', 'Volatility', 'Drawdown', 'Panic selling'],
    relatedLesson: 'shares',
  }),
  entry({
    term: 'Bid price',
    simple: 'The highest price a buyer is currently willing to pay.',
    detailed:
      'The bid price is the best available price at which a seller can sell immediately. Together with the ask price it defines the bid-offer spread, which is an implicit transaction cost every time you trade.',
    example: 'Bid R9.95, offer R10.05. If you sell immediately you receive R9.95. If you buy immediately you pay R10.05. The 10c spread is a cost of transacting.',
    whyItMatters: 'In thinly traded shares the spread can be a meaningful percentage of the price.',
    commonMistake: 'Placing a market order in an illiquid share and being surprised by the fill price.',
    related: ['Ask price', 'Bid-offer spread', 'Order book', 'Liquidity'],
    relatedLesson: 'shares',
  }),
  entry({
    term: 'Blue-chip share',
    simple: 'An informal label for a large, established, financially strong listed company.',
    detailed:
      'Blue chip is not a technical term with a defined threshold. It generally refers to a large, well-established company with a long operating history, a solid balance sheet and a reputation for reliability. Being labelled blue chip does not mean the share is safe or well priced.',
    example: 'A large listed bank or retailer with decades of operating history and broad index weightings.',
    whyItMatters: 'The label is descriptive, not a recommendation. Large companies can and do lose most of their value.',
    commonMistake: 'Assuming "blue chip" means "cannot fall dramatically".',
    related: ['Market capitalisation', 'Defensive shares', 'Index'],
    relatedLesson: 'shares',
  }),
  entry({
    term: 'Bull market',
    simple: 'A sustained period in which prices rise broadly and optimism dominates.',
    detailed:
      'A bull market is a prolonged period of rising prices across a broad market, typically accompanied by increasing investor confidence and higher trading volumes. Like bear market, the term has no single official definition.',
    example: 'An index rising steadily from 60 000 to 95 000 over three years with strong participation.',
    whyItMatters: 'Extended bull markets breed overconfidence and can make risky behaviour look like skill.',
    commonMistake: 'Extrapolating recent strong returns indefinitely into the future.',
    related: ['Bear market', 'Recency bias', 'Overconfidence'],
    relatedLesson: 'psychology',
  }),
  entry({
    term: 'Capital gain',
    simple: 'The profit you make when you sell something for more than you paid.',
    detailed:
      'A capital gain is the difference between the proceeds of a disposal and the base cost of the asset disposed of. Where the proceeds are lower than the base cost, the result is a capital loss. Whether a gain is treated as capital or as revenue is a factual and legal question, not a choice.',
    example: 'You buy at R40 and sell at R65. Your capital gain before any applicable costs or tax is R25 per share.',
    whyItMatters: 'Capital gains are taxed differently from income such as interest, and the calculation depends on accurate base cost records.',
    commonMistake: 'Failing to keep purchase records, which makes an accurate base cost impossible to establish later.',
    related: ['Base cost', 'Capital gains tax', 'Trading versus capital'],
    relatedLesson: 'tax',
  }),
  entry({
    term: 'Compound interest',
    simple: 'Earning returns on your returns.',
    detailed:
      'Compound interest arises when interest or returns are added to the principal so that subsequent returns are calculated on the enlarged base. It applies equally to losses: a compounding negative rate reduces a balance with the same mathematical efficiency.',
    example: 'R10 000 at 8% for 10 years compounds to about R21 589, against R18 000 with simple interest.',
    whyItMatters: 'It is the single most powerful arithmetic concept in long-term investing, in both directions.',
    commonMistake: 'Describing compounding as guaranteed. The mathematics is certain, the rate is not.',
    related: ['Simple interest', 'Inflation', 'Reinvestment'],
    relatedLesson: 'money-fundamentals',
  }),
  entry({
    term: 'Coupon rate',
    simple: 'The fixed interest rate a bond pays each year on its face value.',
    detailed:
      'The coupon rate is the annual interest payment expressed as a percentage of the bond face value. It is fixed when the bond is issued and does not change with market interest rates, which is precisely why bond prices move.',
    example: 'A bond with R1 000 face value and a 7% coupon pays R70 per year regardless of what the bond trades at afterwards.',
    whyItMatters: 'Confusing the coupon rate with the yield is one of the most common fixed income errors.',
    commonMistake: 'Buying a bond at a premium and believing the coupon rate is your return.',
    related: ['Yield', 'Yield to maturity', 'Face value', 'Maturity'],
    relatedLesson: 'bonds',
  }),
  entry({
    term: 'CSDP (Central Securities Depository Participant)',
    simple: 'The regulated institution that holds your shares on your behalf and keeps the official record.',
    detailed:
      'A central securities depository participant is an institution authorised to hold securities in a central securities depository on behalf of investors. In South Africa, investors typically hold shares through a broker acting as a CSDP or through a nominee structure. Whether you are a registered owner or a beneficial owner determines which rights you exercise directly.',
    example: 'You buy shares through a platform. The platform or its custodian is recorded in the register and holds the shares for you. You are the beneficial owner.',
    whyItMatters: 'It affects how you receive notices, how you vote, and how corporate action entitlements reach you.',
    commonMistake: 'Assuming your name appears on the company shareholder register when you hold through a nominee.',
    related: ['Beneficial ownership', 'Nominee structure', 'Custodian', 'Settlement'],
    relatedLesson: 'shareholder-rights',
  }),
  entry({
    term: 'Delisting',
    simple: 'When a company shares are removed from a stock exchange and can no longer be traded there.',
    detailed:
      'Delisting is the removal of a listed security from an exchange. It may occur voluntarily, for example following a takeover or a decision by the board, or involuntarily, for example for failure to meet continuing obligations. After delisting, a shareholder may hold shares that are difficult or impossible to sell, depending on whether any market exists.',
    example: 'A company is bought out, the scheme is approved, and the shares are delisted. Shareholders who accepted receive cash. Those who did not may hold unlisted shares with limited liquidity.',
    whyItMatters: 'Delisting can convert a liquid holding into an illiquid one very quickly.',
    commonMistake: 'Assuming a delisted share automatically becomes worthless, or assuming it can still be sold easily.',
    related: ['Suspension', 'Scheme of arrangement', 'Takeover', 'Liquidity risk'],
    relatedLesson: 'shareholder-rights',
  }),
  entry({
    term: 'Dilution',
    simple: 'Your percentage of a company gets smaller because more shares were issued.',
    detailed:
      'Dilution occurs when a company issues additional shares, reducing the proportional ownership, earnings claim and voting power of existing holders. Dilution is not inherently bad. If new capital is raised and deployed at high returns, per-share value can increase despite a larger share count.',
    example: 'You own 1 000 of 10 000 shares, or 10%. The company issues 10 000 new shares. You still own 1 000 of 20 000, which is 5%.',
    whyItMatters: 'Whether dilution destroys or creates value depends on what the money raised achieves.',
    commonMistake: 'Treating all share issuance as theft, or all buybacks as good. Both depend on price and deployment.',
    related: ['Rights offer', 'Shares in issue', 'EPS', 'Share buyback'],
    relatedLesson: 'shares',
  }),
  entry({
    term: 'Diversification',
    simple: 'Spreading money across different investments so one bad outcome does not ruin you.',
    detailed:
      'Diversification is the practice of allocating capital across multiple assets, sectors, geographies or asset classes in order to reduce exposure to any single point of failure. It reduces concentration risk and certain idiosyncratic risks. It does not eliminate market-wide, currency, inflation or systemic risk, and it cannot prevent losses.',
    example: 'Holding one share exposes you completely to that company. Holding a broad index means one corporate failure has a limited effect on the whole.',
    whyItMatters: 'It is the only widely accepted free lunch in portfolio construction, and it is always incomplete.',
    commonMistake: 'Believing that owning twenty shares in one sector is diversified. Concentration has several dimensions.',
    related: ['Concentration risk', 'Correlation', 'Asset allocation', 'Portfolio'],
    relatedLesson: 'portfolio',
  }),
  entry({
    term: 'Dividend',
    simple: 'A payment a company chooses to make to its shareholders out of its profits or reserves.',
    detailed:
      'A dividend is a distribution authorised by a company directors and paid to shareholders. Paying a dividend is a decision, not an obligation arising automatically from profit. Companies that make profits frequently retain them for reinvestment. Dividends may be ordinary or special, and may be paid in cash or, where offered, in scrip.',
    example: 'A company declares 120 cents per share. If you hold 500 shares you receive R600, subject to dividend withholding tax.',
    whyItMatters: 'A dividend is one of only two main ways a shareholder receives cash, and it is discretionary.',
    commonMistake: 'Assuming profit automatically equals a payment, and assuming a high yield means a good investment.',
    related: ['Ex-dividend date', 'Record date', 'Dividend yield', 'Payout ratio', 'Scrip dividend'],
    relatedLesson: 'dividends',
  }),
  entry({
    term: 'Dividend yield',
    simple: 'The yearly dividend as a percentage of the current share price.',
    detailed:
      'Dividend yield is the most recent annual dividend per share divided by the current share price. A yield can be high because the dividend is generous, or because the price has collapsed in anticipation of a cut. A very high yield is often a warning rather than a bargain.',
    example: 'A share trading at R50 paying R2.50 per year has a 5% yield. If the price falls to R25 on bad news, the same dividend implies 10%, but the risk of a cut has risen sharply.',
    formula: 'Dividend yield = (Dividend per share / Share price) x 100',
    whyItMatters: 'It measures income relative to price, and it moves inversely with price.',
    commonMistake: 'Chasing the highest yield on the board without asking why it is high.',
    related: ['Dividend', 'Payout ratio', 'Dividend cover', 'Earnings yield'],
    relatedLesson: 'dividends',
  }),
  entry({
    term: 'Earnings per share (EPS)',
    simple: 'How much profit the company made for each share in issue.',
    detailed:
      'EPS is net profit attributable to ordinary shareholders divided by the weighted average number of ordinary shares in issue during the period. It is a per-share measure, which means it changes with both profit and the share count. Headline earnings per share (HEPS) strips out certain one-off items and is widely used in South African reporting.',
    example: 'Net profit R100m, weighted shares 200m, EPS = 50 cents.',
    formula: 'EPS = Net profit attributable to ordinary shareholders / Weighted average shares in issue',
    whyItMatters: 'EPS is the denominator for P/E and the basis of most per-share valuation.',
    commonMistake: 'Comparing EPS across companies without considering the number of shares in issue.',
    related: ['HEPS', 'P/E ratio', 'Dilution', 'Shares in issue'],
    relatedLesson: 'financial-statements',
  }),
  entry({
    term: 'ETF (Exchange Traded Fund)',
    simple: 'One listed product that can hold a basket of many underlying investments.',
    detailed:
      'An exchange traded fund is a listed investment fund that typically aims to track the performance of an index or another defined basket of assets. ETFs may replicate physically by holding the underlying securities, or synthetically through derivative structures. They trade on an exchange like a share and charge an ongoing total expense ratio.',
    example: 'Instead of buying twenty separate shares, an investor buys one ETF unit that tracks an index containing those shares.',
    whyItMatters: 'It provides diversified exposure in a single transaction, which reduces certain concentration risks.',
    commonMistake: 'Believing an ETF removes investment risk. It reduces concentration risk, not market risk.',
    related: ['Index', 'Unit trust', 'Total expense ratio', 'Tracking error', 'Diversification'],
    relatedLesson: 'etfs',
  }),
  entry({
    term: 'Ex-dividend date',
    simple: 'The first day buying the share no longer entitles you to the next dividend.',
    detailed:
      'On and after the ex-dividend date, a purchaser of the share is not entitled to the recently declared dividend. The seller retains the entitlement. The share price often adjusts downward on the ex-date by approximately the dividend amount, which is not a loss to the seller.',
    example: 'A R2 dividend is declared with an ex-date of Tuesday. Buy on Monday and you receive the dividend. Buy on Tuesday and you do not.',
    whyItMatters: 'It is the most misunderstood date in dividend investing and the reason many people believe a dividend was stolen from them.',
    commonMistake: 'Buying the day after the ex-date and expecting the dividend.',
    related: ['Last date to trade', 'Record date', 'Payment date', 'Dividend'],
    relatedLesson: 'dividends',
  }),
  entry({
    term: 'Free cash flow',
    simple: 'The cash a business actually generates after paying for its operations and its equipment.',
    detailed:
      'Free cash flow is generally calculated as cash generated by operating activities less capital expenditure required to maintain or grow the business. It is the cash genuinely available for dividends, buybacks, debt reduction or further investment. It is not the same as accounting profit.',
    example: 'A company reports R40m operating profit but spends R70m on new depots. Its free cash flow is negative despite the profit.',
    formula: 'Free cash flow = Operating cash flow - Capital expenditure',
    whyItMatters: 'Profit is an opinion grounded in accounting rules. Cash is a fact.',
    commonMistake: 'Valuing a company on profit without ever checking whether it generates cash.',
    related: ['Operating cash flow', 'Capital expenditure', 'EBITDA', 'Cash-flow statement'],
    relatedLesson: 'financial-statements',
  }),
  entry({
    term: 'FOMO (Fear of Missing Out)',
    simple: 'Buying something because everyone else seems to be making money from it.',
    detailed:
      'FOMO is the anxiety that others are obtaining a benefit you are not, which pushes investors into purchases they have not researched. It is amplified by social proof, social media and rapid price movements. It reliably produces buying near peaks.',
    example: 'A share rises 80% in two months and everyone at work is discussing it. You buy without reading a single results announcement.',
    whyItMatters: 'FOMO reverses the correct order of operations, which is research first, decision second.',
    commonMistake: 'Confusing a rising price with evidence of quality.',
    related: ['Herd behaviour', 'Greed', 'Pump-and-dump', 'Chasing performance'],
    relatedLesson: 'psychology',
  }),
  entry({
    term: 'Growth share',
    simple: 'A share in a company whose earnings are expected to grow faster than average.',
    detailed:
      'A growth share is an informal label for a company expected to grow revenue and earnings at an above-average rate, often reinvesting profits rather than paying dividends. Growth shares typically trade at higher valuation multiples, which means they are exposed to the risk that expected growth does not materialise.',
    example: 'A technology company trading at a high P/E that pays no dividend and reinvests everything.',
    whyItMatters: 'Growth expectations are already reflected in price. Paying a high multiple for growth that does not arrive is expensive.',
    commonMistake: 'Assuming a fast-growing company is automatically a good investment at any price.',
    related: ['Value share', 'P/E ratio', 'PEG', 'Income share'],
    relatedLesson: 'valuation',
  }),
  entry({
    term: 'Index',
    simple: 'A calculated number that tracks the performance of a defined group of investments.',
    detailed:
      'An index is a statistical measure of the performance of a defined basket of securities, constructed according to published rules. Indexes may be market-capitalisation weighted, equally weighted, or rules based on other factors. An index is a measurement, not a product you can buy directly.',
    example: 'A broad market index rises 12% over a year. A fund tracking it aims to deliver approximately that return before fees.',
    whyItMatters: 'Indexes are the reference point for most passive investing and for performance measurement.',
    commonMistake: 'Believing an index return is what an investor receives. Fees, tracking difference and timing all intervene.',
    related: ['ETF', 'Benchmark', 'Market-cap weighting', 'Tracking error'],
    relatedLesson: 'etfs',
  }),
  entry({
    term: 'Inflation',
    simple: 'Prices going up over time, which means each rand buys less.',
    detailed:
      'Inflation is a sustained increase in the general price level of goods and services in an economy, equivalent to a decline in the purchasing power of money. It is typically measured by a consumer price index published by the national statistical agency.',
    example: 'At 6% annual inflation, R1 000 of groceries costs about R1 791 after ten years.',
    whyItMatters: 'It is the silent variable in every long-term financial plan and the reason nominal returns can mislead.',
    commonMistake: 'Comparing investment returns to inflation only once, at the start of a plan, and never again.',
    related: ['Purchasing power', 'Real return', 'Compound interest'],
    relatedLesson: 'money-fundamentals',
  }),
  entry({
    term: 'Insolvency',
    simple: 'When a company cannot pay its debts as they fall due.',
    detailed:
      'Insolvency describes the financial state in which an entity is unable to meet its obligations to creditors as they become due, or where its liabilities exceed its assets. Insolvency frequently leads to formal proceedings in which assets are realised and distributed in a legally defined order of priority.',
    example: 'A retailer cannot pay suppliers or service its borrowings and enters business rescue or liquidation.',
    whyItMatters: 'In an insolvency, ordinary shareholders rank last and frequently recover nothing.',
    commonMistake: 'Believing that because you own shares, you have a claim ahead of lenders.',
    related: ['Company failure', 'Liquidity risk', 'Going concern', 'Capital structure'],
    relatedLesson: 'shares',
  }),
  entry({
    term: 'Liquidity',
    simple: 'How easily and cheaply you can turn something into cash without moving the price.',
    detailed:
      'Liquidity has two related meanings. Market liquidity refers to how easily an asset can be bought or sold without significantly affecting its price, often judged by trading volume and bid-offer spread. Balance sheet liquidity refers to how much cash and near-cash an entity holds.',
    example: 'A share trading millions of units daily is highly liquid. A small company trading a few thousand units daily may have a wide spread and be hard to exit.',
    whyItMatters: 'Illiquidity converts a paper value into an unavailable value at exactly the moment you need the money.',
    commonMistake: 'Valuing a portfolio at the last traded price in a share that barely trades.',
    related: ['Bid-offer spread', 'Volume', 'Liquidity risk', 'Delisting'],
    relatedLesson: 'shares',
  }),
  entry({
    term: 'Market capitalisation',
    simple: 'The total value of all a company shares at the current price.',
    detailed:
      'Market capitalisation is the product of the current share price and the total number of shares in issue. It is a market valuation of the equity, not an accounting value and not a measure of how "cheap" a share is.',
    example: '10 billion shares at R1 gives a R10bn market cap. 10 million shares at R100 gives a R1bn market cap. The R1 share is the larger company.',
    formula: 'Market capitalisation = Share price x Shares in issue',
    whyItMatters: 'It corrects the single most damaging beginner belief, that a low price means cheap.',
    commonMistake: 'Judging value by share price alone.',
    related: ['Shares in issue', 'Enterprise value', 'Free float', 'P/E ratio'],
    relatedLesson: 'shares',
  }),
  entry({
    term: 'P/E ratio',
    simple: 'How many years of current profit you are paying for when you buy the share.',
    detailed:
      'The price-to-earnings ratio divides the current share price by earnings per share. It expresses price as a multiple of current annual earnings. A trailing P/E uses reported historical earnings. A forward P/E uses forecast earnings and is therefore an estimate. P/E is only comparable within similar businesses and is meaningless when earnings are negative.',
    example: 'A share at R50 with EPS of R5 has a P/E of 10, meaning you pay R10 for every R1 of current annual earnings.',
    formula: 'P/E = Share price / Earnings per share',
    whyItMatters: 'It is the most widely used starting point for judging whether a price is sensible.',
    commonMistake: 'Comparing the P/E of a bank with the P/E of a fast-growing technology company and concluding one is cheap.',
    related: ['EPS', 'Earnings yield', 'Forward P/E', 'PEG'],
    relatedLesson: 'valuation',
  }),
  entry({
    term: 'Payout ratio',
    simple: 'The share of profit a company pays out as dividends.',
    detailed:
      'The payout ratio divides total dividends by total earnings, or dividend per share by earnings per share. A high payout ratio leaves less retained for reinvestment and may be unsustainable. A low ratio may indicate reinvestment for growth or simply a lack of distributions.',
    example: 'EPS of 200 cents with a dividend of 150 cents is a 75% payout ratio.',
    formula: 'Payout ratio = (Dividend per share / EPS) x 100',
    whyItMatters: 'It is the primary tool for judging whether a dividend is sustainable.',
    commonMistake: 'Looking only at yield and never at whether the dividend is covered by earnings and cash.',
    related: ['Dividend cover', 'Dividend yield', 'Free cash flow'],
    relatedLesson: 'dividends',
  }),
  entry({
    term: 'Ponzi scheme',
    simple: 'A fraud that pays earlier investors with money from newer investors.',
    detailed:
      'A Ponzi scheme is a fraudulent investment operation that pays returns to existing investors using capital contributed by new investors rather than from genuine investment profit. It inevitably collapses when inflows fall. Consistent, unusually high, stable returns are its characteristic signature.',
    example: 'A promoter guarantees 20% per month. Early investors are paid from later deposits. The scheme fails when new money slows.',
    whyItMatters: 'It is the most common large-scale investment fraud pattern in South Africa.',
    commonMistake: 'Believing that because you received payments, the investment is genuine.',
    related: ['Guaranteed-return scam', 'Pyramid scheme', 'Pump-and-dump'],
    relatedLesson: 'scams',
  }),
  entry({
    term: 'Record date',
    simple: 'The date the company checks its register to see who is entitled to a dividend or action.',
    detailed:
      'The record date is the date on which a company determines which registered shareholders are entitled to a dividend or other corporate action entitlement. Because settlement takes time, the last date to trade and the ex-date sit before the record date. If you hold through a nominee, entitlement flows through that nominee.',
    example: 'Record date is Friday. Only shareholders on the register at close of business on Friday receive the dividend.',
    whyItMatters: 'Entitlement is decided by the register on this date, not by when you bought in your head.',
    commonMistake: 'Believing the payment date is the date that decides entitlement.',
    related: ['Ex-dividend date', 'Last date to trade', 'Payment date', 'Dividend'],
    relatedLesson: 'dividends',
  }),
  entry({
    term: 'Rights offer',
    simple: 'An invitation to existing shareholders to buy new shares, usually at a discount.',
    detailed:
      'A rights offer is an invitation to existing shareholders to subscribe for additional shares, typically in proportion to their existing holding and often at a price below the prevailing market price. It raises new capital for the company but increases the shares in issue, diluting holders who do not participate.',
    example: 'You own 2 000 shares. A one-for-four rights offer lets you buy 500 more at a discount. If you do nothing, your percentage of the company falls.',
    whyItMatters: 'It is the corporate action that most often confuses and disadvantages uninformed shareholders.',
    commonMistake: 'Ignoring a rights offer entirely and discovering afterwards that your ownership percentage fell.',
    related: ['Dilution', 'Shares in issue', 'Corporate action', 'Nil-paid rights'],
    relatedLesson: 'shareholder-rights',
  }),
  entry({
    term: 'Scheme of arrangement',
    simple: 'A court-approved arrangement between a company and its shareholders, often used in takeovers.',
    detailed:
      'A scheme of arrangement is a legally sanctioned arrangement between a company and its shareholders or creditors, requiring approval by a specified majority of voters and usually court sanction. It is a common mechanism for implementing takeovers of listed companies.',
    example: 'A buyer offers R32 per share. The scheme is approved by the required majority and sanctioned, the shares are delisted and shareholders receive the consideration.',
    whyItMatters: 'It is one of the main ways a listed holding is converted into cash.',
    commonMistake: 'Not voting and assuming your shares are unaffected. Scheme outcomes apply to holders generally.',
    related: ['Takeover', 'Delisting', 'Resolution', 'Merger'],
    relatedLesson: 'shareholder-rights',
  }),
  entry({
    term: 'Total expense ratio (TER)',
    simple: 'The ongoing annual cost of owning a fund, as a percentage per year.',
    detailed:
      'The total expense ratio expresses the recurring annual costs of running a fund, including management, administration, audit and custody costs, as a percentage of fund assets. It excludes certain one-off transaction costs and may exclude performance fees, so TER alone is rarely the complete cost picture.',
    example: 'A fund with a 1% TER costs about R1 000 per year for every R100 000 invested, before any performance fee.',
    whyItMatters: 'Fees are one of the few variables in investing you can control, and they compound.',
    commonMistake: 'Comparing TERs only, and ignoring transaction costs and performance fees.',
    related: ['Tracking difference', 'Performance fee', 'Fee impact'],
    relatedLesson: 'etfs',
  }),
  entry({
    term: 'Volatility',
    simple: 'How much a price moves around, up and down.',
    detailed:
      'Volatility is a statistical measure of the dispersion of returns, commonly expressed as the standard deviation of returns over a period. High volatility means large swings in both directions. It is not the same as risk of permanent loss, although the two are related and often confused.',
    example: 'Two investments both return 10% over five years. One moves in a fairly straight line. The other falls 45% in year two. The second has far higher volatility.',
    whyItMatters: 'Volatility determines whether you can realistically hold an investment through a bad period.',
    commonMistake: 'Equating low volatility with safety. Something can be stable until it is not.',
    related: ['Drawdown', 'Risk tolerance', 'Standard deviation', 'Liquidity'],
    relatedLesson: 'portfolio',
  }),
  entry({
    term: 'Yield',
    simple: 'The income an investment produces, expressed as a percentage of its price.',
    detailed:
      'Yield expresses annual income relative to price or value. Dividend yield applies to shares, rental yield to property and bond yield to fixed income. Because yield divides income by a moving price, it rises when price falls, which is why a high yield can signal distress.',
    example: 'A property bought for R1 000 000 generating R70 000 net annual rent has a 7% net rental yield.',
    whyItMatters: 'It is the standard way to compare income-producing investments.',
    commonMistake: 'Treating a high yield as automatically attractive without asking why the price is low.',
    related: ['Dividend yield', 'Rental yield', 'Yield to maturity', 'Earnings yield'],
    relatedLesson: 'dividends',
  }),
];

export const GLOSSARY_ALL: GlossaryEntry[] = uniqueGlossary([...GLOSSARY, ...EXTRA_GLOSSARY]).sort((a, b) =>
  a.term.toLowerCase().localeCompare(b.term.toLowerCase())
);

export const GLOSSARY_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

/* ------------------------------------------------------------------ */
/* Case studies                                                        */
/* ------------------------------------------------------------------ */
export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'ownership-scheme',
    title: 'I own shares. Why am I not rich?',
    category: 'Ownership schemes',
    level: 3,
    teachingPoint:
      'Owning a stake in a structured employee or broad-based ownership scheme is not the same as buying an ordinary listed share, and the difference sits in the funding structure.',
    story: [
      'This is a generic educational case study built on a fictional structure. It is not about any specific named company and contains no confidential information.',
      'Thousands of South Africans participate in employee or broad-based ownership programmes. Many hold those shares for years and then discover that the value reaching them is very different from what the headline share price suggested.',
      'The reason is almost never fraud. It is almost always structure, and structure is written down in documents most participants have never been given in a form they can read.',
    ],
    walkThrough: [
      { step: '1. What do I actually hold?', detail: 'Identify whether you hold ordinary listed shares directly, shares through a trust or special purpose vehicle, or a beneficial interest in a pooled structure. Each has different rights, different liquidity and different tax treatment.' },
      { step: '2. What is the funding structure?', detail: 'Many schemes are funded by debt at the vehicle level. That debt must be serviced before value reaches participants. A rising share price does not automatically mean rising value for you if the debt sits in front of you.' },
      { step: '3. Where do the dividends go?', detail: 'Establish whether distributions flow through to participants or are used to service the funding. A company can pay a healthy dividend that never reaches your pocket because it is absorbed by the structure.' },
      { step: '4. What are the costs?', detail: 'Administration, custody, advisory and funding costs reduce what remains. Ask for the full cost stack in writing, per year, since inception.' },
      { step: '5. What is my exit?', detail: 'Some structures only become realisable on defined events such as a sale, a listing or a vesting date. Understand the date and the mechanism before you plan around the money.' },
      { step: '6. What would change my answer?', detail: 'Ask what has to happen for value to reach you: how much debt must be repaid, at what share price, and by when. That arithmetic is the whole answer.' },
    ],
    factsVsIllustrations: {
      fact: 'A company published share price, its number of shares in issue, its declared dividends and its published financial statements are historical facts you can verify from public sources.',
      illustration:
        'Every number used in this academy case study, including all figures in our ownership-scheme walkthrough, is a hypothetical illustration invented for teaching. Nothing here represents the position of any named company.',
    },
    questionsToAsk: [
      'Do I hold registered shares or a beneficial interest through a vehicle?',
      'Is there debt in the structure, how much, and when does it mature?',
      'Where do dividends go before they reach me?',
      'What is the full annual cost stack deducted from my entitlement?',
      'On what event and date does my interest become realisable?',
      'What share price is required for me to receive value after all deductions?',
    ],
    disclaimer:
      'Educational case study using a generic fictional structure. This is not a description of, comment on, or recommendation regarding any named company or scheme. No confidential information is used. Nothing here is financial or legal advice.',
  },
  {
    id: 'rights-offer',
    title: 'The rights offer nobody explained',
    category: 'Rights issues',
    level: 4,
    teachingPoint:
      'A rights offer is not a gift and not a punishment. It is a capital raise, and whether it helps or hurts you depends on the price, the use of proceeds and whether you participate.',
    story: [
      'A fictional listed retailer needs R2 billion to refinance debt. It announces a one-for-five rights offer at a 25% discount to the market price.',
      'The share price falls on announcement. Shareholders who do not understand the mechanism sell in confusion. Those who understand the arithmetic make a deliberate choice.',
    ],
    walkThrough: [
      { step: '1. Count your entitlement', detail: 'You hold 5 000 shares. A one-for-five offer entitles you to subscribe for 1 000 new shares.' },
      { step: '2. Compare the prices', detail: 'Market price R20. Subscription price R15. The theoretical ex-rights price is (5 x R20 + R15) / 6 = R19.17.' },
      { step: '3. Understand dilution', detail: 'If you do not participate, your percentage ownership falls because the share count rises. That is not a penalty, it is arithmetic.' },
      { step: '4. Judge the use of proceeds', detail: 'Capital raised to reduce expensive debt at a sensible price can be value-accretive. Capital raised to cover operating losses is a different proposition entirely.' },
      { step: '5. Decide deliberately', detail: 'Participate, sell your rights if they are tradeable, or accept the dilution. All three can be reasonable. Doing nothing out of confusion is the only clearly poor option.' },
    ],
    factsVsIllustrations: {
      fact: 'Rights offer mechanics, dilution arithmetic and the calculation of a theoretical ex-rights price are standard published market methodology.',
      illustration: 'The retailer, the R2 billion, the R20 share price and the 25% discount are all invented for teaching.',
    },
    questionsToAsk: [
      'Why is the company raising capital?',
      'What is the subscription price relative to the theoretical ex-rights price?',
      'Are the rights tradeable, and until when?',
      'What happens if I do nothing?',
      'What is the deadline, in writing, in my time zone?',
    ],
    disclaimer: 'Educational illustration only. Not a recommendation to participate in any rights offer.',
  },
  {
    id: 'delisting',
    title: 'What happens when a company delists',
    category: 'Delistings',
    level: 4,
    teachingPoint: 'Delisting converts a tradeable holding into something that may be very hard to sell. Understand the mechanism before the announcement.',
    story: [
      'A fictional industrial company is acquired by an international buyer through a scheme of arrangement. Shareholders vote, the scheme is sanctioned, the shares are delisted.',
      'Some shareholders accepted the offer and received cash. Others did not respond. Their position changed dramatically without any decision being made.',
    ],
    walkThrough: [
      { step: '1. Read the circular', detail: 'The offer document states the consideration, the conditions, the timeline and what happens if you do not accept.' },
      { step: '2. Understand your options', detail: 'Accept and receive the consideration, or decline and hold unlisted shares with uncertain liquidity.' },
      { step: '3. Check the tax consequence', detail: 'A disposal may have capital gains consequences. Base cost records matter here. This is education, not tax advice.' },
      { step: '4. Note the deadlines', detail: 'Elective corporate actions have hard deadlines. Missing them usually means a default election is applied on your behalf.' },
      { step: '5. Plan after the event', detail: 'If you hold unlisted shares, find out whether any over-the-counter market exists and what the reporting obligations are.' },
    ],
    factsVsIllustrations: {
      fact: 'Delisting mechanics, scheme voting thresholds and the general order of events are established market process.',
      illustration: 'The company, the buyer and the consideration are invented.',
    },
    questionsToAsk: [
      'What exactly will I receive if I accept?',
      'What exactly will I hold if I do not?',
      'Is there any market for the shares after delisting?',
      'What are the tax consequences of either path?',
      'What is the final date to elect?',
    ],
    disclaimer: 'Educational illustration only. Not advice on any actual transaction.',
  },
  {
    id: 'profit-no-cash',
    title: 'The company was profitable right up until it was not',
    category: 'Business failure',
    level: 5,
    teachingPoint: 'Accounting profit and cash generation are different facts. Companies fail from a lack of cash, not a lack of profit.',
    story: [
      'Our fictional Zanele Logistics Ltd reported healthy profits for two years while free cash flow was already deeply negative, funded by rising borrowings.',
      'In the third year it reported a loss. By then the debt had tripled and the cash balance had nearly disappeared.',
      'Every number needed to see this coming was in the published statements.',
    ],
    walkThrough: [
      { step: '1. Compare profit to operating cash flow', detail: 'Year 1: R30m profit, R44m operating cash. Acceptable. Year 2: R24m profit, R31m operating cash. Weakening.' },
      { step: '2. Subtract capital expenditure', detail: 'Free cash flow was negative in all three years, and increasingly so.' },
      { step: '3. Watch the funding line', detail: 'Borrowings rose R40m, then R55m, then R62m. Someone was paying for the shortfall, and it was lenders.' },
      { step: '4. Look at dividends paid', detail: 'Dividends were paid in every year, including the loss year. Distribution decisions can lag reality.' },
      { step: '5. Read the going concern language', detail: 'Auditor commentary and going-concern disclosures carry information that the income statement does not.' },
    ],
    factsVsIllustrations: {
      fact: 'The relationship between accrual profit and cash flow, and the standard structure of a cash-flow statement, are established accounting practice.',
      illustration: 'Zanele Logistics Ltd is entirely fictional. Every figure is invented.',
    },
    questionsToAsk: [
      'Is operating cash flow consistently close to reported profit?',
      'Is capital expenditure covered by operating cash flow?',
      'Is debt rising while profits fall?',
      'Are dividends covered by free cash flow?',
      'What does the auditor say about going concern?',
    ],
    disclaimer: 'Fictional company, invented figures, educational purpose only.',
  },
  {
    id: 'guaranteed-return',
    title: 'The 30% a month "opportunity"',
    category: 'Scam education',
    level: 1,
    teachingPoint: 'A guaranteed high return is not an opportunity. It is a statement that should immediately trigger verification.',
    story: [
      'A WhatsApp group of 200 people shares screenshots of daily payouts. A promoter promises 30% per month, guaranteed, backed by "forex arbitrage".',
      'Early participants are paid promptly and reinvest. They post testimonials. New money flows in.',
      'The promoter explains a delay with a plausible story. Then communication stops.',
    ],
    walkThrough: [
      { step: '1. Test the arithmetic', detail: 'R10 000 at 30% compounded monthly becomes about R23 000 in three months and over R230 000 in a year. Ask what business legally generates this reliably.' },
      { step: '2. Ask who regulates it', detail: 'Ask for the licence details in writing and verify them with the regulator directly, using contact details you found yourself.' },
      { step: '3. Look for the audit', detail: 'Ask which independent auditor verifies the returns. A genuine manager will name one.' },
      { step: '4. Notice the payment mechanics', detail: 'Requests for deposits into personal bank accounts, crypto wallets, or newly opened accounts are a warning sign.' },
      { step: '5. Notice the pressure', detail: 'Urgency, secrecy and "do not tell others" are deliberate tools, not incidental features.' },
      { step: '6. Verify before you send anything', detail: 'Never rely on contact details supplied by the promoter. Find the regulator independently.' },
    ],
    factsVsIllustrations: {
      fact: 'Ponzi schemes pay early investors with capital from later investors, and inevitably collapse. This mechanism is documented by regulators worldwide.',
      illustration: 'The specific promoter, group and returns in this case study are invented.',
    },
    questionsToAsk: [
      'Is the provider licensed, and can I verify that independently?',
      'What independent evidence supports the returns?',
      'Where exactly does my money go after I deposit it?',
      'Why is there a deadline?',
      'What happens if I want my money out next week?',
    ],
    disclaimer:
      'Educational scam-awareness scenario. No named individual or business is accused. Report suspected fraud to the relevant South African authorities and your bank immediately.',
  },
];

/* ------------------------------------------------------------------ */
/* FAQ - SEO structured content                                        */
/* ------------------------------------------------------------------ */
export const FAQS: FaqItem[] = [
  {
    question: 'What is a share?',
    answer:
      'A share is a unit of ownership in a company. If a company is worth R100 000 and has 100 000 shares in issue, each share represents a proportional claim of R1 on the company, and owning 10 000 shares means owning 10% of the company, including 10% of any profits distributed and 10% of the votes.',
  },
  {
    question: 'Can I lose all my money in shares?',
    answer:
      'Yes. A share price can fall substantially and a company can fail entirely. In an insolvency, ordinary shareholders rank last among claimants and frequently recover nothing. This is why diversification, understanding what you own and never investing money you need soon are core principles rather than optional extras.',
  },
  {
    question: 'Is a R1 share cheaper than a R500 share?',
    answer:
      'No. Share price is a per-unit number and says nothing about value on its own. A company with 10 billion shares at R1 has a market capitalisation of R10 billion, while a company with 10 million shares at R100 has a market capitalisation of only R1 billion. The R1 share is the far larger company. Value is judged against earnings, assets, cash flow, debt and growth.',
  },
  {
    question: 'What is market capitalisation?',
    answer:
      'Market capitalisation is the total market value of a company ordinary shares. It is calculated as the current share price multiplied by the total number of shares in issue. It is the correct way to compare the size of companies, not the price of a single share.',
  },
  {
    question: 'Why did I not receive a dividend?',
    answer:
      'The most common reason is timing. To receive a dividend you must hold the share before the ex-dividend date, so that you are on the register at the record date. If you bought on or after the ex-date, the seller receives the dividend. Other reasons include the company declaring no dividend at all, or holding through a nominee where the payment is processed differently.',
  },
  {
    question: 'What is the difference between an ETF and a unit trust?',
    answer:
      'Both are pooled investment vehicles. An ETF is listed on an exchange and trades throughout the day at a market price, and usually tracks an index passively. A unit trust is priced once a day at net asset value and is often actively managed. The cost structures and the way you transact differ, and the underlying risks depend on what each fund holds.',
  },
  {
    question: 'What happens at an AGM?',
    answer:
      'An annual general meeting is where a company reports to its shareholders. Directors present audited results, shareholders appoint directors and auditors, vote on remuneration and other resolutions, and may ask the board questions directly. You can usually attend in person or appoint a proxy to vote on your behalf.',
  },
  {
    question: 'What is a rights offer?',
    answer:
      'A rights offer is an invitation to existing shareholders to buy additional new shares, usually in proportion to their existing holding and often at a discount to the market price. It raises capital for the company and increases the number of shares in issue, which dilutes the percentage ownership of anyone who does not participate.',
  },
  {
    question: 'What happens when a company delists?',
    answer:
      'The shares are removed from the exchange and can no longer be traded there. Depending on the circumstances, shareholders may have received cash through a takeover, or may continue to hold shares that have become illiquid and hard to value. Understanding the terms before any vote or deadline is essential.',
  },
  {
    question: 'How does compound interest work?',
    answer:
      'Compound interest is the process by which returns are added to the original amount, so that future returns are calculated on the enlarged total. R10 000 at 8% compounds to about R21 589 over ten years, compared with R18 000 using simple interest. The mathematics is certain, but no rate of return is guaranteed.',
  },
  {
    question: 'Do I need a lot of money to start investing?',
    answer:
      'Minimum amounts vary by provider and product, and some exchange traded funds and unit trusts accept small monthly contributions. Before the amount, the sequence matters: an emergency fund, an understanding of your objective, and money you will not need in the short term.',
  },
  {
    question: 'Is OwnWise Academy regulated financial advice?',
    answer:
      'No. OwnWise Academy provides financial education only. We do not recommend specific securities, tell you what to buy or sell, manage money, execute trades, or produce personalised financial plans. Where legal or tax rules are discussed, we explain the concepts and direct you to official current sources for the actual figures.',
  },
];

export const BEHAVIOUR_SCENARIOS = [
  {
    id: 'bs1',
    scenario: 'Everyone at work says Company X will triple next month.',
    options: ['Buy immediately', 'Research it first', 'Ignore it completely'],
    correctIndex: 1,
    explanation:
      'The correct instinct is to research, not to buy and not to dismiss. Before any decision you would want to read the latest results, understand what the business actually earns, check the debt, and identify why the price has not already moved if the information is genuine. A tip is a starting point for research, never a reason to transact.',
  },
  {
    id: 'bs2',
    scenario: 'A share you bought at R12 has fallen to R6 after a profit warning.',
    options: ['Buy more to lower your average without checking anything', 'Sell immediately in panic', 'Reassess whether the original reasons still hold'],
    correctIndex: 2,
    explanation:
      'Averaging down is only sensible if the business case has strengthened and you have checked it. Panic selling locks in a loss without a reason. The disciplined response is to re-read the announcement and decide whether your original thesis still applies. If it no longer applies, selling is reasonable. If it does, holding or buying more may be reasonable.',
  },
  {
    id: 'bs3',
    scenario: 'A promoter guarantees 25% per month, paid every Friday, "risk-free".',
    options: ['Invest a small amount to test it', 'Invest a large amount quickly before it closes', 'Do not invest and verify the provider independently'],
    correctIndex: 2,
    explanation:
      'A guaranteed high return is a hallmark of fraud. Testing with a small amount still funds the scheme and often produces early payouts that build false confidence, which is exactly how these operations work. Verify the licence independently with the regulator before sending any money.',
  },
  {
    id: 'bs4',
    scenario: 'Your portfolio has fallen 30% and the news is frightening.',
    options: ['Sell everything and sit in cash', 'Do nothing and stop looking', 'Review whether your reasons for holding still apply, and check your time horizon'],
    correctIndex: 2,
    explanation:
      'The right answer depends on facts, not feelings. If your time horizon is long and your reasons for holding are intact, a market decline is not itself a reason to act. If your horizon has changed or your thesis has broken, acting is appropriate. Panic selling and wilful blindness are both decisions made without evidence.',
  },
];

export const FAQS_ALL: FaqItem[] = uniqueFaqs([...FAQS, ...EXTRA_FAQS]);
