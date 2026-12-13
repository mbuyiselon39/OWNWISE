import React, { useState, useMemo } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  Search,
  Clock,
  CheckCircle2,
  ShieldCheck,
  FileText,
  Lock,
  Accessibility,
  ScrollText,
  ChevronRight,
  Library,
  AlertTriangle,
} from 'lucide-react';
import { PageRoute, Lesson } from '../types';
import { LESSONS, lessonsForSchool } from '../data/lessons';
import { SCHOOLS, LEVELS } from '../data/curriculum';
import { GLOSSARY_ALL, FAQS_ALL } from '../data/glossary';
import { WINGS, wingForSchool } from '../data/library';
import { ROUTE_PATHS } from '../lib/routeMap';
import { SEO, LESSON_URLS } from '../lib/seo';
import { Crest, ArchColonnade } from '../components/Ornaments';
import { LessonToolbar } from '../components/DownloadShare';

/* ------------------------------------------------------------------ */
/* Shared policy layout                                                */
/* ------------------------------------------------------------------ */
const PolicyShell: React.FC<{
  kicker: string;
  title: string;
  intro: string;
  children: React.ReactNode;
}> = ({ kicker, title, intro, children }) => (
  <div>
    <section className="on-dark bg-oxford text-paper relative overflow-hidden">
      <ArchColonnade className="pointer-events-none absolute right-0 bottom-0 h-full w-[55%] text-paper" opacity={0.06} />
      <div className="ow-hairline-gold" aria-hidden="true" />
      <div className="relative mx-auto max-w-[900px] px-4 sm:px-6 py-12 sm:py-16">
        <div className="flex items-center gap-3.5">
          <Crest className="h-10 w-8 shrink-0" tone="paper" />
          <p className="font-mono-num text-[10px] uppercase tracking-[0.26em] text-brass-light">{kicker}</p>
        </div>
        <h1 className="mt-5 font-editorial text-3xl sm:text-5xl leading-[1.08]">{title}</h1>
        <p className="mt-4 text-[14.5px] leading-relaxed text-paper/75">{intro}</p>
        <p className="mt-5 font-mono-num text-[10px] uppercase tracking-[0.16em] text-paper/50">
          Last reviewed 4 December 2026 · Next review 4 June 2027 · South Africa
        </p>
      </div>
    </section>
    <section className="bg-paper">
      <div className="mx-auto max-w-[900px] px-4 sm:px-6 py-12 space-y-8">{children}</div>
    </section>
  </div>
);

const PolicyBlock: React.FC<{ title: string; items: string[] }> = ({ title, items }) => (
  <section>
    <h2 className="font-editorial text-2xl text-ink border-b border-rule pb-2 mb-4">{title}</h2>
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-ink-soft">
          <span className="mt-[7px] h-1 w-1 shrink-0 rotate-45 bg-forest" aria-hidden="true" />
          {i}
        </li>
      ))}
    </ul>
  </section>
);

/* ------------------------------------------------------------------ */
/* LESSON PAGE (standalone, crawlable)                                 */
/* ------------------------------------------------------------------ */
export const LessonPage: React.FC<{
  lesson: Lesson;
  onNavigate: (p: PageRoute) => void;
  onOpenLesson: (l: Lesson) => void;
}> = ({ lesson, onNavigate, onOpenLesson }) => {
  const school = SCHOOLS.find((s) => s.id === lesson.schoolId);
  const wing = wingForSchool(lesson.schoolId);
  const level = LEVELS.find((l) => l.level === lesson.level);
  const siblings = lessonsForSchool(lesson.schoolId);
  const index = siblings.findIndex((l) => l.id === lesson.id);
  const prev = siblings[index - 1];
  const next = siblings[index + 1];
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  return (
    <div>
      <section className="on-dark bg-oxford text-paper">
        <div className="ow-hairline-gold" aria-hidden="true" />
        <div className="mx-auto max-w-[820px] px-4 sm:px-6 py-10 sm:py-14">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 font-mono-num text-[10px] uppercase tracking-[0.12em] text-paper/55">
            <button onClick={() => onNavigate('home')} className="hover:text-brass-light">Home</button>
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
            <button onClick={() => onNavigate('library')} className="hover:text-brass-light">Library</button>
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
            {wing && (
              <>
                <button onClick={() => onNavigate(wing.route)} className="hover:text-brass-light">{wing.title}</button>
                <ChevronRight className="h-3 w-3" aria-hidden="true" />
              </>
            )}
            <span className="text-brass-light">Lesson</span>
          </nav>

          <div className="mt-6 flex flex-wrap items-center gap-3 font-mono-num text-[10px] uppercase tracking-[0.14em]">
            <span className="border border-brass/50 px-2 py-0.5 text-brass-light">Level {lesson.level} · {level?.badge}</span>
            <span className="inline-flex items-center gap-1.5 text-paper/60">
              <Clock className="h-3 w-3" aria-hidden="true" /> {lesson.minutes} min read
            </span>
            {school && <span className="text-paper/60">{school.name}</span>}
          </div>

          <h1 className="mt-5 font-editorial text-[2rem] sm:text-[2.9rem] leading-[1.06] text-paper">{lesson.title}</h1>
          <p className="mt-4 text-[15px] leading-relaxed text-paper/78 max-w-2xl">{lesson.summary}</p>
        </div>
      </section>

      <section className="border-b border-rule bg-surface">
        <div className="mx-auto max-w-[820px] px-4 sm:px-6 py-8">
          <div className="p-5 rounded-sm border-l-4 border-forest bg-sage/60">
            <h2 className="font-mono-num text-[10px] uppercase tracking-[0.18em] text-sage-ink mb-2.5">
              By the end of this lesson you will be able to
            </h2>
            <ul className="space-y-1.5">
              {lesson.objectives.map((o) => (
                <li key={o} className="flex items-start gap-2 text-[13px] text-ink-soft">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage-ink" aria-hidden="true" />
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <article className="bg-paper">
        <div className="mx-auto max-w-[820px] px-4 sm:px-6 py-10 space-y-6">
          <LessonToolbar lesson={lesson} />
          {lesson.blocks.map((b, i) => {
            const dark = b.kind === 'calculation' || b.kind === 'takeaways';
            const isRisk = ['risks', 'warnings', 'cons'].includes(b.kind);
            const isCaution = ['misconceptions', 'mistakes', 'context'].includes(b.kind);
            return (
              <section
                key={`${b.kind}-${i}`}
                className={`rounded-sm border-l-4 p-5 sm:p-6 ${
                  dark
                    ? 'on-dark border-l-brass bg-oxford text-paper'
                    : isRisk
                    ? 'border-l-burgundy bg-rose'
                    : isCaution
                    ? 'border-l-brass bg-brass-tint'
                    : b.kind === 'why' || b.kind === 'questions'
                    ? 'border-l-navy bg-slate-tint'
                    : b.kind === 'eli10' || b.kind === 'example' || b.kind === 'pros'
                    ? 'border-l-forest bg-sage/60'
                    : 'border-l-rule-strong bg-surface'
                }`}
              >
                <h2 className={`font-mono-num text-[10px] uppercase tracking-[0.18em] mb-3 ${dark ? 'text-brass' : isRisk ? 'text-burgundy' : isCaution ? 'text-brass-ink' : 'text-muted'}`}>
                  {b.title}
                </h2>
                {b.body?.map((p, j) => (
                  <p key={j} className={`mb-3 last:mb-0 text-[14.5px] leading-[1.8] ${dark ? 'text-paper/85' : 'text-ink-soft'}`}>{p}</p>
                ))}
                {b.formula && (
                  <p className="mt-3 overflow-x-auto rounded-sm bg-oxford-deep px-4 py-3 font-mono-num text-[13px] text-brass">{b.formula}</p>
                )}
                {b.steps && (
                  <ol className="mt-3 space-y-2">
                    {b.steps.map((s, j) => (
                      <li key={j} className={`flex items-start gap-2.5 text-[13.5px] leading-relaxed ${dark ? 'text-paper/85' : 'text-ink-soft'}`}>
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest font-mono-num text-[10px] text-paper">{j + 1}</span>
                        {s}
                      </li>
                    ))}
                  </ol>
                )}
                {b.bullets && (
                  <ul className="space-y-2">
                    {b.bullets.map((x, j) => (
                      <li key={j} className={`flex items-start gap-2.5 text-[13.5px] leading-relaxed ${dark ? 'text-paper/85' : 'text-ink-soft'}`}>
                        <span className={`mt-[7px] h-1 w-1 shrink-0 rotate-45 ${dark ? 'bg-brass' : 'bg-forest'}`} aria-hidden="true" />
                        {x}
                      </li>
                    ))}
                  </ul>
                )}
                {b.caution && (
                  <p className="mt-4 border border-brass/40 bg-brass-tint px-3.5 py-2.5 text-[12px] leading-relaxed text-ink-soft">
                    <strong className="text-brass-ink">Read with care: </strong>{b.caution}
                  </p>
                )}
              </section>
            );
          })}

          {/* Knowledge check */}
          <section className="pt-6 border-t-2 border-rule-strong">
            <h2 className="font-editorial text-2xl text-ink">Knowledge check</h2>
            <p className="mt-1 text-[13px] text-muted">No penalty for a wrong answer. Every option is explained.</p>
            <div className="mt-5 space-y-5">
              {lesson.quiz.map((q) => {
                const chosen = answers[q.id];
                const show = checked[q.id];
                return (
                  <div key={q.id} className="rounded-sm border border-rule bg-surface p-5">
                    <p className="text-[14.5px] font-semibold text-ink">{q.prompt}</p>
                    <div className="mt-3 space-y-2">
                      {q.options.map((o, oi) => (
                        <button
                          key={oi}
                          onClick={() => { setAnswers({ ...answers, [q.id]: oi }); setChecked({ ...checked, [q.id]: false }); }}
                          aria-pressed={chosen === oi}
                          className={`w-full rounded-sm border px-3.5 py-2.5 text-left text-[13px] transition-colors ${
                            show && oi === q.correctIndex
                              ? 'border-sage-ink bg-sage font-semibold text-ink'
                              : chosen === oi
                              ? 'border-forest bg-surface text-ink'
                              : 'border-rule bg-surface text-ink-soft hover:border-forest'
                          }`}
                        >
                          <span className="mr-2 font-mono-num text-[10px] text-faint">{String.fromCharCode(65 + oi)}</span>
                          {o}
                        </button>
                      ))}
                    </div>
                    {chosen !== undefined && !show && (
                      <button onClick={() => setChecked({ ...checked, [q.id]: true })} className="mt-3 rounded-sm bg-oxford px-4 py-2 text-[12px] font-semibold text-paper hover:bg-oxford-deep">
                        Check my answer
                      </button>
                    )}
                    {show && (
                      <div className="mt-3 space-y-2">
                        <p className="rounded-sm border-l-4 border-sage-ink bg-sage p-3 text-[12.5px] leading-relaxed text-ink-soft">
                          <strong className="text-ink">Correct: </strong>{q.whyCorrect}
                        </p>
                        {q.whyOthersWrong.map((w, wi) => (
                          <p key={wi} className="rounded-sm border-l-4 border-burgundy bg-rose p-3 text-[12.5px] leading-relaxed text-ink-soft">
                            <strong>{q.options[wi]}: </strong>{w}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Worksheet */}
          <section className="rounded-sm border border-rule bg-surface p-5">
            <h2 className="font-mono-num text-[10px] uppercase tracking-[0.18em] text-muted mb-2.5">{lesson.worksheet.title}</h2>
            <ul className="list-inside list-disc space-y-1.5 text-[13px] text-ink-soft">
              {lesson.worksheet.items.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </section>

          {/* Governance */}
          <section className="border-t border-rule pt-5 text-[11.5px] leading-relaxed text-muted">
            <p className="font-mono-num text-[10px] uppercase tracking-[0.18em] text-faint mb-2">Content governance</p>
            <p>{lesson.governance.author} · Reviewer: {lesson.governance.reviewer} · Approver: {lesson.governance.approver}</p>
            <p>Version {lesson.governance.version} · Published {lesson.governance.publishedOn} · Last reviewed {lesson.governance.lastReviewed} · Next review {lesson.governance.nextReview}</p>
            <p>Jurisdiction: {lesson.governance.jurisdiction}</p>
            <p className="mt-2"><strong className="text-ink">Sources:</strong> {lesson.governance.sources.join(' · ')}</p>
          </section>

          {/* Prev / next */}
          <nav aria-label="Lesson navigation" className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
            {prev ? (
              <button onClick={() => onOpenLesson(prev)} className="group rounded-sm border border-rule bg-surface p-4 text-left hover:border-forest">
                <span className="flex items-center gap-1.5 font-mono-num text-[9.5px] uppercase tracking-[0.16em] text-faint"><ArrowLeft className="h-3 w-3" aria-hidden="true" /> Previous</span>
                <span className="mt-1 block font-editorial text-[15px] text-ink group-hover:text-forest">{prev.title}</span>
              </button>
            ) : (
              <span />
            )}
            {next && (
              <button onClick={() => onOpenLesson(next)} className="group rounded-sm border border-rule bg-surface p-4 text-right hover:border-forest sm:col-start-2">
                <span className="flex items-center justify-end gap-1.5 font-mono-num text-[9.5px] uppercase tracking-[0.16em] text-faint">Next <ArrowRight className="h-3 w-3" aria-hidden="true" /></span>
                <span className="mt-1 block font-editorial text-[15px] text-ink group-hover:text-forest">{next.title}</span>
              </button>
            )}
          </nav>

          <div className="flex flex-wrap gap-2 pt-2">
            <button onClick={() => onNavigate(wing ? wing.route : 'library')} className="rounded-sm bg-forest px-4 py-2.5 text-[12px] font-semibold text-paper hover:bg-forest-deep">
              Back to {wing ? wing.title : 'the library'}
            </button>
            <button onClick={() => onNavigate('library')} className="rounded-sm border border-rule px-4 py-2.5 text-[12px] font-semibold text-ink hover:border-ink/40">
              All seven wings
            </button>
            <button onClick={() => onNavigate('reference')} className="rounded-sm border border-rule px-4 py-2.5 text-[12px] font-semibold text-ink hover:border-ink/40">
              Reference desk
            </button>
          </div>
        </div>
      </article>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* SEARCH RESULTS PAGE                                                 */
/* ------------------------------------------------------------------ */
export const SearchPage: React.FC<{
  initialQuery: string;
  onNavigate: (p: PageRoute) => void;
  onOpenLesson: (l: Lesson) => void;
}> = ({ initialQuery, onNavigate, onOpenLesson }) => {
  const [q, setQ] = useState(initialQuery);

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return { lessons: [], glossary: [], faqs: [], pages: [] };
    return {
      lessons: LESSONS.filter(
        (l) => l.title.toLowerCase().includes(t) || l.summary.toLowerCase().includes(t) ||
          l.objectives.some((o) => o.toLowerCase().includes(t)) ||
          l.blocks.some((b) => (b.title + ' ' + (b.body?.join(' ') ?? '') + ' ' + (b.bullets?.join(' ') ?? '')).toLowerCase().includes(t))
      ),
      glossary: GLOSSARY_ALL.filter((g) => (g.term + g.simple + g.detailed).toLowerCase().includes(t)).slice(0, 12),
      faqs: FAQS_ALL.filter((f) => (f.question + f.answer).toLowerCase().includes(t)).slice(0, 8),
      pages: (Object.keys(SEO) as PageRoute[])
        .filter((r) => r !== 'lesson' && r !== 'not-found')
        .filter((r) => (SEO[r].title + SEO[r].description + SEO[r].keywords.join(' ')).toLowerCase().includes(t))
        .slice(0, 8),
    };
  }, [q]);

  const total = results.lessons.length + results.glossary.length + results.faqs.length + results.pages.length;

  return (
    <div>
      <section className="on-dark bg-oxford text-paper">
        <div className="ow-hairline-gold" aria-hidden="true" />
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6 py-12">
          <p className="font-mono-num text-[10px] uppercase tracking-[0.24em] text-brass-light">Search the collection</p>
          <h1 className="mt-3 font-editorial text-3xl sm:text-5xl">Find a lesson, a term or a tool.</h1>
          <div className="relative mt-6 max-w-xl">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-paper/50" aria-hidden="true" />
            <label htmlFor="ow-page-search" className="sr-only">Search the collection</label>
            <input
              id="ow-page-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Try: market capitalisation, rights offer, dividend, AGM, scam"
              className="w-full border border-paper/25 bg-paper/[0.08] py-3 pl-10 pr-4 text-[14px] text-paper placeholder:text-paper/40 focus:border-brass focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/45 focus-visible:ring-offset-1"
            />
          </div>
          {q && <p className="mt-3 font-mono-num text-[11px] text-paper/55">{total} results for “{q}”</p>}
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6 py-12 space-y-10">
          {!q && (
            <div>
              <h2 className="font-editorial text-2xl text-ink mb-4">Popular searches</h2>
              <div className="flex flex-wrap gap-2">
                {['what is a share', 'market capitalisation', 'ex-dividend date', 'rights offer', 'AGM', 'P/E ratio', 'Ponzi scheme', 'TFSA', 'ETF', 'compound interest'].map((t) => (
                  <button key={t} onClick={() => setQ(t)} className="rounded-sm border border-rule bg-surface px-3 py-2 text-[12.5px] text-ink-soft hover:border-forest hover:text-forest">{t}</button>
                ))}
              </div>
            </div>
          )}

          {results.lessons.length > 0 && (
            <div>
              <h2 className="font-editorial text-2xl text-ink border-b border-rule pb-2 mb-4">Lessons ({results.lessons.length})</h2>
              <ul className="divide-y divide-rule">
                {results.lessons.map((l) => (
                  <li key={l.id}>
                    <button onClick={() => onOpenLesson(l)} className="group w-full py-3.5 text-left">
                      <span className="flex items-center justify-between gap-4">
                        <span className="font-editorial text-lg text-ink group-hover:text-forest">{l.title}</span>
                        <span className="shrink-0 font-mono-num text-[10px] uppercase tracking-[0.12em] text-faint">Level {l.level} · {l.minutes} min</span>
                      </span>
                      <span className="mt-1 block text-[12.5px] leading-relaxed text-muted">{l.summary}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {results.glossary.length > 0 && (
            <div>
              <h2 className="font-editorial text-2xl text-ink border-b border-rule pb-2 mb-4">Dictionary ({results.glossary.length})</h2>
              <dl className="divide-y divide-rule">
                {results.glossary.map((g) => (
                  <div key={g.term} className="py-3">
                    <dt className="text-[14px] font-semibold text-ink">{g.term}</dt>
                    <dd className="mt-0.5 text-[12.5px] leading-relaxed text-ink-soft">{g.simple}</dd>
                  </div>
                ))}
              </dl>
              <button onClick={() => onNavigate('glossary')} className="mt-3 font-mono-num text-[10px] uppercase tracking-[0.16em] text-forest inline-flex items-center gap-1.5">
                Open the full dictionary <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>
          )}

          {results.faqs.length > 0 && (
            <div>
              <h2 className="font-editorial text-2xl text-ink border-b border-rule pb-2 mb-4">Questions answered ({results.faqs.length})</h2>
              <div className="divide-y divide-rule">
                {results.faqs.map((f) => (
                  <details key={f.question} className="group py-3">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                      <span className="text-[14px] font-semibold text-ink">{f.question}</span>
                      <span className="font-mono-num text-lg leading-none text-forest group-open:rotate-45" aria-hidden="true">+</span>
                    </summary>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-ink-soft">{f.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          )}

          {results.pages.length > 0 && (
            <div>
              <h2 className="font-editorial text-2xl text-ink border-b border-rule pb-2 mb-4">Pages and tools</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {results.pages.map((r) => (
                  <button key={r} onClick={() => onNavigate(r)} className="rounded-sm border border-rule bg-surface p-3.5 text-left hover:border-forest">
                    <span className="block text-[13px] font-semibold text-ink">{SEO[r].label}</span>
                    <span className="mt-0.5 block text-[11.5px] text-muted">{ROUTE_PATHS[r]}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {q && total === 0 && (
            <div className="rounded-sm border border-rule bg-surface p-8 text-center">
              <AlertTriangle className="mx-auto mb-3 h-6 w-6 text-brass-ink" aria-hidden="true" />
              <p className="text-[14px] text-ink">Nothing in the collection matches “{q}”.</p>
              <p className="mt-2 text-[12.5px] text-muted">Try a broader term, or begin at the library index.</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <button onClick={() => onNavigate('library')} className="rounded-sm bg-forest px-4 py-2.5 text-[12px] font-semibold text-paper">Library index</button>
                <button onClick={() => onNavigate('glossary')} className="rounded-sm border border-rule px-4 py-2.5 text-[12px] font-semibold text-ink">Dictionary</button>
                <button onClick={() => onNavigate('help')} className="rounded-sm border border-rule px-4 py-2.5 text-[12px] font-semibold text-ink">Help centre</button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* SITE INDEX                                                          */
/* ------------------------------------------------------------------ */
export const SiteIndexPage: React.FC<{ onNavigate: (p: PageRoute) => void; onOpenLesson: (l: Lesson) => void }> = ({
  onNavigate,
  onOpenLesson,
}) => (
  <div>
    <section className="on-dark bg-oxford text-paper">
      <div className="ow-hairline-gold" aria-hidden="true" />
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6 py-12">
        <div className="flex items-center gap-3.5">
          <Crest className="h-11 w-9" tone="paper" />
          <p className="font-mono-num text-[10px] uppercase tracking-[0.26em] text-brass-light">Site index</p>
        </div>
        <h1 className="mt-5 font-editorial text-3xl sm:text-5xl">Every page and every written lesson.</h1>
        <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-paper/70">
          A complete, human-readable index of the collection, provided for readers and for search engines.
          {LESSONS.length} lessons are written in full, across every school; a further {SCHOOLS.reduce((n, s) => n + s.lessonCount, 0) - LESSONS.length} topics are catalogued at module level.
        </p>
      </div>
    </section>

    <section className="bg-paper">
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6 py-12 space-y-10">
        <div>
          <h2 className="font-editorial text-2xl text-ink border-b border-rule pb-2 mb-4">Wings</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
            {WINGS.map((w) => (
              <li key={w.id}>
                <button onClick={() => onNavigate(w.route)} className="flex w-full items-baseline justify-between gap-3 border-b border-rule/70 py-2 text-left hover:text-forest">
                  <span className="text-[13.5px] text-ink"><span className="font-mono-num mr-2 text-[10px] text-faint">{w.numeral}</span>{w.title}</span>
                  <span className="font-mono-num text-[10px] text-faint">{ROUTE_PATHS[w.route]}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-editorial text-2xl text-ink border-b border-rule pb-2 mb-4">Written lessons ({LESSONS.length})</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1.5">
            {LESSONS.map((l) => (
              <li key={l.id}>
                <button onClick={() => onOpenLesson(l)} className="w-full border-b border-rule/70 py-2 text-left text-[13px] text-ink-soft hover:text-forest">
                  {l.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-editorial text-2xl text-ink border-b border-rule pb-2 mb-4">Reference, practice and institution</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1.5">
            {(Object.keys(ROUTE_PATHS) as PageRoute[])
              .filter((r) => !r.startsWith('library') && r !== 'home' && r !== 'lesson')
              .map((r) => (
                <li key={r}>
                  <button onClick={() => onNavigate(r)} className="flex w-full items-baseline justify-between gap-3 border-b border-rule/70 py-2 text-left hover:text-forest">
                    <span className="text-[13px] text-ink-soft">{SEO[r].label}</span>
                    <span className="font-mono-num text-[10px] text-faint">{ROUTE_PATHS[r]}</span>
                  </button>
                </li>
              ))}
          </ul>
        </div>

        <p className="text-[11.5px] leading-relaxed text-muted">
          Served with a machine-readable sitemap at <span className="font-mono-num">/sitemap.xml</span>. Lesson URLs follow
          <span className="font-mono-num"> /library/school/lesson-slug/</span>. Canonical URLs are declared on every page,
          and legacy addresses 301-redirect to the structure above.
        </p>
      </div>
    </section>
  </div>
);

/* ------------------------------------------------------------------ */
/* ACCESSIBILITY                                                       */
/* ------------------------------------------------------------------ */
export const AccessibilityPage: React.FC = () => (
  <PolicyShell
    kicker="Institution · Accessibility"
    title="Accessibility statement"
    intro="We design toward WCAG 2.2 Level AA. Education should not be harder to reach because of how a page is built."
  >
    <PolicyBlock
      title="What is implemented"
      items={[
        'Semantic headings and landmarks, with a skip-to-content link on every page.',
        'Full keyboard operation, with a visible 3px focus ring on light and dark surfaces.',
        'Programmatically associated labels and clear error text on every form control.',
        'Colour is never the only signal: gains and losses carry arrows and signs, and status is written in words.',
        'Body text meets or exceeds 4.5:1 contrast on both the paper and oxford surfaces; measured ratios are documented in the palette notes.',
        'Reduced-motion support: every reveal, marquee, float and chart animation is disabled when the reader requests it.',
        'Charts and diagrams carry either a text alternative or an adjacent table equivalent.',
        'Touch targets of at least 24 by 24 CSS pixels, and 44px on primary actions.',
        'Scalable text with a 16px base size and line lengths held to a comfortable reading measure.',
        'A night reading surface, with the choice remembered and applied before the first paint, and a print stylesheet that always resolves to paper.',
        'Dialogs trap keyboard focus, close on Escape, lock background scrolling and return focus to the control that opened them.',
        'Search results are announced through a live region with a visible result count, and the search field is a labelled combobox.',
      ]}
    />
    <PolicyBlock
      title="Known limitations in this build"
      items={[
        'Interactive labs and the paper-trading simulator require JavaScript. The written lessons and glossary do not.',
        'A small number of illustrative vector graphics are decorative and marked aria-hidden, so screen-reader users receive the surrounding explanation instead.',
        'Audio pronunciations in the dictionary are not yet available; the written definition and example are always present.',
        'Third-party advertising, if ever enabled, must be reviewed for accessibility before activation.',
      ]}
    />
    <PolicyBlock
      title="Feedback and enforcement"
      items={[
        'If you encounter an accessibility barrier, contact us and we will treat it as a defect and fix it.',
        'Accessibility issues are logged, prioritised and reviewed on the same cycle as content corrections.',
        'We do not claim conformance that we have not tested. This statement will be updated after an independent audit.',
      ]}
    />
    <div className="rounded-sm border border-rule bg-surface p-5">
      <ShieldCheck className="mb-2 h-5 w-5 text-forest" aria-hidden="true" />
      <p className="text-[13px] leading-relaxed text-ink-soft">
        Read the full palette and contrast documentation, including measured ratios for light and dark study mode,
        in the design system notes. Every value is computed, not estimated.
      </p>
    </div>
  </PolicyShell>
);

/* ------------------------------------------------------------------ */
/* PRIVACY                                                             */
/* ------------------------------------------------------------------ */
export const PrivacyPage: React.FC = () => (
  <PolicyShell
    kicker="Policies · Privacy"
    title="Privacy notice"
    intro="We practise data minimisation. We ask only for what is needed to deliver education, and we never sell learner data."
  >
    <PolicyBlock
      title="What we collect"
      items={[
        'Lesson and page usage in aggregate, such as which lessons are started, completed or abandoned.',
        'Search terms entered in the site search, in aggregate, so that missing topics can be identified.',
        'Calculator inputs are processed in your browser and are not transmitted to us.',
        'Notes typed into the research templates and trading journal remain in your browser session and are not stored on our servers.',
        'If you contact us, we hold the message and the reply for as long as needed to resolve the enquiry.',
      ]}
    />
    <PolicyBlock
      title="What we never ask for or store"
      items={[
        'Your identity number, tax number, bank account details or card number.',
        'Broker passwords, one-time codes or login credentials for any financial institution.',
        'Investment account balances or holdings, unless you choose to share them in a support message and we ask you not to.',
        'Sensitive financial information for advertising or profiling purposes.',
      ]}
    />
    <PolicyBlock
      title="Consent, cookies and advertising"
      items={[
        'Essential storage is used to remember your cookie choice and basic interface preferences.',
        'Analytics and advertising storage are only used if you accept them in the consent banner.',
        'You can change your choice at any time by clearing the consent preference in your browser.',
        'Advertising, if enabled, is clearly labelled and never placed inside a lesson body in a way that could be mistaken for teaching content.',
        'We do not sell personal information, and we do not use learner information to pressure anyone into an investment.',
      ]}
    />
    <PolicyBlock
      title="Your rights"
      items={[
        'You may request access to the personal information we hold about you.',
        'You may request correction or deletion of that information.',
        'You may object to processing, or withdraw consent for optional analytics and advertising.',
        'You may lodge a complaint with the relevant South African information regulator.',
        'We will respond to verified requests within a reasonable period and explain any lawful limitation.',
      ]}
    />
    <PolicyBlock
      title="Retention and security"
      items={[
        'Aggregate analytics are retained in a form that does not identify an individual.',
        'Support correspondence is retained only as long as needed and then deleted on a scheduled cycle.',
        'Access is limited by role, encrypted in transit and logged for administrative actions.',
        'Before public launch, this notice, the consent mechanism and the processor register must be reviewed by a qualified South African privacy professional.',
      ]}
    />
    <div className="rounded-sm border-l-4 border-brass bg-brass-tint p-5">
      <Lock className="mb-2 h-5 w-5 text-brass-ink" aria-hidden="true" />
      <p className="text-[13px] leading-relaxed text-ink-soft">
        This platform is an educational demonstration. No payment is processed, no account registration is active,
        and no personal financial data is collected in this build.
      </p>
    </div>
  </PolicyShell>
);

/* ------------------------------------------------------------------ */
/* TERMS                                                               */
/* ------------------------------------------------------------------ */
export const TermsPage: React.FC = () => (
  <PolicyShell
    kicker="Policies · Terms"
    title="Terms of use"
    intro="These terms govern your use of OwnWise Academy. They are written to be read, not to be hidden behind."
  >
    <PolicyBlock
      title="Education, not advice"
      items={[
        'OwnWise Academy provides general financial education. We are not a broker, investment manager, stock promoter, credit provider or provider of personalised financial advice.',
        'Nothing on this platform is a recommendation, solicitation or offer to buy or sell any security or financial product.',
        'We never tell any user what to buy, hold or sell, and we do not produce personalised financial plans.',
        'Completing any course, level or assessment confers no regulated competence and does not qualify you as an adviser, analyst or professional.',
      ]}
    />
    <PolicyBlock
      title="Risk and accuracy"
      items={[
        'All investments involve risk, including the possible loss of all money invested.',
        'Market instruments, companies, prices and results shown in the practice rooms and terminal are fictional and labelled as such.',
        'Tax and legal content explains concepts and points to official sources. Rates, thresholds and exclusions change, and must be confirmed for the applicable tax year.',
        'We take reasonable care to be accurate, but we do not warrant that every page is free of error or current in every jurisdiction.',
        'Historical and hypothetical illustrations are not indicators of future results.',
      ]}
    />
    <PolicyBlock
      title="Acceptable use"
      items={[
        'You may use the educational material for personal study.',
        'Commercial reuse, bulk reproduction, content licensing or redistribution requires written agreement.',
        'You may not use the platform to promote investments, solicit funds or impersonate any person or organisation.',
        'You may not scrape the site in a way that degrades service for other readers.',
      ]}
    />
    <PolicyBlock
      title="Content, corrections and liability"
      items={[
        'Content is reviewed on a scheduled cycle with a named owner, reviewer and review date.',
        'If you identify an error, report it and we will investigate and correct it transparently.',
        'To the extent permitted by South African law, we exclude liability for indirect or consequential loss arising from reliance on educational content.',
        'Nothing in these terms limits any right you have under the Consumer Protection Act or other applicable law that cannot lawfully be excluded.',
        'These terms are governed by the laws of South Africa.',
      ]}
    />
    <div className="rounded-sm border-l-4 border-burgundy bg-rose p-5">
      <FileText className="mb-2 h-5 w-5 text-burgundy" aria-hidden="true" />
      <p className="text-[13px] leading-relaxed text-ink-soft">
        A disclaimer does not by itself remove legal or regulatory obligations. Before public launch, these terms must
        be reviewed by appropriately qualified South African legal, financial services, tax and privacy professionals.
      </p>
    </div>
  </PolicyShell>
);

/* ------------------------------------------------------------------ */
/* 404                                                                 */
/* ------------------------------------------------------------------ */
export const NotFoundPage: React.FC<{ onNavigate: (p: PageRoute) => void }> = ({ onNavigate }) => (
  <div>
    <section className="on-dark bg-oxford text-paper relative overflow-hidden">
      <ArchColonnade className="pointer-events-none absolute right-0 bottom-0 h-full w-[55%] text-paper" opacity={0.07} />
      <div className="relative mx-auto max-w-[820px] px-4 sm:px-6 py-16 sm:py-24">
        <div className="flex items-center gap-3.5">
          <Crest className="h-10 w-8" tone="paper" />
          <p className="font-mono-num text-[10px] uppercase tracking-[0.26em] text-brass-light">Error 404</p>
        </div>
        <h1 className="mt-5 font-editorial text-4xl sm:text-6xl leading-tight">That shelf is not in the collection.</h1>
        <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-paper/75">
          The page you asked for has moved, been renamed, or never existed. Nothing has been lost: the catalogue is
          complete and the reading order is unchanged.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button onClick={() => onNavigate('library')} className="inline-flex items-center gap-2 rounded-sm bg-brass px-5 py-3 text-[12.5px] font-semibold text-oxford-deep hover:bg-brass-light">
            <Library className="h-4 w-4" aria-hidden="true" /> Library index
          </button>
          <button onClick={() => onNavigate('search')} className="inline-flex items-center gap-2 rounded-sm border border-paper/25 px-5 py-3 text-[12.5px] font-semibold text-paper hover:border-brass/60">
            <Search className="h-4 w-4 text-brass-light" aria-hidden="true" /> Search the collection
          </button>
          <button onClick={() => onNavigate('start-here')} className="inline-flex items-center gap-2 rounded-sm border border-paper/25 px-5 py-3 text-[12.5px] font-semibold text-paper hover:border-brass/60">
            Start at orientation
          </button>
        </div>
      </div>
    </section>
    <section className="bg-paper">
      <div className="mx-auto max-w-[820px] px-4 sm:px-6 py-12">
        <h2 className="font-editorial text-2xl text-ink border-b border-rule pb-2 mb-4">Where readers usually go next</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {([
            ['library-foundations', 'Foundations: what a share is'],
            ['glossary', 'Investment dictionary'],
            ['calculators', 'Calculators with formulas'],
            ['case-studies', 'Archived case studies'],
            ['help', 'Help centre'],
            ['sitemap', 'Full site index'],
          ] as [PageRoute, string][]).map(([r, label]) => (
            <button key={r} onClick={() => onNavigate(r)} className="flex items-center justify-between gap-3 rounded-sm border border-rule bg-surface px-4 py-3 text-left text-[13px] text-ink hover:border-forest hover:text-forest">
              {label}
              <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </section>
  </div>
);

/* ------------------------------------------------------------------ */
/* Reusable inline summary for policy pages used elsewhere            */
/* ------------------------------------------------------------------ */
export const PolicySummaryCards: React.FC<{ onNavigate: (p: PageRoute) => void }> = ({ onNavigate }) => (
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
    {([
      ['privacy', 'Privacy notice', Lock],
      ['terms', 'Terms of use', ScrollText],
      ['accessibility', 'Accessibility', Accessibility],
    ] as [PageRoute, string, React.ElementType][]).map(([r, label, Icon]) => (
      <button key={r} onClick={() => onNavigate(r)} className="ow-card rounded-sm border border-rule bg-surface p-5 text-left">
        <Icon className="mb-2 h-5 w-5 text-forest" aria-hidden="true" />
        <span className="block font-editorial text-lg text-ink">{label}</span>
        <span className="mt-1 block font-mono-num text-[10px] uppercase tracking-[0.14em] text-faint">Read</span>
      </button>
    ))}
  </div>
);

export const SEO_PAGE_ROUTES: PageRoute[] = ['accessibility', 'privacy', 'terms', 'search', 'sitemap', 'not-found'];
export const WRITTEN_LESSON_COUNT = LESSONS.length;
export const CATALOGUED_LESSON_COUNT = LESSON_URLS.length;
