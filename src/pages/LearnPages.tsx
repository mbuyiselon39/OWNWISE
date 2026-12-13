import React, { useState, useMemo } from 'react';
import {
  ArrowRight,
  Search,
  Coins,
  TrendingUp,
  Layers,
  PieChart,
  Landmark,
  Building2,
  Sunset,
  Receipt,
  FileSpreadsheet,
  Calculator,
  LayoutGrid,
  Compass,
  Scale,
  Brain,
  ShieldAlert,
  Banknote,
  GitBranch,
  CheckCircle2,
  Filter,
  BookOpen,
} from 'lucide-react';
import { PageRoute, Lesson, School } from '../types';
import { SCHOOLS, LEVELS, TOTAL_LESSONS, COMPLETION_STATEMENT } from '../data/curriculum';
import { LESSONS, START_HERE_COURSE, FIRST_SHARE_STEPS, AGM_PLAYBOOK, LOSS_RECOVERY_ROWS, computeRecovery } from '../data/lessons';
import { GLOSSARY_ALL, GLOSSARY_LETTERS, FAQS_ALL, BEHAVIOUR_SCENARIOS, CASE_STUDIES } from '../data/glossary';

const ICONS: Record<string, React.ElementType> = {
  Coins, TrendingUp, Layers, PieChart, Landmark, Building2, Sunset, Receipt,
  FileSpreadsheet, Calculator, LayoutGrid, Compass, Scale, Brain, ShieldAlert, Banknote, GitBranch,
};

const LEVEL_COLOUR = { 1: '#2F5D46', 2: '#33557F', 3: '#C2A05A', 4: '#A8623F', 5: '#6E2B38' };

/* ================================================================== */
/* PAGE HEADER helper                                                  */
/* ================================================================== */
export const PageHeader: React.FC<{
  eyebrow: string;
  title: string;
  intro: string;
  children?: React.ReactNode;
}> = ({ eyebrow, title, intro, children }) => (
  <section className="bg-oxford text-white on-dark">
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <p className="text-[11px] font-mono-num uppercase tracking-[0.2em] text-accent font-semibold mb-3">
        {eyebrow}
      </p>
      <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.02em] leading-[1.1] max-w-4xl">{title}</h1>
      <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed max-w-3xl">{intro}</p>
      {children}
    </div>
  </section>
);

/* ================================================================== */
/* START HERE                                                          */
/* ================================================================== */
export const StartHerePage: React.FC<{
  onOpenLesson: (l: Lesson) => void;
  onOpenAssessment: () => void;
  onOpenFirstShare: () => void;
  onNavigate: (p: PageRoute) => void;
}> = ({ onOpenLesson, onOpenAssessment, onOpenFirstShare, onNavigate: _nav }) => {
  const [recoveryPct, setRecoveryPct] = useState(50);

  return (
    <div>
      <PageHeader
        eyebrow="Start Here"
        title="I know nothing about shares."
        intro="This is our most important course. It literally assumes the learner knows zero. Not one definition is taken for granted. Work through the five lessons in order and you will understand what a share is, what you own, and why nothing about it is guaranteed."
      >
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { v: '5', l: 'Core lessons' },
            { v: `${START_HERE_COURSE.minutes}`, l: 'Minutes of study' },
            { v: '12', l: 'Calculations shown' },
            { v: 'Free', l: 'Forever' },
          ].map((s) => (
            <div key={s.l} className="p-4 rounded-xl bg-surface/[0.06] border border-white/10">
              <div className="text-2xl font-bold font-mono-num text-accent">{s.v}</div>
              <div className="text-[11.5px] text-white/65 mt-0.5">{s.l}</div>
            </div>
          ))}
        </div>
      </PageHeader>

      {/* The five lessons */}
      <section className="py-14 bg-surface">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-4">
          {LESSONS.map((l, i) => (
            <button
              key={l.id}
              onClick={() => onOpenLesson(l)}
              className="w-full text-left group bg-surface rounded-2xl border border-rule hover:border-accent hover:shadow-lg transition-all p-6 sm:p-7 flex flex-col sm:flex-row gap-5"
            >
              <div className="shrink-0 flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2 sm:w-28">
                <span
                  className="w-12 h-12 rounded-xl flex items-center justify-center font-bold font-mono-num text-lg"
                  style={{ backgroundColor: LEVEL_COLOUR[l.level], color: '#0E1A2E' }}
                >
                  {i + 1}
                </span>
                <span className="text-[11px] font-mono-num text-faint">{l.minutes} min</span>
              </div>
              <div className="flex-1">
                <h2 className="text-xl sm:text-2xl font-bold text-ink group-hover:text-accent-strong transition-colors">
                  {l.title}
                </h2>
                <p className="text-sm text-ink-soft mt-2 leading-relaxed">{l.summary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {l.objectives.slice(0, 3).map((o) => (
                    <span key={o} className="text-[11px] px-2.5 py-1 rounded-full bg-subtle text-muted border border-rule">
                      {o}
                    </span>
                  ))}
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-accent shrink-0 self-center" aria-hidden="true" />
            </button>
          ))}
        </div>
      </section>

      {/* Compulsory risk module */}
      <section className="py-14 bg-surface border-y border-rule">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-8">
            <p className="text-[11px] font-mono-num uppercase tracking-[0.2em] text-burgundy font-semibold mb-3">
              Compulsory before advanced modules
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
              How you can lose money.
            </h2>
            <p className="mt-3 text-ink-soft leading-relaxed">
              We require this before anyone enters the advanced modules. Interactive lessons teach risk
              far better than definitions alone.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-rule overflow-hidden">
                <div className="bg-oxford text-white px-5 py-3.5 on-dark">
                  <p className="text-[11px] font-mono-num uppercase tracking-wider text-accent">
                    Interactive lesson
                  </p>
                  <p className="text-sm font-semibold mt-0.5">
                    You invested R10 000. The share fell {recoveryPct}%. What is your investment worth,
                    and what gain is needed to get back to R10 000?
                  </p>
                </div>
                <div className="p-6 bg-surface">
                  <label htmlFor="ow-loss" className="block text-xs font-semibold text-muted mb-2">
                    Percentage decline: <span className="text-burgundy font-mono-num">{recoveryPct}%</span>
                  </label>
                  <input
                    id="ow-loss"
                    type="range"
                    min={10}
                    max={90}
                    step={5}
                    value={recoveryPct}
                    onChange={(e) => setRecoveryPct(Number(e.target.value))}
                    className="w-full accent-[#6E2B38] cursor-pointer"
                  />
                  <div className="mt-5 grid grid-cols-3 gap-3">
                    <div className="p-4 rounded-xl bg-subtle border border-rule">
                      <div className="text-[11px] text-muted">Investment now worth</div>
                      <div className="text-xl font-bold font-mono-num text-ink mt-1">
                        R{(10000 * (1 - recoveryPct / 100)).toLocaleString('en-ZA', { maximumFractionDigits: 0 })}
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-rose border border-rose-ink/25">
                      <div className="text-[11px] text-burgundy">Money lost</div>
                      <div className="text-xl font-bold font-mono-num text-burgundy mt-1">
                        R{(10000 * recoveryPct / 100).toLocaleString('en-ZA', { maximumFractionDigits: 0 })}
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-oxford on-dark">
                      <div className="text-[11px] text-white/60">Gain needed to break even</div>
                      <div className="text-xl font-bold font-mono-num text-brass mt-1">
                        {computeRecovery(recoveryPct).toFixed(1)}%
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 overflow-x-auto rounded-2xl border border-rule">
                <table className="w-full text-sm">
                  <caption className="sr-only">Losses and the gains required to recover them</caption>
                  <thead className="bg-subtle text-[11px] font-mono-num uppercase tracking-wider text-muted">
                    <tr>
                      <th scope="col" className="text-left py-3 px-4">Loss</th>
                      <th scope="col" className="text-left py-3 px-4">R10 000 becomes</th>
                      <th scope="col" className="text-left py-3 px-4">Gain required</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rule">
                    {LOSS_RECOVERY_ROWS.map((r) => (
                      <tr key={r} className={recoveryPct === r ? 'bg-brass-tint' : ''}>
                        <td className="py-2.5 px-4 font-mono-num font-semibold text-burgundy">-{r}%</td>
                        <td className="py-2.5 px-4 font-mono-num text-ink-soft">
                          R{(10000 * (1 - r / 100)).toLocaleString('en-ZA', { maximumFractionDigits: 0 })}
                        </td>
                        <td className="py-2.5 px-4 font-mono-num font-bold text-ink">
                          +{computeRecovery(r).toFixed(2)}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-[12.5px] text-muted leading-relaxed">
                This is why avoiding permanent loss matters more than chasing large gains. The
                arithmetic of recovery becomes brutal very quickly. A 50% loss needs a 100% gain. A 90%
                loss needs a 900% gain.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="p-6 rounded-2xl bg-rose border-l-4 border-rose-ink">
                <h3 className="text-sm font-bold text-rose-ink uppercase tracking-wide mb-3.5">
                  The ways people lose money
                </h3>
                <ul className="space-y-1.5 text-[13px] text-rose-ink">
                  {[
                    'Share-price declines', 'Company failure', 'Insolvency', 'Dividend cuts',
                    'Excessive company debt', 'Dilution', 'Rights issues', 'Poor management',
                    'Fraud', 'Economic recessions', 'Currency risk', 'Commodity-price risk',
                    'Concentration risk', 'Political and regulatory risk', 'Liquidity risk',
                    'Delisting', 'Emotional investing', 'Following social-media tips',
                    'Pump-and-dump schemes', 'Buying because shares look cheap', 'Fear of missing out',
                  ].map((x) => (
                    <li key={x} className="flex items-start gap-2">
                      <span className="text-burgundy font-bold" aria-hidden="true">&#9656;</span>
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* First share journey */}
      <section className="py-14 bg-surface">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-8">
            <p className="text-[11px] font-mono-num uppercase tracking-[0.2em] text-accent-strong font-semibold mb-3">
              The journey
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
              How to buy your first share.
            </h2>
            <p className="mt-3 text-ink-soft leading-relaxed">
              Ten steps, without directing you toward any particular investment or provider.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FIRST_SHARE_STEPS.map((s) => (
              <div key={s.step} className="p-5 rounded-2xl bg-surface border border-rule flex gap-4">
                <span className="w-8 h-8 rounded-lg bg-oxford text-white font-mono-num text-xs flex items-center justify-center shrink-0 on-dark">
                  {s.step}
                </span>
                <div>
                  <h3 className="font-bold text-[15px] text-ink">{s.title}</h3>
                  <p className="text-[13px] text-ink-soft mt-1.5 leading-relaxed">{s.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={onOpenFirstShare} className="px-5 py-3 rounded-full bg-oxford hover:bg-accent text-white text-sm font-semibold transition-colors on-dark">
              Open the full walkthrough
            </button>
            <button onClick={onOpenAssessment} className="px-5 py-3 rounded-full bg-surface border border-rule hover:border-accent text-ink text-sm font-semibold transition-colors">
              Take the beginner assessment
            </button>
          </div>
        </div>
      </section>

      {/* Behavioural scenarios */}
      <section className="py-14 bg-surface border-t border-rule">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <p className="text-[11px] font-mono-num uppercase tracking-[0.2em] text-accent-strong font-semibold mb-3">
              Practice deciding
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-ink">
              What would you do?
            </h2>
            <p className="mt-2 text-ink-soft">Choose an option, then read why.</p>
          </div>
          <BehaviourScenarios />
        </div>
      </section>
    </div>
  );
};

/* ------------------------------------------------------------------ */
export const BehaviourScenarios: React.FC = () => {
  const [choices, setChoices] = useState<Record<string, number>>({});
  return (
    <div className="space-y-5">
      {BEHAVIOUR_SCENARIOS.map((s) => (
        <div key={s.id} className="p-5 rounded-2xl bg-subtle border border-rule">
          <p className="font-semibold text-[15px] text-ink mb-3.5">{s.scenario}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {s.options.map((o, oi) => (
              <button
                key={o}
                onClick={() => setChoices({ ...choices, [s.id]: oi })}
                aria-pressed={choices[s.id] === oi}
                className={`px-4 py-2.5 rounded-lg border text-[13px] font-medium text-left transition-all ${
                  choices[s.id] === oi
                    ? oi === s.correctIndex
                      ? 'bg-sage border-sage-ink text-sage-ink'
                      : 'bg-rose border-rose-ink text-rose-ink'
                    : 'bg-surface border-rule text-ink-soft hover:border-accent'
                }`}
              >
                {o}
              </button>
            ))}
          </div>
          {choices[s.id] !== undefined && (
            <div className="mt-4 animate-fade-in">
              <div className={`p-4 rounded-lg border-l-4 ${
                choices[s.id] === s.correctIndex
                  ? 'bg-sage border-sage-ink'
                  : 'bg-brass-tint border-brass'
              }`}>
                <p className={`text-[11px] font-bold uppercase tracking-wide mb-1.5 ${
                  choices[s.id] === s.correctIndex ? 'text-sage-ink' : 'text-brass-ink'
                }`}>
                  {choices[s.id] === s.correctIndex ? 'That is the disciplined answer' : 'Here is what to investigate first'}
                </p>
                <p className="text-sm text-ink-soft leading-relaxed">{s.explanation}</p>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

/* ================================================================== */
/* LEARNING PATHS                                                      */
/* ================================================================== */
export const LearningPathsPage: React.FC<{
  onNavigate: (p: PageRoute) => void;
  onOpenLesson: (l: Lesson) => void;
}> = ({ onNavigate, onOpenLesson }) => (
  <div>
    <PageHeader
      eyebrow="Learning Paths"
      title="Five levels. One continuous path from beginner to informed investor."
      intro="We do not dump hundreds of articles on beginners. Progression is deliberate: lessons, then examples, then a quiz, then a simulation, then an assessment, then a badge."
    />

    <section className="py-14 bg-surface">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-8">
        {LEVELS.map((l) => {
          const schools = SCHOOLS.filter((s) => s.level === l.level);
          const lessons = schools.reduce((a, s) => a + s.lessonCount, 0);
          return (
            <article key={l.level} className="bg-surface rounded-3xl border border-rule overflow-hidden">
              <div className="p-6 sm:p-8 border-l-4" style={{ borderLeftColor: l.colour }}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-mono-num uppercase tracking-[0.18em] font-semibold" style={{ color: l.colour }}>
                      Level {l.level} - {l.badge}
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink mt-1.5">
                      {l.name}
                    </h2>
                    <p className="text-sm text-muted italic mt-2 max-w-2xl">&ldquo;{l.statement}&rdquo;</p>
                  </div>
                  <div className="shrink-0 flex gap-3">
                    <div className="px-4 py-3 rounded-xl bg-subtle border border-rule text-center">
                      <div className="text-xl font-bold font-mono-num" style={{ color: l.colour }}>{schools.length}</div>
                      <div className="text-[10.5px] text-muted">Schools</div>
                    </div>
                    <div className="px-4 py-3 rounded-xl bg-subtle border border-rule text-center">
                      <div className="text-xl font-bold font-mono-num" style={{ color: l.colour }}>{lessons}</div>
                      <div className="text-[10.5px] text-muted">Lessons</div>
                    </div>
                  </div>
                </div>
                <div className="mt-5 p-4 rounded-xl bg-slate-tint">
                  <p className="text-[11px] font-bold text-slate-ink uppercase tracking-wide mb-1">
                    Outcome
                  </p>
                  <p className="text-sm text-slate-ink leading-relaxed">{l.outcome}</p>
                </div>
              </div>

              <div className="px-6 sm:px-8 pb-7 border-t border-rule pt-6">
                <p className="text-[11px] font-mono-num uppercase tracking-wider text-muted mb-3">
                  Schools in this level
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {schools.map((s) => {
                    const Icon = ICONS[s.icon] ?? BookOpen;
                    return (
                      <button
                        key={s.id}
                        onClick={() => onNavigate('courses')}
                        className="text-left p-4 rounded-xl bg-subtle hover:bg-sage/40 border border-rule hover:border-accent transition-all group"
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon className="w-4 h-4 text-accent-strong" aria-hidden="true" />
                          <span className="text-[14px] font-bold text-ink group-hover:text-accent-strong transition-colors">
                            {s.name}
                          </span>
                        </div>
                        <p className="text-[11.5px] text-muted mt-1.5 line-clamp-2 leading-relaxed">{s.tagline}</p>
                        <p className="text-[10.5px] font-mono-num text-faint mt-2">{s.lessonCount} lessons</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </article>
          );
        })}

        {/* Progression model */}
        <div className="p-6 sm:p-8 rounded-3xl bg-oxford text-white on-dark">
          <h2 className="text-2xl font-bold tracking-tight mb-5">How each level works</h2>
          <div className="flex flex-wrap items-center gap-2.5">
            {['Lessons', 'Examples', 'Quiz', 'Simulation', 'Assessment', 'Certificate'].map((s, i, arr) => (
              <React.Fragment key={s}>
                <span className="px-4 py-2 rounded-full bg-accent/15 border border-accent/35 text-[12.5px] font-semibold">
                  {s}
                </span>
                {i < arr.length - 1 && <ArrowRight className="w-4 h-4 text-accent" aria-hidden="true" />}
              </React.Fragment>
            ))}
          </div>
          <p className="mt-6 text-sm text-white/70 leading-relaxed max-w-3xl">
            {COMPLETION_STATEMENT} We never describe a learner as a financial adviser, expert or
            professional analyst merely for completing a course, and we issue no qualification that
            implies regulated professional competence.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => onOpenLesson(LESSONS[0])}
              className="px-5 py-3 rounded-full bg-accent hover:bg-accent-strong text-white text-sm font-semibold transition-colors"
            >
              Begin Level 1 now
            </button>
            <button
              onClick={() => onNavigate('courses')}
              className="px-5 py-3 rounded-full border border-white/25 hover:bg-surface/10 text-white text-sm font-semibold transition-colors"
            >
              Browse all {TOTAL_LESSONS} lessons
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
);

/* ================================================================== */
/* COURSES                                                             */
/* ================================================================== */
export const CoursesPage: React.FC<{ onNavigate: (p: PageRoute) => void }> = ({ onNavigate }) => {
  const [levelFilter, setLevelFilter] = useState<number | 'all'>('all');
  const [query, setQuery] = useState('');
  const [openSchool, setOpenSchool] = useState<string | null>('shares');

  const filtered = useMemo(
    () =>
      SCHOOLS.filter((s) => {
        if (levelFilter !== 'all' && s.level !== levelFilter) return false;
        const t = query.trim().toLowerCase();
        if (t && !s.name.toLowerCase().includes(t) && !s.tagline.toLowerCase().includes(t) &&
            !s.description.toLowerCase().includes(t) && !s.topics.some((x) => x.toLowerCase().includes(t))) {
          return false;
        }
        return true;
      }),
    [levelFilter, query]
  );

  return (
    <div>
      <PageHeader
        eyebrow="All Courses"
        title="Seventeen schools covering the entire investment landscape."
        intro="From money fundamentals, shares and ETFs through to financial statements, valuation, shareholder rights, corporate actions, investor psychology and alternatives. Click any school to see its full module structure and topic list."
      >
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-faint absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <label htmlFor="ow-course-search" className="sr-only">Search schools and topics</label>
            <input
              id="ow-course-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search a topic, e.g. rights offer, HEPS, REIT, duration"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface/[0.08] border border-white/20 text-sm text-white placeholder:text-white/65 focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/45 focus-visible:ring-offset-1"
            />
          </div>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by level">
            <button
              onClick={() => setLevelFilter('all')}
              className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold transition-colors ${
                levelFilter === 'all' ? 'bg-accent text-white' : 'bg-surface/[0.08] text-white/70 hover:text-white'
              }`}
            >
              All levels
            </button>
            {LEVELS.map((l) => (
              <button
                key={l.level}
                onClick={() => setLevelFilter(l.level)}
                className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold transition-colors ${
                  levelFilter === l.level ? 'text-white' : 'bg-surface/[0.08] text-white/70 hover:text-white'
                }`}
                style={levelFilter === l.level ? { backgroundColor: l.colour } : undefined}
              >
                Level {l.level}
              </button>
            ))}
          </div>
        </div>
      </PageHeader>

      <section className="py-12 bg-surface">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-4">
          {filtered.map((s) => (
            <SchoolCard
              key={s.id}
              school={s}
              open={openSchool === s.id}
              onToggle={() => setOpenSchool(openSchool === s.id ? null : s.id)}
              onNavigate={onNavigate}
            />
          ))}

          {filtered.length === 0 && (
            <div className="bg-surface rounded-2xl border border-rule p-12 text-center">
              <Filter className="w-8 h-8 text-faint mx-auto mb-3" aria-hidden="true" />
              <p className="text-sm text-muted">
                No school matches &ldquo;{query}&rdquo; at Level {levelFilter}.
              </p>
              <button
                onClick={() => { setQuery(''); setLevelFilter('all'); }}
                className="mt-3 text-sm font-bold text-accent-strong underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

const SchoolCard: React.FC<{
  school: School;
  open: boolean;
  onToggle: () => void;
  onNavigate: (p: PageRoute) => void;
}> = ({ school, open, onToggle, onNavigate }) => {
  const Icon = ICONS[school.icon] ?? BookOpen;
  const colour = LEVEL_COLOUR[school.level];

  return (
    <article className="bg-surface rounded-2xl border border-rule overflow-hidden">
      <button onClick={onToggle} aria-expanded={open} className="w-full text-left p-5 sm:p-6 hover:bg-subtle transition-colors">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex items-center gap-3.5 flex-1">
            <span
              className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: `${colour}22` }}
            >
              <Icon className="w-5 h-5" style={{ color: colour }} aria-hidden="true" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10.5px] font-mono-num uppercase tracking-wider px-2 py-0.5 rounded text-white" style={{ backgroundColor: colour }}>
                  Level {school.level}
                </span>
                {school.free ? (
                  <span className="text-[10.5px] font-mono-num uppercase tracking-wider px-2 py-0.5 rounded bg-sage text-sage-ink font-bold">
                    Free
                  </span>
                ) : (
                  <span className="text-[10.5px] font-mono-num uppercase tracking-wider px-2 py-0.5 rounded bg-brass-tint text-brass-ink font-bold">
                    Premium
                  </span>
                )}
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-ink mt-1">{school.name}</h2>
            </div>
          </div>
          <div className="flex items-center gap-4 sm:gap-6 shrink-0">
            <div className="text-center">
              <div className="text-lg font-bold font-mono-num text-ink">{school.lessonCount}</div>
              <div className="text-[10.5px] text-muted">lessons</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold font-mono-num text-ink">{school.modules.length}</div>
              <div className="text-[10.5px] text-muted">modules</div>
            </div>
            <span className="text-accent-strong text-2xl leading-none" aria-hidden="true">{open ? '\u2212' : '+'}</span>
          </div>
        </div>
      </button>

      {open && (
        <div className="px-5 sm:px-6 pb-6 border-t border-rule pt-5 animate-fade-in">
          <p className="text-sm text-ink-soft leading-relaxed mb-5 max-w-4xl">{school.description}</p>

          {school.compulsoryLesson && (
            <div className="mb-5 p-4 rounded-xl bg-brass-tint border-l-4 border-brass">
              <p className="text-[11px] font-bold text-brass-ink uppercase tracking-wide mb-1">
                Compulsory lesson
              </p>
              <p className="text-sm font-semibold text-brass-ink">{school.compulsoryLesson}</p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5">
              <h3 className="text-[11px] font-mono-num uppercase tracking-wider text-muted mb-3">
                Module structure
              </h3>
              <div className="space-y-2">
                {school.modules.map((m) => (
                  <div key={m.id} className="p-3.5 rounded-xl bg-subtle border border-rule">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13.5px] font-bold text-ink">{m.title}</span>
                      <span className="text-[10.5px] font-mono-num text-faint shrink-0">{m.lessonCount}</span>
                    </div>
                    <p className="text-[11.5px] text-muted mt-1 leading-relaxed">{m.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <h3 className="text-[11px] font-mono-num uppercase tracking-wider text-muted mb-3">
                Full topic list ({school.topics.length})
              </h3>
              <div className="flex flex-wrap gap-1.5 max-h-64 overflow-y-auto p-1">
                {school.topics.map((t) => (
                  <span key={t} className="text-[11.5px] px-2.5 py-1 rounded-full bg-subtle border border-rule text-ink-soft">
                    {t}
                  </span>
                ))}
              </div>
              <button
                onClick={() => onNavigate(school.level === 1 ? 'start-here' : 'learning-paths')}
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-oxford hover:bg-accent text-white text-[13px] font-semibold transition-colors on-dark"
              >
                Start this school <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </article>
  );
};

/* ================================================================== */
/* GLOSSARY                                                            */
/* ================================================================== */
export const GlossaryPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [letter, setLetter] = useState<string | null>(null);

  const results = useMemo(() => {
    const t = query.trim().toLowerCase();
    return GLOSSARY_ALL.filter((g) => {
      if (letter && g.letter !== letter) return false;
      if (t && !g.term.toLowerCase().includes(t) && !g.simple.toLowerCase().includes(t) &&
          !g.detailed.toLowerCase().includes(t)) return false;
      return true;
    });
  }, [query, letter]);

  return (
    <div>
      <PageHeader
        eyebrow="Investment Dictionary"
        title="Translate financial jargon into everyday language."
        intro="Every entry gives you a simple definition, a detailed definition, a worked example, the formula where one exists, why it matters, the common beginner mistake, and related terms."
      >
        <div className="mt-8 max-w-xl">
          <div className="relative">
            <Search className="w-4 h-4 text-white/65 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <label htmlFor="ow-glossary-search" className="sr-only">Search the dictionary</label>
            <input
              id="ow-glossary-search"
              type="search"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setLetter(null); }}
              placeholder="Search for a term, e.g. ex-dividend date, CSDP, dilution"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-surface/[0.08] border border-white/20 text-sm text-white placeholder:text-white/65 focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/45 focus-visible:ring-offset-1"
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-1">
          <button
            onClick={() => setLetter(null)}
            className={`w-8 h-8 rounded-lg text-[12px] font-mono-num font-semibold transition-colors ${
              !letter ? 'bg-accent text-white' : 'bg-surface/[0.08] text-white/60 hover:text-white'
            }`}
          >
            All
          </button>
          {GLOSSARY_LETTERS.map((L) => {
            const has = GLOSSARY_ALL.some((g) => g.letter === L);
            return (
              <button
                key={L}
                disabled={!has}
                onClick={() => { setLetter(L); setQuery(''); }}
                aria-pressed={letter === L}
                className={`w-8 h-8 rounded-lg text-[12px] font-mono-num font-semibold transition-colors ${
                  letter === L ? 'bg-accent text-white'
                    : has ? 'bg-surface/[0.08] text-white/70 hover:text-white hover:bg-surface/[0.16]'
                    : 'bg-surface/[0.03] text-white/65 cursor-not-allowed'
                }`}
              >
                {L}
              </button>
            );
          })}
        </div>
      </PageHeader>

      <section className="py-12 bg-surface">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <p className="text-[12.5px] font-mono-num text-muted mb-5">
            Showing {results.length} of {GLOSSARY_ALL.length} entries
          </p>

          <div className="space-y-4">
            {results.map((g) => (
              <article key={g.term} className="bg-surface rounded-2xl border border-rule p-6">
                <div className="flex flex-wrap items-center gap-2.5 mb-3">
                  <h2 className="text-xl font-bold text-ink">{g.term}</h2>
                  <span className="text-[10.5px] font-mono-num uppercase px-2 py-0.5 rounded-full bg-sage text-sage-ink font-bold">
                    {g.letter}
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  <div className="space-y-4">
                    <div>
                      <p className="text-[10.5px] font-mono-num uppercase tracking-wider text-accent-strong font-bold mb-1">
                        Simple definition
                      </p>
                      <p className="text-[14.5px] text-ink-soft leading-relaxed">{g.simple}</p>
                    </div>
                    <div>
                      <p className="text-[10.5px] font-mono-num uppercase tracking-wider text-accent-strong font-bold mb-1">
                        Example
                      </p>
                      <p className="text-[13.5px] text-ink-soft leading-relaxed">{g.example}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-[10.5px] font-mono-num uppercase tracking-wider text-muted font-bold mb-1">
                        Detailed definition
                      </p>
                      <p className="text-[13.5px] text-ink-soft leading-relaxed">{g.detailed}</p>
                    </div>
                    {g.formula && (
                      <div className="p-3 rounded-lg bg-oxford text-brass font-mono-num text-[12.5px] overflow-x-auto on-dark">
                        {g.formula}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-slate-tint">
                    <p className="text-[10.5px] font-bold text-slate-ink uppercase tracking-wide mb-1">Why it matters</p>
                    <p className="text-[13px] text-slate-ink leading-relaxed">{g.whyItMatters}</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-brass-tint">
                    <p className="text-[10.5px] font-bold text-brass-ink uppercase tracking-wide mb-1">Common mistake</p>
                    <p className="text-[13px] text-brass-ink leading-relaxed">{g.commonMistake}</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="text-[10.5px] font-mono-num uppercase tracking-wider text-faint">Related:</span>
                  {g.related.map((r) => (
                    <span key={r} className="text-[11.5px] px-2.5 py-1 rounded-full bg-subtle border border-rule text-muted">
                      {r}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {results.length === 0 && (
            <div className="bg-surface rounded-2xl border border-rule p-12 text-center">
              <p className="text-sm text-muted">No entry matches &ldquo;{query}&rdquo;.</p>
              <p className="text-xs text-faint mt-2">
                The dictionary grows continuously. Try a broader term such as &ldquo;share&rdquo; or
                &ldquo;dividend&rdquo;.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

/* ================================================================== */
/* CASE STUDIES                                                        */
/* ================================================================== */
export const CaseStudiesPage: React.FC<{ onNavigate: (p: PageRoute) => void }> = ({ onNavigate }) => {
  const [open, setOpen] = useState<string | null>(CASE_STUDIES[0].id);

  return (
    <div>
      <PageHeader
        eyebrow="Case Studies"
        title="Real structures, fictional numbers, honest lessons."
        intro="We use only lawfully available public information and clearly labelled hypothetical illustrations. Where a structure such as an employee ownership scheme is examined, we explain the mechanism rather than commenting on any named company."
      />

      <section className="py-12 bg-surface">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 space-y-4">
          {CASE_STUDIES.map((cs: any) => (
            <article key={cs.id} className="bg-surface rounded-2xl border border-rule overflow-hidden">
              <button
                onClick={() => setOpen(open === cs.id ? null : cs.id)}
                aria-expanded={open === cs.id}
                className="w-full text-left p-6 hover:bg-subtle transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="text-[10.5px] font-mono-num uppercase tracking-wider px-2.5 py-1 rounded-full bg-oxford text-white font-bold on-dark">
                        {cs.category}
                      </span>
                      <span className="text-[10.5px] font-mono-num uppercase tracking-wider px-2.5 py-1 rounded-full bg-subtle text-muted font-bold">
                        Level {cs.level}
                      </span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-ink leading-tight">{cs.title}</h2>
                    <p className="text-sm text-ink-soft mt-2 leading-relaxed">{cs.teachingPoint}</p>
                  </div>
                  <span className="text-3xl text-accent-strong leading-none shrink-0" aria-hidden="true">
                    {open === cs.id ? '\u2212' : '+'}
                  </span>
                </div>
              </button>

              {open === cs.id && (
                <div className="px-6 pb-6 border-t border-rule pt-6 space-y-6 animate-fade-in">
                  <div className="space-y-3">
                    {cs.story.map((p: string, i: number) => (
                      <p key={i} className="text-[14.5px] text-ink-soft leading-relaxed">{p}</p>
                    ))}
                  </div>

                  <div>
                    <h3 className="text-[11px] font-mono-num uppercase tracking-wider text-muted mb-3">
                      Step-by-step walkthrough
                    </h3>
                    <div className="space-y-2">
                      {cs.walkThrough.map((w: any) => (
                        <div key={w.step} className="p-4 rounded-xl bg-subtle border border-rule">
                          <p className="text-[13.5px] font-bold text-ink">{w.step}</p>
                          <p className="text-[13px] text-ink-soft mt-1.5 leading-relaxed">{w.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-4 rounded-xl bg-sage border-l-4 border-sage-ink">
                      <p className="text-[10.5px] font-bold text-sage-ink uppercase tracking-wide mb-1.5">Historical fact</p>
                      <p className="text-[13px] text-sage-ink leading-relaxed">{cs.factsVsIllustrations.fact}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-brass-tint border-l-4 border-brass">
                      <p className="text-[10.5px] font-bold text-brass-ink uppercase tracking-wide mb-1.5">Hypothetical illustration</p>
                      <p className="text-[13px] text-brass-ink leading-relaxed">{cs.factsVsIllustrations.illustration}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-[11px] font-mono-num uppercase tracking-wider text-muted mb-3">
                      Questions this case teaches you to ask
                    </h3>
                    <ul className="space-y-2">
                      {cs.questionsToAsk.map((q: string) => (
                        <li key={q} className="flex items-start gap-2.5 text-[13.5px] text-ink-soft">
                          <CheckCircle2 className="w-4 h-4 mt-0.5 text-accent-strong shrink-0" aria-hidden="true" />
                          <span>{q}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="text-[11.5px] text-faint bg-subtle rounded-lg p-3.5 leading-relaxed">
                    <strong>Note:</strong> {cs.disclaimer}
                  </p>
                </div>
              )}
            </article>
          ))}

          <div className="p-6 rounded-2xl bg-oxford text-white on-dark">
            <h2 className="text-lg font-bold mb-2">Continue to the labs</h2>
            <p className="text-sm text-white/70 mb-4">
              Apply these lessons on fictional companies with real red flags.
            </p>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => onNavigate('financial-statements')} className="px-4 py-2.5 rounded-full bg-accent hover:bg-accent-strong text-white text-[13px] font-semibold transition-colors">
                Financial Statement Lab
              </button>
              <button onClick={() => onNavigate('agm-school')} className="px-4 py-2.5 rounded-full border border-white/25 hover:bg-surface/10 text-white text-[13px] font-semibold transition-colors">
                Mock AGM
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ================================================================== */
/* AGM SCHOOL                                                          */
/* ================================================================== */
export const AgmSchoolPage: React.FC<{ onNavigate: (p: PageRoute) => void }> = ({ onNavigate }) => {
  const [stage, setStage] = useState<'before' | 'during' | 'after'>('before');
  const [vote, setVote] = useState<Record<string, string>>({});

  const resolutions = [
    {
      id: 'r1',
      title: 'Ordinary resolution: re-election of a non-executive director who has served 12 years',
      neutral:
        'Long tenure can bring deep institutional knowledge. It can also reduce board independence. Consider what the board says about succession planning and how the director contributed to oversight during the period under review.',
    },
    {
      id: 'r2',
      title: 'Non-binding advisory resolution: adoption of the remuneration implementation report',
      neutral:
        'This asks shareholders to indicate whether they support what was actually paid. Read the link between performance and pay, including any discretionary adjustments, and compare awarded outcomes with reported profits and cash flow.',
    },
    {
      id: 'r3',
      title: 'Special resolution: general authority to issue shares for cash',
      neutral:
        'This grants the board standing authority to issue shares without returning to shareholders each time. It provides flexibility for opportunistic capital raising. It also creates the possibility of dilution. Consider the limits proposed and the circumstances in which they would be used.',
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="AGM School"
        title="You are not just buying a number on a screen."
        intro="An annual general meeting is where ownership becomes real. Learn what happens, how to prepare, what to ask, how proxy voting works and how to think about each type of resolution before you vote on it."
      />

      <section className="py-12 bg-surface">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-8">
          {/* The trade lifecycle visual */}
          <div className="bg-surface rounded-2xl border border-rule p-6 sm:p-8">
            <h2 className="text-xl font-bold text-ink mb-2">
              The journey from investor to entitlement
            </h2>
            <p className="text-sm text-ink-soft mb-6 max-w-3xl">
              This is what actually happens between you clicking buy and a dividend reaching your
              account. Understanding it explains almost every question beginners have about
              &ldquo;where my shares are&rdquo; and &ldquo;why did I not get paid&rdquo;.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {['Investor', 'Broker', 'Market', 'Clearing', 'Settlement', 'Custody', 'Issuer', 'Corporate Action', 'Entitlement'].map((s, i, arr) => (
                <React.Fragment key={s}>
                  <span className="px-3.5 py-2 rounded-xl bg-oxford text-white text-[12.5px] font-semibold on-dark">{s}</span>
                  {i < arr.length - 1 && <ArrowRight className="w-4 h-4 text-accent-strong" aria-hidden="true" />}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Before / During / After */}
          <div className="bg-surface rounded-2xl border border-rule overflow-hidden">
            <div className="flex border-b border-rule" role="tablist" aria-label="AGM phases">
              {(['before', 'during', 'after'] as const).map((p) => (
                <button
                  key={p}
                  role="tab"
                  aria-selected={stage === p}
                  onClick={() => setStage(p)}
                  className={`flex-1 px-5 py-4 text-sm font-semibold capitalize transition-colors ${
                    stage === p ? 'bg-sage text-sage-ink border-b-2 border-accent' : 'text-muted hover:bg-subtle'
                  }`}
                >
                  {p} the AGM
                </button>
              ))}
            </div>
            <div className="p-6 sm:p-8 animate-fade-in">
              <ul className="space-y-3">
                {AGM_PLAYBOOK[stage].map((item) => (
                  <li key={item} className="flex items-start gap-3 p-4 rounded-xl bg-subtle border border-rule">
                    <CheckCircle2 className="w-5 h-5 text-accent-strong shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-[14.5px] text-ink-soft leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[12.5px] text-muted bg-slate-tint rounded-lg p-3.5">
                A proxy is a person you appoint to attend and vote on your behalf if you cannot attend.
                You instruct the proxy how to vote, or allow them to use their discretion. Either way,
                your votes are still counted.
              </p>
            </div>
          </div>

          {/* Mock AGM voting */}
          <div>
            <h2 className="text-xl font-bold text-ink mb-2">Mock AGM: how would you vote?</h2>
            <p className="text-sm text-ink-soft mb-5">
              This is a fictional company. Choose an option and receive a neutral explanation of what
              each consideration is. We never tell you how to vote.
            </p>

            <div className="space-y-4">
              {resolutions.map((r) => (
                <div key={r.id} className="bg-surface rounded-2xl border border-rule p-6">
                  <div className="flex flex-wrap items-center gap-2 mb-2.5">
                    <span className="text-[10.5px] font-mono-num uppercase tracking-wider px-2.5 py-1 rounded-full bg-oxford text-white font-bold on-dark">
                      {r.title.split(':')[0]}
                    </span>
                  </div>
                  <h3 className="text-[15.5px] font-semibold text-ink leading-snug">
                    {r.title.split(': ').slice(1).join(': ')}
                  </h3>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {['For', 'Against', 'Abstain', 'I would need more information'].map((o) => (
                      <button
                        key={o}
                        onClick={() => setVote({ ...vote, [r.id]: o })}
                        aria-pressed={vote[r.id] === o}
                        className={`px-4 py-2 rounded-full text-[12.5px] font-semibold border transition-all ${
                          vote[r.id] === o
                            ? 'bg-oxford border-oxford text-paper'
                            : 'bg-surface border-rule text-ink-soft hover:border-accent'
                        } on-dark`}
                      >
                        {o}
                      </button>
                    ))}
                  </div>

                  {vote[r.id] && (
                    <div className="mt-4 p-4 rounded-xl bg-slate-tint border-l-4 border-slate-ink animate-fade-in">
                      <p className="text-[10.5px] font-bold text-slate-ink uppercase tracking-wide mb-1.5">
                        What to consider
                      </p>
                      <p className="text-[13.5px] text-slate-ink leading-relaxed">{r.neutral}</p>
                      <p className="text-[11.5px] text-slate-ink mt-2.5 italic">
                        Voting decisions can have consequences. This is education, not a recommendation
                        on how to vote in any real meeting.
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-oxford text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 on-dark">
            <div>
              <h2 className="text-lg font-bold">Learn the corporate actions behind the agenda</h2>
              <p className="text-sm text-white/70 mt-1">
                Rights offers, splits, consolidations, buybacks, schemes of arrangement and delistings.
              </p>
            </div>
            <button onClick={() => onNavigate('case-studies')} className="px-5 py-3 rounded-full bg-accent hover:bg-accent-strong text-white text-sm font-semibold transition-colors shrink-0">
              Open case studies
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ================================================================== */
/* HELP CENTRE                                                         */
/* ================================================================== */
export const HelpPage: React.FC<{ onNavigate: (p: PageRoute) => void }> = ({ onNavigate }) => (
  <div>
    <PageHeader
      eyebrow="Help Centre"
      title="Questions people ask us, answered plainly."
      intro={`${FAQS_ALL.length} questions answered plainly, from what a share is to how to spot an investment scam. If yours is not here, ask us and we will consider writing it.`}
    />
    <section className="py-12 bg-surface">
      <div className="max-w-[900px] mx-auto px-4 sm:px-6">
        <div className="space-y-3">
          {FAQS_ALL.map((f) => (
            <details key={f.question} className="group bg-surface rounded-xl border border-rule">
              <summary className="cursor-pointer list-none px-5 py-4 flex items-center justify-between gap-4">
                <h2 className="text-[15.5px] font-semibold text-ink">{f.question}</h2>
                <span className="text-accent-strong font-bold text-xl group-open:rotate-45 transition-transform shrink-0" aria-hidden="true">+</span>
              </summary>
              <p className="px-5 pb-5 text-sm text-ink-soft leading-relaxed">{f.answer}</p>
            </details>
          ))}
        </div>

        <div className="mt-10 p-6 rounded-2xl bg-oxford text-white on-dark">
          <h2 className="text-lg font-bold mb-3">Still stuck?</h2>
          <p className="text-sm text-white/70 mb-5">
            Our community has a dedicated beginner questions area where no question is too basic.
          </p>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => onNavigate('community')} className="px-5 py-2.5 rounded-full bg-accent hover:bg-accent-strong text-white text-sm font-semibold transition-colors">
              Ask the community
            </button>
            <button onClick={() => onNavigate('contact')} className="px-5 py-2.5 rounded-full border border-white/25 hover:bg-surface/10 text-white text-sm font-semibold transition-colors">
              Contact the team
            </button>
          </div>
        </div>

        <p className="mt-8 text-[11.5px] text-faint leading-relaxed">
          Last reviewed: 4 October 2026. Next scheduled review: 4 April 2027. Content is educational
          only and is not financial, legal or tax advice.
        </p>
      </div>
    </section>
  </div>
);
