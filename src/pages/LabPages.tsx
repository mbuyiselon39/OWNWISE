import React, { useState } from 'react';
import {
  AlertTriangle,
  Info,
  Plus,
  Minus,
  Download,
} from 'lucide-react';
import { PageRoute } from '../types';
import { PageHeader } from './LearnPages';
import { FICTIONAL_COMPANY, LESSONS } from '../data/lessons';
import { COMPANY_ANALYSIS_TEMPLATE } from '../data/tools';

/* ================================================================== */
/* COMPANY ANALYSIS LAB                                                */
/* ================================================================== */
export const CompanyAnalysisPage: React.FC<{ onNavigate: (p: PageRoute) => void }> = ({ onNavigate }) => {
  const [values, setValues] = useState<Record<string, string>>({});
  const [template, setTemplate] = useState<string>('xyz');

  return (
    <div>
      <PageHeader
        eyebrow="Company Analysis"
        title="Analyse a share with me, then do it yourself."
        intro="A 28-field research template that ends in a written thesis and, more importantly, in the specific conditions that would make you change your mind. Work through it on our fictional example, then on any company you are researching."
      >
        <div className="mt-7 flex flex-wrap gap-2">
          {[
            { id: 'xyz', label: 'Example: XYZ Ltd (fictional)' },
            { id: 'zanele', label: 'Example: Zanele Logistics (fictional)' },
            { id: 'blank', label: 'Blank template for my own research' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => { setTemplate(t.id); setValues({}); }}
              aria-pressed={template === t.id}
              className={`px-4 py-2 rounded-full text-[12.5px] font-semibold transition-colors ${
                template === t.id ? 'bg-accent text-white' : 'bg-surface/[0.08] text-white/70 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </PageHeader>

      <section className="py-10 bg-surface">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-3">
            {COMPANY_ANALYSIS_TEMPLATE.map((row) => {
              const prompt = template === 'xyz'
                ? row.prompt
                : template === 'zanele'
                ? row.field.toLowerCase().includes('revenue') || row.field.toLowerCase().includes('profit') || row.field.toLowerCase().includes('cash')
                  ? 'See the Financial Statement Lab for the full three-year figures for this company.'
                  : row.prompt
                : row.prompt;

              return (
                <div key={row.field} className="bg-surface rounded-xl border border-rule p-5">
                  <label htmlFor={`ow-ca-${row.field}`} className="block text-[14px] font-bold text-ink mb-1.5">
                    {row.field}
                  </label>
                  <p className="text-[12px] text-muted mb-3 leading-relaxed">{prompt}</p>
                  <textarea
                    id={`ow-ca-${row.field}`}
                    rows={2}
                    value={values[row.field] ?? ''}
                    onChange={(e) => setValues({ ...values, [row.field]: e.target.value })}
                    placeholder="Write your answer here. It is fine to write 'I do not know yet' - that is often the most honest and most useful entry."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-rule focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/45 focus-visible:ring-offset-1 text-[13.5px]"
                  />
                </div>
              );
            })}

            <div className="p-5 rounded-xl bg-oxford text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 on-dark">
              <div>
                <h2 className="text-lg font-bold">Then the learner decides independently</h2>
                <p className="text-[13px] text-white/70 mt-1">
                  We never tell you whether to buy. The template exists so you can see your own reasoning
                  in writing and test it.
                </p>
              </div>
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent hover:bg-accent-strong text-white text-[13px] font-semibold transition-colors shrink-0"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                Print my research
              </button>
            </div>

            <p className="text-[11.5px] text-faint leading-relaxed">
              Your entries stay in this browser session only. We do not collect, store or transmit your
              research notes. This template is an educational tool and does not constitute investment
              research or advice.
            </p>
          </div>

          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-28 self-start">
            <div className="bg-surface rounded-2xl border border-rule p-6">
              <h2 className="text-[11px] font-mono-num uppercase tracking-wider text-muted mb-4">
                The two questions
              </h2>
              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-sage">
                  <p className="text-[14px] font-bold text-sage-ink">1. Is this a good company?</p>
                  <p className="text-[12.5px] text-sage-ink mt-1.5 leading-relaxed">
                    About the business: what it sells, whether it earns returns above its costs, whether
                    cash flows match profit, how much debt it carries.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-brass-tint">
                  <p className="text-[14px] font-bold text-brass-ink">2. Am I paying a sensible price?</p>
                  <p className="text-[12.5px] text-brass-ink mt-1.5 leading-relaxed">
                    About the price: P/E, price to book, EV/EBITDA, free cash flow yield, compared with
                    similar businesses and with its own history.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-tint">
                  <p className="text-[12.5px] text-slate-ink leading-relaxed">
                    <strong>These are different questions.</strong> A good company can be an unattractive
                    investment at an excessive price, and a mediocre business can be attractive at a low
                    enough price. Confusing the two is one of the most expensive errors in investing.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-surface rounded-2xl border border-rule p-6">
              <h2 className="text-[11px] font-mono-num uppercase tracking-wider text-muted mb-3">
                Fields completed
              </h2>
              <p className="text-3xl font-bold font-mono-num text-accent-strong">
                {Object.values(values).filter((v) => v.trim().length > 0).length}
                <span className="text-lg text-faint">/{COMPANY_ANALYSIS_TEMPLATE.length}</span>
              </p>
              <div className="mt-3 h-2 rounded-full bg-rule overflow-hidden">
                <div
                  className="h-full bg-accent transition-all"
                  style={{ width: `${(Object.values(values).filter((v) => v.trim().length > 0).length / COMPANY_ANALYSIS_TEMPLATE.length) * 100}%` }}
                />
              </div>
              <p className="text-[11.5px] text-faint mt-3 leading-relaxed">
                Field 24, missing information, is usually the most valuable section. If you cannot find
                it, that is a finding, not a failure.
              </p>
            </div>

            <div className="bg-oxford text-white rounded-2xl p-6 on-dark">
              <h2 className="text-[11px] font-mono-num uppercase tracking-wider text-accent mb-3">
                Learn the skills first
              </h2>
              <div className="space-y-2">
                {LESSONS.filter((l) => ['L4-market-cap-myth', 'L5-what-do-i-own'].includes(l.id)).map((l) => (
                  <button
                    key={l.id}
                    onClick={() => onNavigate('start-here')}
                    className="w-full text-left px-3.5 py-2.5 rounded-lg bg-surface/[0.06] hover:bg-surface/[0.12] transition-colors"
                  >
                    <span className="text-[13px] font-semibold">{l.title}</span>
                    <span className="block text-[11px] text-white/65 mt-0.5">{l.minutes} minutes</span>
                  </button>
                ))}
                <button onClick={() => onNavigate('financial-statements')} className="w-full text-left px-3.5 py-2.5 rounded-lg bg-accent hover:bg-accent-strong transition-colors">
                  <span className="text-[13px] font-semibold">Financial Statement Lab</span>
                  <span className="block text-[11px] text-white/70 mt-0.5">Analyse a company with real red flags</span>
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

/* ================================================================== */
/* FINANCIAL STATEMENTS LAB                                            */
/* ================================================================== */
export const FinancialStatementsPage: React.FC<{ onNavigate: (p: PageRoute) => void }> = ({ onNavigate }) => {
  const [statement, setStatement] = useState<'income' | 'balance' | 'cash'>('income');
  const [level, setLevel] = useState<'beginner' | 'advanced'>('beginner');
  const [showAnswers, setShowAnswers] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const data = statement === 'income'
    ? FICTIONAL_COMPANY.incomeStatement
    : statement === 'balance'
    ? FICTIONAL_COMPANY.balanceSheet
    : FICTIONAL_COMPANY.cashFlow;

  const columns = statement === 'balance'
    ? ['Year 3 only']
    : ['Year 1', 'Year 2', 'Year 3'];

  const explanations: Record<string, string> = {
    Revenue: 'The total amount earned from sales before any costs. Growth here is only good news if costs are not growing faster.',
    'Cost of sales': 'The direct costs of producing what was sold. Rising faster than revenue means margin pressure.',
    'Gross profit': 'Revenue minus cost of sales. The first real measure of pricing power and production efficiency.',
    'Operating expenses': 'Overheads such as salaries, rent, sales and administration. These often grow quietly.',
    'Operating profit': 'What the core business earns before finance costs and tax. The cleanest view of operating performance.',
    'Finance costs': 'Interest on borrowings. This more than doubled across three years while operating profit collapsed.',
    'Profit before tax': 'Operating profit minus finance costs. Watch the direction, not just the level.',
    Taxation: 'Income tax charged on profits. Zero in the loss year.',
    'Net profit': 'The bottom line attributable to shareholders. This turned negative in year 3.',
    'Property, plant and equipment': 'Physical assets at carrying value. Growing fast here while cash falls means heavy capital spending.',
    Goodwill: 'The premium paid in an acquisition above the fair value of identifiable assets. It can be impaired.',
    Inventories: 'Stock on hand. Rising inventory with flat sales can signal slowing demand.',
    Receivables: 'Money owed by customers. Growing faster than revenue suggests slower collection or looser credit terms.',
    'Cash and equivalents': 'The most liquid asset. This fell from R58m to R9m. In a business, that is the number that pays salaries.',
    'Total assets': 'Everything the business controls. Remember assets are funded by liabilities plus equity.',
    'Interest-bearing borrowings': 'Debt that must be repaid with interest. This rose every single year.',
    'Trade and other payables': 'Amounts owed to suppliers. Rising payables can be a sign of stress rather than efficiency.',
    Provisions: 'Estimated future obligations. Read the note to see what these relate to.',
    'Total liabilities': 'All claims against the business. Compare this to equity and to operating cash flow.',
    'Total equity': 'The residual belonging to shareholders. Assets minus liabilities.',
    'Cash generated by operations': 'The cash the business actually produced. Compare it closely to reported profit.',
    'Tax paid': 'Actual cash tax outflow, which can differ from the tax charge.',
    'Capital expenditure': 'Cash spent on equipment and facilities. Essential, but it must be funded by something.',
    'Free cash flow': 'Operating cash flow minus capex. This was negative in every year. This is the single most important line in the set.',
    'Net borrowings raised': 'New debt drawn down. When this funds negative free cash flow, debt rises by necessity.',
    'Dividends paid': 'Cash distributed to shareholders. Paid in every year, including the loss year, largely from borrowed money.',
  };

  return (
    <div>
      <PageHeader
        eyebrow="Financial Statements Lab"
        title="A company can report profit while running out of cash."
        intro="Three complete statements from one fictional company, with deliberate warning signs planted in them. Work through the income statement, balance sheet and cash-flow statement, then answer the questions. This is where the academy stops being a beginner blog and starts being genuinely useful."
      >
        <div className="mt-7 flex flex-wrap gap-2">
          {(['beginner', 'advanced'] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLevel(l)}
              aria-pressed={level === l}
              className={`px-4 py-2 rounded-full text-[12.5px] font-semibold capitalize transition-colors ${
                level === l ? 'bg-accent text-white' : 'bg-surface/[0.08] text-white/70 hover:text-white'
              }`}
            >
              {l} view
            </button>
          ))}
        </div>
      </PageHeader>

      <section className="py-10 bg-surface">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-6">
          {/* Fictional warning */}
          <div className="p-4 rounded-xl bg-brass-tint border-l-4 border-brass">
            <p className="text-[12.5px] text-brass-ink leading-relaxed">
              <strong>Fictional company.</strong> {FICTIONAL_COMPANY.note}
            </p>
          </div>

          {/* Statement tabs */}
          <div className="bg-surface rounded-2xl border border-rule overflow-hidden">
            <div className="flex border-b border-rule overflow-x-auto no-scrollbar" role="tablist" aria-label="Financial statements">
              {([
                ['income', 'Income Statement', 'Performance over a period'],
                ['balance', 'Balance Sheet', 'Position at a point in time'],
                ['cash', 'Cash-Flow Statement', 'Where the cash actually went'],
              ] as const).map(([id, label, sub]) => (
                <button
                  key={id}
                  role="tab"
                  aria-selected={statement === id}
                  onClick={() => setStatement(id)}
                  className={`flex-1 min-w-[200px] px-5 py-4 text-left transition-colors ${
                    statement === id ? 'bg-sage border-b-2 border-accent' : 'hover:bg-subtle'
                  }`}
                >
                  <span className={`block text-[14px] font-bold ${statement === id ? 'text-sage-ink' : 'text-ink'}`}>
                    {label}
                  </span>
                  <span className="block text-[11.5px] text-muted mt-0.5">{sub}</span>
                </button>
              ))}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-[13.5px]">
                <caption className="sr-only">{FICTIONAL_COMPANY.name} fictional statements</caption>
                <thead className="bg-subtle border-b border-rule">
                  <tr>
                    <th scope="col" className="text-left py-3 px-5 text-[11px] font-mono-num uppercase tracking-wider text-muted">
                      Line item (R millions)
                    </th>
                    {columns.map((c) => (
                      <th key={c} scope="col" className="text-right py-3 px-5 text-[11px] font-mono-num uppercase tracking-wider text-muted">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule">
                  {data.map((row: any) => {
                    const vals = statement === 'balance' ? [row.year3] : [row.year1, row.year2, row.year3];
                    const negative = vals.some((v: number) => v < 0);
                    return (
                      <tr key={row.line} className={row.bold ? 'bg-subtle font-bold' : 'hover:bg-subtle'}>
                        <th scope="row" className="text-left py-3 px-5 font-medium text-ink">
                          {row.line}
                          {level === 'advanced' && explanations[row.line] && (
                            <span className="block text-[11px] font-normal text-muted mt-1 max-w-md leading-relaxed">
                              {explanations[row.line]}
                            </span>
                          )}
                        </th>
                        {vals.map((v: number, i: number) => (
                          <td
                            key={i}
                            className={`text-right py-3 px-5 font-mono-num tabular-nums ${
                              negative ? 'text-burgundy' : 'text-ink'
                            } ${row.bold ? 'font-bold' : ''}`}
                          >
                            {v < 0 ? `(${Math.abs(v).toLocaleString('en-ZA')})` : v.toLocaleString('en-ZA')}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {level === 'beginner' && (
              <div className="p-5 bg-slate-tint border-t border-rule">
                <p className="text-[12.5px] text-slate-ink leading-relaxed flex items-start gap-2.5">
                  <Info className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Switch to the <strong>advanced view</strong> to see a plain-English explanation beside
                    every single line item, including the ones that should worry you.
                  </span>
                </p>
              </div>
            )}
          </div>

          {/* Red flags */}
          <div className="bg-surface rounded-2xl border border-rule p-6 sm:p-8">
            <h2 className="text-xl font-bold text-ink mb-2">Warning signs planted in these statements</h2>
            <p className="text-[13.5px] text-muted mb-5">
              Every one of these is visible in the tables above. None of them required inside information.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {FICTIONAL_COMPANY.redFlags.map((f) => (
                <div key={f} className="flex items-start gap-2.5 p-4 rounded-xl bg-rose border border-rose-ink/15">
                  <AlertTriangle className="w-4 h-4 text-burgundy shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-[13px] text-rose-ink leading-relaxed">{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Questions */}
          <div className="bg-surface rounded-2xl border border-rule p-6 sm:p-8">
            <h2 className="text-xl font-bold text-ink mb-1.5">Your turn</h2>
            <p className="text-[13.5px] text-muted mb-6">
              Answer using only the tables above. Then check the model answers.
            </p>
            <div className="space-y-4">
              {FICTIONAL_COMPANY.questions.map((q, i) => (
                <div key={q}>
                  <label htmlFor={`ow-fs-${i}`} className="block text-[14px] font-semibold text-ink mb-2">
                    {i + 1}. {q}
                  </label>
                  <textarea
                    id={`ow-fs-${i}`}
                    rows={2}
                    value={answers[q] ?? ''}
                    onChange={(e) => setAnswers({ ...answers, [q]: e.target.value })}
                    placeholder="Your answer"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-rule focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/45 focus-visible:ring-offset-1 text-[13.5px]"
                  />
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowAnswers(!showAnswers)}
              className="mt-5 px-5 py-2.5 rounded-full bg-oxford hover:bg-accent text-white text-[13px] font-semibold transition-colors on-dark"
            >
              {showAnswers ? 'Hide model answers' : 'Show model answers'}
            </button>

            {showAnswers && (
              <div className="mt-5 space-y-3 animate-fade-in">
                {[
                  { q: FICTIONAL_COMPANY.questions[0], a: 'Year 3. The company reported a net loss of R4m, driven by operating profit collapsing from R51m to R23m while finance costs rose to R27m.' },
                  { q: FICTIONAL_COMPANY.questions[1], a: 'Year 1. Free cash flow was already negative at R3m in the very first year shown, when the company still reported R30m of net profit.' },
                  { q: FICTIONAL_COMPANY.questions[2], a: 'Because accounting profit can coexist with cash depletion. The company reported R54m of combined profit across years 1 and 2 while generating negative free cash flow throughout, funding the gap with R95m of new borrowings. Companies fail from a lack of cash, not a lack of profit.' },
                  { q: FICTIONAL_COMPANY.questions[3], a: 'No. Free cash flow in year 3 was negative R52m, so the R6m dividend was paid out of borrowed money. Paying a dividend while free cash flow is deeply negative is a decision worth questioning at an AGM.' },
                  { q: FICTIONAL_COMPANY.questions[4], a: 'Interest-bearing borrowings of R284m against total equity of R132m gives a debt-to-equity ratio of approximately 2.15 times. That is a highly leveraged position, especially with operating profit falling.' },
                  { q: FICTIONAL_COMPANY.questions[5], a: 'Reasonable questions would include: why did operating expenses grow faster than revenue in every year; what is the maturity profile of the R284m of borrowings; is the capital expenditure programme generating returns; why was a dividend paid from borrowed money; and what is the auditor assessment of going concern.' },
                ].map((x, i) => (
                  <div key={i} className="p-4 rounded-xl bg-sage border-l-4 border-sage-ink">
                    <p className="text-[12px] font-bold text-sage-ink uppercase tracking-wide mb-1.5">{x.q}</p>
                    <p className="text-[13.5px] text-sage-ink leading-relaxed">{x.a}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="p-6 rounded-2xl bg-oxford text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 on-dark">
            <div>
              <h2 className="text-lg font-bold">Take this to the valuation school</h2>
              <p className="text-[13px] text-white/70 mt-1">
                Learn ROE, ROIC, interest cover, EV/EBITDA and free cash flow yield on this same company.
              </p>
            </div>
            <button onClick={() => onNavigate('courses')} className="px-5 py-3 rounded-full bg-accent hover:bg-accent-strong text-white text-sm font-semibold transition-colors shrink-0">
              Open Valuation school
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ================================================================== */
/* PORTFOLIO LAB                                                       */
/* ================================================================== */
const ASSET_CLASSES = [
  { key: 'cash', label: 'Cash and money market', colour: '#5C574C', traits: ['Lowest expected volatility', 'Lowest long-term growth potential', 'Highest liquidity', 'Inflation risk is the main threat'] },
  { key: 'bonds', label: 'Bonds', colour: '#33557F', traits: ['Income focused', 'Sensitive to interest rates', 'Credit and default risk', 'Lends rather than owns'] },
  { key: 'saEquity', label: 'South African equities', colour: '#2F5D46', traits: ['Ownership of listed companies', 'Highest expected volatility of the growth assets', 'Currency is rands', 'Individual company risk applies'] },
  { key: 'globalEquity', label: 'International equities', colour: '#C2A05A', traits: ['Offshore market exposure', 'Adds currency exposure', 'Reduces single-country concentration', 'Still equity risk'] },
  { key: 'property', label: 'Listed property (REITs)', colour: '#A8623F', traits: ['Distributions rather than dividends', 'Highly sensitive to interest rates', 'Tenant and occupancy risk', 'More liquid than physical property'] },
];

export const PortfolioLabPage: React.FC<{ onNavigate: (p: PageRoute) => void }> = ({ onNavigate }) => {
  const [alloc, setAlloc] = useState<Record<string, number>>({
    cash: 10, bonds: 20, saEquity: 40, globalEquity: 25, property: 5,
  });
  const [total, setTotal] = useState(100000);
  const [notes, setNotes] = useState('');

  const sum = Object.values(alloc).reduce((a, b) => a + b, 0);
  const growthPct = alloc.saEquity + alloc.globalEquity + alloc.property;
  const defensivePct = alloc.cash + alloc.bonds;

  const profiles = [
    { name: 'Conservative', test: growthPct <= 30, desc: 'Mostly defensive assets. Lower expected volatility, lower long-term growth potential.' },
    { name: 'Moderate', test: growthPct > 30 && growthPct <= 60, desc: 'A balance between growth and defensive assets.' },
    { name: 'Growth', test: growthPct > 60 && growthPct <= 85, desc: 'Mostly growth assets. Higher expected volatility, higher long-term growth potential.' },
    { name: 'Aggressive', test: growthPct > 85, desc: 'Almost entirely growth assets. Highest expected volatility and highest potential for loss.' },
  ];
  const matched = profiles.find((p) => p.test);

  return (
    <div>
      <PageHeader
        eyebrow="Portfolio Lab"
        title="Build a hypothetical portfolio and see what it actually contains."
        intro="Allocate a hypothetical amount across cash, bonds, South African equities, international equities and listed property. We show you the characteristics of that mix. We never present a specific allocation as suitable for you personally, because that would require a regulated advice process."
      />

      <section className="py-10 bg-surface">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Allocation controls */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-surface rounded-2xl border border-rule p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-ink">Your allocation</h2>
                <span
                  className={`px-3 py-1 rounded-full text-[12px] font-mono-num font-bold ${
                    sum === 100 ? 'bg-sage text-sage-ink' : 'bg-rose text-burgundy'
                  }`}
                >
                  {sum}%
                </span>
              </div>

              <div className="mb-5">
                <label htmlFor="ow-pl-total" className="block text-[12.5px] font-semibold text-ink mb-1.5">
                  Hypothetical total amount (R)
                </label>
                <input
                  id="ow-pl-total"
                  type="number"
                  min={0}
                  step={1000}
                  value={total}
                  onChange={(e) => setTotal(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-rule focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/45 focus-visible:ring-offset-1 font-mono-num text-[14px]"
                />
              </div>

              <div className="space-y-4">
                {ASSET_CLASSES.map((a) => (
                  <div key={a.key}>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor={`ow-pl-${a.key}`} className="text-[13px] font-semibold text-ink flex items-center gap-2">
                        <span className="w-3 h-3 rounded" style={{ backgroundColor: a.colour }} aria-hidden="true" />
                        {a.label}
                      </label>
                      <span className="font-mono-num text-[13px] text-muted">
                        {alloc[a.key]}% = {`R${((alloc[a.key] / 100) * total).toLocaleString('en-ZA', { maximumFractionDigits: 0 })}`}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setAlloc({ ...alloc, [a.key]: Math.max(0, alloc[a.key] - 5) })}
                        aria-label={`Decrease ${a.label}`}
                        className="w-8 h-8 rounded-lg border border-rule hover:border-accent flex items-center justify-center shrink-0"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <input
                        id={`ow-pl-${a.key}`}
                        type="range"
                        min={0}
                        max={100}
                        step={5}
                        value={alloc[a.key]}
                        onChange={(e) => setAlloc({ ...alloc, [a.key]: parseInt(e.target.value) })}
                        className="flex-1 accent-[var(--ow-accent)] cursor-pointer"
                      />
                      <button
                        onClick={() => setAlloc({ ...alloc, [a.key]: Math.min(100, alloc[a.key] + 5) })}
                        aria-label={`Increase ${a.label}`}
                        className="w-8 h-8 rounded-lg border border-rule hover:border-accent flex items-center justify-center shrink-0"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {sum !== 100 && (
                <p className="mt-4 p-3 rounded-lg bg-rose text-[12.5px] text-rose-ink flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  Your allocations total {sum}%. Adjust them to total exactly 100% to see the full picture.
                </p>
              )}
            </div>

            <div className="bg-surface rounded-2xl border border-rule p-6">
              <label htmlFor="ow-pl-notes" className="block text-[12.5px] font-semibold text-ink mb-2">
                Why did you choose this mix?
              </label>
              <textarea
                id="ow-pl-notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={'Write your reasoning. For example:\n\n- My goal is [what], needed by [when]\n- I could tolerate a fall of about [x]% without selling\n- I need [amount] accessible within 12 months'}
                className="w-full px-3.5 py-2.5 rounded-lg border border-rule focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/45 focus-visible:ring-offset-1 text-[13.5px]"
              />
              <p className="text-[11.5px] text-faint mt-2.5 leading-relaxed">
                Stays in this browser session only. We never collect your notes.
              </p>
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-7 space-y-5">
            <div className="bg-surface rounded-2xl border border-rule p-6 sm:p-8">
              <h2 className="text-lg font-bold text-ink mb-5">What this mix looks like</h2>

              <div className="flex h-12 rounded-xl overflow-hidden mb-3" role="img" aria-label="Portfolio allocation bar">
                {ASSET_CLASSES.filter((a) => alloc[a.key] > 0).map((a) => (
                  <div key={a.key} style={{ width: `${alloc[a.key]}%`, backgroundColor: a.colour }} title={`${a.label}: ${alloc[a.key]}%`} />
                ))}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                {ASSET_CLASSES.map((a) => (
                  <div key={a.key} className="p-3.5 rounded-xl bg-subtle border border-rule">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="w-3 h-3 rounded shrink-0" style={{ backgroundColor: a.colour }} aria-hidden="true" />
                      <span className="font-mono-num text-[15px] font-bold text-ink">{alloc[a.key]}%</span>
                    </div>
                    <div className="text-[11px] text-muted leading-snug">{a.label}</div>
                    <div className="text-[11px] font-mono-num text-faint mt-1">
                      R{((alloc[a.key] / 100) * total).toLocaleString('en-ZA', { maximumFractionDigits: 0 })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-xl bg-sage">
                  <p className="text-[11px] font-bold text-sage-ink uppercase tracking-wide">Growth assets</p>
                  <p className="text-2xl font-bold font-mono-num text-sage-ink mt-1">{growthPct}%</p>
                  <p className="text-[11.5px] text-sage-ink mt-1">Equities and listed property. Higher expected volatility and higher long-term growth potential.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-tint">
                  <p className="text-[11px] font-bold text-slate-ink uppercase tracking-wide">Defensive assets</p>
                  <p className="text-2xl font-bold font-mono-num text-slate-ink mt-1">{defensivePct}%</p>
                  <p className="text-[11.5px] text-slate-ink mt-1">Cash and bonds. Lower expected volatility, and exposed to inflation risk over long periods.</p>
                </div>
              </div>

              <div className="mt-4 p-4 rounded-xl bg-oxford text-white on-dark">
                <p className="text-[11px] font-mono-num uppercase tracking-wider text-accent mb-1.5">
                  Educational descriptor
                </p>
                <p className="text-lg font-bold">{matched ? matched.name : 'Adjust to total 100%'}</p>
                <p className="text-[12.5px] text-white/70 mt-1 leading-relaxed">{matched?.desc}</p>
                <p className="text-[11.5px] text-white/65 mt-3 leading-relaxed">
                  This label describes the mix you built. It is not a recommendation, not a risk
                  assessment of you, and not advice on what you should hold. Choosing an appropriate
                  allocation requires a regulated advice process that considers your full circumstances.
                </p>
              </div>
            </div>

            {/* Asset class traits */}
            <div className="bg-surface rounded-2xl border border-rule p-6 sm:p-8">
              <h2 className="text-lg font-bold text-ink mb-5">Characteristics of each asset class</h2>
              <div className="space-y-3">
                {ASSET_CLASSES.map((a) => (
                  <div key={a.key} className="p-4 rounded-xl border border-rule" style={{ borderLeft: `4px solid ${a.colour}` }}>
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <h3 className="text-[14.5px] font-bold text-ink">{a.label}</h3>
                      <span className="font-mono-num text-[12.5px] text-muted">{alloc[a.key]}% in your mix</span>
                    </div>
                    <ul className="space-y-1">
                      {a.traits.map((t) => (
                        <li key={t} className="text-[12.5px] text-ink-soft flex items-start gap-2">
                          <span className="text-accent-strong shrink-0" aria-hidden="true">&#9656;</span>
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="mt-5 p-4 rounded-xl bg-brass-tint text-[12.5px] text-brass-ink leading-relaxed">
                <strong>Remember:</strong> diversification reduces certain risks. It does not eliminate
                investment risk. A fully diversified portfolio can still fall substantially in value.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-oxford text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 on-dark">
              <div>
                <h2 className="text-lg font-bold">Practise with virtual money</h2>
                <p className="text-[13px] text-white/70 mt-1">
                  Build an actual simulated portfolio of fictional instruments and see how fees and
                  concentration play out.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <button onClick={() => onNavigate('practice')} className="px-5 py-3 rounded-full bg-accent hover:bg-accent-strong text-white text-sm font-semibold transition-colors">
                  Virtual portfolio
                </button>
                <button onClick={() => onNavigate('calculators')} className="px-5 py-3 rounded-full border border-white/25 hover:bg-surface/10 text-white text-sm font-semibold transition-colors">
                  Allocation calculator
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
