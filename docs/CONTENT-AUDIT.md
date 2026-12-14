# Content audit and expansion

**Audit date:** 4 November 2026
**Scope:** every lesson, school, glossary entry, FAQ, case study, tool description and policy page.

## 1. What the audit found

| Area | Before | Finding | Action |
|---|---|---|---|
| Schools declared | 17 | All 17 had module structures and topic lists | Retained, topics cross-checked |
| Lessons declared | 1,186 | Only 5 were written in full | 30 full lessons authored, covering every school |
| Written lessons | 5 | 11 schools had no written lesson at all | Now 30 full lessons across every school |
| Lesson depth | 7,092 words | Most schools had no teachable prose | Added objectives, explanations, worked calculations, risks, misconceptions and quizzes |
| Glossary | 36 entries | Far short of the coverage the curriculum implies | Now 121 published entries (131 declarations, 10 merged duplicates) |
| FAQs | 12 | Too few search-intent questions | Now 69, written as the questions readers actually type |
| Case studies | 5 | Adequate for launch | Retained, each with fact and illustration separated |
| Lesson URLs | 0 | Lessons lived only in a modal, so search engines could not index them | Every lesson now has a canonical URL and a standalone page |
| Policy pages | 1 combined page | Privacy, terms and accessibility were sections inside Legal | Now four separate, dedicated pages |
| Search | Modal only | No indexable results page or query URLs | Added `/search/?q=` with lessons, dictionary, FAQ and page results |
| Downloads | None | No downloadable or printable material | Six study packs plus per-lesson download, print, share and citation |
| Site index | None | No human-readable full index | Added `/site-index/` |
| 404 | None | Unknown paths resolved silently | Added a real 404 page with recovery links |

## 2. Lessons authored in this expansion

| Wing | Lesson | Level | Focus |
|---|---|---|---|
| II Instruments | What is an ETF, and what risk does it actually remove? | 2 | Structure, TER, index concentration, remaining risks |
| II Instruments | Unit trusts: units, mandates and the cost stack | 2 | NAV, active versus passive, full fee stack |
| II Instruments | Bonds: lending instead of owning | 2 | Coupon, yield, duration, credit risk |
| II Instruments | Property: rental yield and the leverage trap | 2 | Gross versus net yield, real costs, leverage |
| III Technical | Reading a price chart honestly | 3 | Bars, trend, levels, volume, limitations |
| V Trading | Position sizing and the arithmetic of recovery | 4 | Risk per trade, stops, cost drag |
| IV Fundamental | Profit is not cash: reading three statements | 5 | Reconciliation, working capital, red flags |
| IV Fundamental | Valuation: a good company and a good price | 5 | P/E, EV/EBITDA, DCF assumptions, sensitivity |
| VI Long-term | Dividends: declaration, ex-date, record date and the trap | 3 | Five dates, cover, sustainability |
| VI Long-term | South African tax concepts for investors | 4 | Structure only; figures dated and sourced |
| VI Long-term | Retirement: funds, preservation and drawdown | 4 | Fund types, sequence risk, annuities |
| IV/VII | Portfolio construction: allocation, correlation and fee drag | 4 | Risk capacity, correlation, cost arithmetic |
| VII Behaviour | FOMO, anchoring and loss aversion | 3 | Biases, decision rules, journal |
| VII Protection | How Ponzi schemes actually work | 1 | Mechanism, arithmetic, verification, reporting |
| V Trading | Leverage, derivatives and margin calls | 5 | Options, futures, CFDs, loss beyond deposit |
| VII Rights | How to attend an AGM intelligently | 5 | Resolutions, proxies, questions |
| I Foundations | Budget, emergency fund and the order of operations | 1 | Surplus, buffer, debt, sequencing |

Each lesson contains objectives, a "why this matters" statement, an explain-like-I-am-ten section, formal definitions, worked calculations with the formula shown, risks, misconceptions, a practical exercise, key takeaways, at least one quiz question with explanations for every option, a worksheet and a governance record.

## 3. Deliberate limitations, stated rather than hidden

- The catalogue declares 1,186 lessons at topic level. Twenty-two are written in full and are marked as such; the remainder are topic lists within their modules. The site index states this distinction openly rather than implying every topic is a finished lesson.
- No tax rate, threshold or exclusion is reproduced as a permanent rule. Tax lessons explain structure, state the jurisdiction and review date, and direct readers to SARS.
- No real market prices are used. The terminal and practice rooms use labelled fictional instruments.
- No performance claims appear anywhere, and no security is recommended.

## 4. Editorial checks applied to every new lesson

- South African English and rand examples
- Every technical term defined before use
- Calculations shown step by step with the formula
- Advantages and disadvantages, risks and limitations
- Common misconceptions and beginner mistakes
- At least one question the reader should ask
- A governance record: author, reviewer, approver, version, published date, last reviewed, next review, jurisdiction and sources
- No guarantee language, no urgency, no promotional framing

## 4(bis). Market infrastructure expansion (November 2026)

Eight further lessons were authored to cover the structures readers most often ask about:

| Lesson | School | Focus |
|---|---|---|
| The JSE: what an exchange actually does | Shares | Exchange function, markets, listing rules, price discovery |
| Strate, CSDPs and brokers | Shares | Depository, participant layer, custody, nominee, settlement |
| Money market and cash instruments | Bonds | Treasury bills, deposits, money market funds, real return |
| Contracts for difference | Alternatives | Payoff, margin, financing, provider risk, loss beyond deposit |
| Tax-free savings accounts and wrappers | Tax | Wrapper concept, limits, penalties, fair comparison |
| Stokvels, investment clubs and shared money | Financial planning | Constitutions, dual signatories, records, disputes |
| Employee share schemes and broad-based ownership | Financial planning | Structures, funding debt, documents, exit |
| Insurance, wills and estate basics | Financial planning | Cover types, executors, beneficiaries, records |

Three new shelves were added to Wing II (market structure, money market, CFDs) so these topics are discoverable from the wing page, not only beneath a topic list.

## 4(ter). Downloadable study materials

The downloads library at `/downloads/` generates six documents entirely in the browser:

1. Complete curriculum, including every wing, shelf, module and topic list.
2. Worksheet pack with all thirty printable worksheets.
3. Investment dictionary with every published entry and its formulas.
4. Formula sheet with every calculator formula and its assumptions.
5. Questions and answers handbook with every published FAQ.
6. Archive casebook with every case study and its disclaimers.

Every written lesson also carries download (Markdown), plain text, print or PDF, share and citation actions. Files are generated locally with no account, no email and no upload. Printing uses a dedicated print stylesheet with pagination guards.

## 4(quater). December 2026 integrity and coverage revision

A second audit pass looked for contradictions rather than gaps, on the principle that a
library which miscounts its own holdings cannot be trusted with anything else.

| Finding | Evidence | Resolution |
|---|---|---|
| Glossary repeated itself | 107 declarations but only 97 distinct terms: ten pairs such as `AGM` and `AGM (Annual General Meeting)` | Duplicates merged, retaining the fuller entry. `uniqueGlossary()` makes the guarantee explicit and CI asserts it |
| Four questions were asked twice | Duplicate FAQs across the two answer batches | `uniqueFaqs()` keeps the first answer |
| One formula carried the wrong sign | The HEPS entry described an impairment as adding to earnings | Corrected to show the non-cash charge being added back, with an arithmetically consistent example |
| The reference desk promised 19 calculators | 18 calculators existed, and the copy had drifted from the data | 2 new tools added (savings goal, debt payoff), and the engine now has a case for all 20. CI fails if a declared calculator has no calculation, or if copy spells out a count |
| Counts were typed by hand | "Nineteen tools", "107", and similar appeared in several components | Counts are now derived from the data at render time. CI fails on any spelled-out count |
| Glossary was thin on statement literacy and fund costs | Common terms such as revenue, working capital and goodwill were missing, and the existing entries were otherwise sound | 25 entries added, each cross-linked to a written lesson; the existing entries were reviewed and left unchanged |

Current holdings: **121 glossary terms, 65 questions, 30 written lessons and 20 calculator
specifications**, all counted at runtime rather than typed.

## 5. Remaining backlog

1. Write the remaining catalogued lessons, prioritising the highest-search-volume topics first.
2. Add worked examples to the unit trust and bond modules at the level already achieved for shares.
3. Expand the glossary beyond 200 entries, with cross-links into lesson paragraphs.
4. Add downloadable worksheets as printable PDFs.
5. Commission an independent subject-matter review of the tax and retirement lessons before paid launch.
