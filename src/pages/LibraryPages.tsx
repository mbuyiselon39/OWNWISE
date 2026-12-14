import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Library,
  BookMarked,
  Compass,
  Search,
  Calculator,
  LineChart,
  ShieldCheck,
  FileText,
  FolderOpen,
  GraduationCap,
  ChevronRight,
  AlertTriangle,
  Info,
  ScrollText,
} from 'lucide-react';
import { PageRoute } from '../types';
import { WINGS, Wing, Shelf, LIBRARY_ANNEXES, SHELF_COUNT } from '../data/library';
import { SCHOOLS, LEVELS, TOTAL_LESSONS } from '../data/curriculum';
import { CALCULATORS } from '../data/tools';
import { CASE_STUDIES, GLOSSARY_ALL } from '../data/glossary';
import { Reveal } from '../components/motion';
import { Crest, Grain, ArchColonnade } from '../components/Ornaments';
import { Plate, type PlateName } from '../components/Plate';

/* ------------------------------------------------------------------ */
/* Shared masthead                                                     */
/* ------------------------------------------------------------------ */
const ACCENT: Record<Wing['accent'], { rule: string; text: string; chip: string }> = {
  forest: { rule: '#2F5D46', text: 'text-forest', chip: 'bg-forest/10 text-forest' },
  navy: { rule: '#1D3557', text: 'text-navy', chip: 'bg-navy/10 text-navy' },
  brass: { rule: '#C2A05A', text: 'text-brass-ink', chip: 'bg-brass/15 text-brass-ink' },
  burgundy: { rule: '#6E2B38', text: 'text-burgundy', chip: 'bg-burgundy/10 text-burgundy' },
};

const LevelMark: React.FC<{ level: 1 | 2 | 3 | 4 | 5 }> = ({ level }) => {
  const l = LEVELS.find((x) => x.level === level);
  return (
    <span
      className="inline-flex items-center gap-1.5 text-[10.5px] font-mono-num uppercase tracking-[0.12em] px-2 py-0.5 rounded-sm border border-rule text-muted"
      title={`Level ${level}: ${l?.name}`}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: l?.colour }} aria-hidden="true" />
      L{level}
    </span>
  );
};

export const LibraryMasthead: React.FC<{
  kicker: string;
  title: string;
  subtitle: string;
  intro?: string;
  meta?: string[];
  children?: React.ReactNode;
  image?: PlateName;
}> = ({ kicker, title, subtitle, intro, meta, children, image }) => (
  <section className="on-dark bg-oxford text-white relative overflow-hidden">
    <div className="absolute inset-0 pointer-events-none [&_picture]:block [&_picture]:h-full [&_picture]:w-full" aria-hidden="true">
      {image ? (
        <>
          <Plate name={image} alt="" sizes="100vw" loading="lazy" className="h-full w-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-oxford-deep via-oxford/92 to-oxford/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-oxford-deep/85 via-transparent to-oxford/60" />
        </>
      ) : (
        <ArchColonnade className="absolute right-0 bottom-0 h-full w-[62%] text-paper" opacity={0.07} />
      )}
      <Grain opacity={0.045} />
    </div>
    <div className="ow-hairline-gold" aria-hidden="true" />
    <div className="relative max-w-[1180px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="flex items-center gap-4">
        <Crest className="h-11 w-9 shrink-0" tone="paper" />
        <p className="font-mono-num text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-brass-light">{kicker}</p>
      </div>
      <h1 className="mt-6 font-editorial text-[2.1rem] sm:text-5xl leading-[1.08] text-paper max-w-4xl">{title}</h1>
      <p className="mt-3 font-editorial italic text-lg sm:text-xl text-paper/70 max-w-3xl">{subtitle}</p>
      {intro && <p className="mt-5 text-[14.5px] leading-relaxed text-paper/78 max-w-3xl">{intro}</p>}
      {meta && meta.length > 0 && (
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10.5px] font-mono-num uppercase tracking-[0.12em] text-paper/65">
          {meta.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
      )}
      {children}
    </div>
    <div className="h-[3px] w-full flex" aria-hidden="true">
      <span className="flex-1 bg-forest" />
      <span className="flex-1 bg-navy" />
      <span className="flex-1 bg-brass" />
      <span className="flex-1 bg-burgundy" />
    </div>
  </section>
);

const SectionRule: React.FC<{ label: string; count?: string }> = ({ label, count }) => (
  <div className="flex items-end justify-between gap-4 border-b-2 border-ink/15 pb-2 mb-6">
    <h2 className="font-editorial text-2xl text-ink">{label}</h2>
    {count && <span className="font-mono-num text-[11px] uppercase tracking-[0.16em] text-faint pb-1">{count}</span>}
  </div>
);

/* ------------------------------------------------------------------ */
/* LIBRARY INDEX                                                       */
/* ------------------------------------------------------------------ */
export const LibraryPage: React.FC<{ onNavigate: (p: PageRoute) => void; onOpenSearch: (trigger?: HTMLElement) => void }> = ({
  onNavigate,
  onOpenSearch,
}) => {
  return (
    <div>
      <LibraryMasthead
        kicker="OwnWise Academy - The Library"
        title="A library for people who intend to understand."
        subtitle="Seven wings of study. Consult the reference desk. Practise in the rooms. Read the archives."
        intro="The collection is arranged so that a reader who knows nothing can begin at Wing I, Shelf 1, and finish able to read a set of financial statements and test an investment thesis. Reference material, practice rooms and archived cases are kept separate from the taught sequence, because they are used differently."
        meta={[`${WINGS.length} wings`, `${SHELF_COUNT} shelves`, `${SCHOOLS.length} courses`, `${TOTAL_LESSONS} lessons`, 'Revised December 2026']}
        image="library-hero"
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            onClick={() => onNavigate('library-foundations')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-brass text-oxford-deep text-[13px] font-semibold hover:bg-brass/85 transition-colors"
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            Begin at Wing I, Shelf 1
          </button>
          <button
            onClick={(event) => onOpenSearch(event.currentTarget)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-sm border border-paper/25 text-paper text-[13px] font-semibold hover:bg-paper/10 transition-colors"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            Search the catalogue
          </button>
          <button
            onClick={() => onNavigate('learning-paths')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-sm border border-paper/25 text-paper text-[13px] font-semibold hover:bg-paper/10 transition-colors"
          >
            <Compass className="w-4 h-4" aria-hidden="true" />
            See the study path
          </button>
        </div>
      </LibraryMasthead>

      {/* How it is arranged */}
      <section className="bg-paper">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-12">
          <SectionRule label="How the collection is arranged" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: Library,
                title: 'Wings and shelves',
                body: 'Taught material is arranged in seven wings. Each wing has numbered shelves, and each shelf lists what it covers and its study level. Read a wing from the first shelf to the last.',
                note: 'Wings I to VII, in order',
              },
              {
                icon: BookMarked,
                title: 'Reference desk',
                body: 'Definitions, calculators and a market study terminal live outside the reading sequence. You consult them while reading something else, then return.',
                note: 'Glossary, calculators, terminal',
              },
              {
                icon: FolderOpen,
                title: 'Practice rooms and archives',
                body: 'Practice rooms contain exercises you do rather than read. The archives hold recorded cases. Both are kept separate so that the taught path stays uncluttered.',
                note: 'Labs, simulation, case studies',
              },
            ].map((x) => {
              const Icon = x.icon;
              return (
                <div key={x.title} className="p-6 rounded-sm border border-rule bg-surface">
                  <Icon className="w-5 h-5 text-forest mb-3" aria-hidden="true" />
                  <h3 className="font-editorial text-xl text-ink">{x.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">{x.body}</p>
                  <p className="mt-3 pt-3 border-t border-rule font-mono-num text-[10.5px] uppercase tracking-[0.12em] text-faint">
                    {x.note}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Wings */}
      <section className="bg-surface border-y border-rule">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-12">
          <SectionRule label="The seven wings" count={`${WINGS.length} wings / ${SHELF_COUNT} shelves`} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {WINGS.map((wing, wi) => {
              const a = ACCENT[wing.accent];
              return (
                <Reveal key={wing.id} delay={wi * 60} distance={14} className="h-full">
                <article
                  className="group flex h-full flex-col rounded-sm border border-rule bg-paper hover:border-ink/35 transition-colors"
                  style={{ borderLeft: `4px solid ${a.rule}` }}
                >
                  <button
                    onClick={() => onNavigate(wing.route)}
                    className="text-left p-6 flex-1"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono-num text-[10.5px] uppercase tracking-[0.2em] text-faint">
                          Wing {wing.numeral} - {wing.shelfLabel}
                        </p>
                        <h3 className="font-editorial text-2xl text-ink mt-1.5 group-hover:underline decoration-1 underline-offset-4">
                          {wing.title}
                        </h3>
                      </div>
                      <span className="font-editorial text-4xl leading-none text-ink/15" aria-hidden="true">
                        {wing.numeral}
                      </span>
                    </div>
                    <p className="mt-2 text-[13px] text-ink-soft leading-relaxed">{wing.subtitle}</p>

                    <div className="mt-4 pt-4 border-t border-rule">
                      <p className="font-mono-num text-[10px] uppercase tracking-[0.16em] text-faint mb-2">
                        {wing.shelves.length} shelves
                      </p>
                      <ul className="space-y-1">
                        {wing.shelves.map((s, i) => (
                          <li key={s.id} className="flex items-baseline gap-2 text-[12.5px] text-ink-soft">
                            <span className="font-mono-num text-[10px] text-faint w-5 shrink-0">
                              {wing.numeral}.{i + 1}
                            </span>
                            <span>{s.title}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </button>
                  <button
                    onClick={() => onNavigate(wing.route)}
                    className="px-6 py-3 border-t border-rule text-left font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-forest hover:bg-forest/5 transition-colors flex items-center justify-between"
                  >
                    <span>Read this wing</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Annexes */}
      <section className="bg-paper">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-12">
          <SectionRule label="Outside the reading sequence" count="Consult / practise / archive" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {LIBRARY_ANNEXES.map((annex) => (
              <div key={annex.id} className="rounded-sm border border-rule bg-surface flex flex-col">
                <div className="p-6 border-b border-rule">
                  <p className="font-mono-num text-[10px] uppercase tracking-[0.18em] text-faint">{annex.subtitle}</p>
                  <h3 className="font-editorial text-2xl text-ink mt-1">{annex.title}</h3>
                  <p className="mt-2 text-[12.5px] text-ink-soft leading-relaxed">{annex.description}</p>
                </div>
                <ul className="divide-y divide-rule flex-1">
                  {annex.items.map((item) => (
                    <li key={item.label}>
                      <button
                        onClick={() => onNavigate(item.route)}
                        className="w-full text-left px-6 py-3.5 hover:bg-paper transition-colors group"
                      >
                        <span className="flex items-center justify-between gap-3">
                          <span className="text-[13.5px] font-semibold text-ink group-hover:text-forest">{item.label}</span>
                          <ChevronRight className="w-3.5 h-3.5 text-faint shrink-0" aria-hidden="true" />
                        </span>
                        <span className="block text-[11.5px] text-muted mt-0.5 leading-snug">{item.note}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => onNavigate(annex.route)}
                  className="px-6 py-3 border-t border-rule font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-forest text-left hover:bg-forest/5 transition-colors"
                >
                  Open the {annex.title.toLowerCase()}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Policy note */}
      <section className="bg-surface border-t border-rule">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row gap-4 items-start">
          <ShieldCheck className="w-5 h-5 text-forest shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-[12px] leading-relaxed text-muted max-w-4xl">
            <strong className="text-ink">Collection policy.</strong> Taught material is reviewed on a scheduled
            cycle and carries a named owner, reviewer and review date. Reference material states its assumptions.
            Practice rooms use fictional prices throughout. Archives distinguish verifiable public fact from
            hypothetical illustration. Nothing in the collection recommends a security, and nothing promises a
            return. Last revised 4 December 2026.
          </p>
        </div>
      </section>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* SINGLE WING                                                         */
/* ------------------------------------------------------------------ */
export const WingPage: React.FC<{ wing: Wing; onNavigate: (p: PageRoute) => void }> = ({ wing, onNavigate }) => {
  const [openShelf, setOpenShelf] = useState<string>(wing.shelves[0]?.id ?? '');
  const a = ACCENT[wing.accent];
  const index = WINGS.findIndex((w) => w.id === wing.id);
  const prev = WINGS[index - 1];
  const next = WINGS[index + 1];

  return (
    <div>
      <LibraryMasthead
        kicker={`The Library - Wing ${wing.numeral} of ${WINGS.length}`}
        title={wing.title}
        subtitle={wing.subtitle}
        intro={wing.intro}
        meta={[`${wing.shelves.length} shelves`, wing.shelfLabel, 'South African English', 'Illustrative data throughout']}
        image={(['reading-room', 'archive-desk', 'engraving', 'library-hero'] as PlateName[])[index % 4]}
      >
        <div className="mt-7 flex flex-wrap gap-2">
          <button
            onClick={() => onNavigate('library')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-paper/25 text-paper text-[12.5px] font-semibold hover:bg-paper/10 transition-colors"
          >
            <Library className="w-3.5 h-3.5" aria-hidden="true" />
            All wings
          </button>
          <button
            onClick={() => onNavigate('reference')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-paper/25 text-paper text-[12.5px] font-semibold hover:bg-paper/10 transition-colors"
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            Reference desk
          </button>
        </div>
      </LibraryMasthead>

      <section className="bg-paper">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-10">
          {/* Policy note for the wing */}
          {wing.note && (
            <div className="mb-8 p-4 rounded-sm border border-rule border-l-4 border-l-brass bg-subtle flex items-start gap-3">
              <Info className="w-4 h-4 text-brass-ink shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-[12.5px] leading-relaxed text-ink-soft">{wing.note}</p>
            </div>
          )}

          <div className="flex items-baseline justify-between border-b-2 border-ink/15 pb-2 mb-6">
            <h2 className="font-editorial text-2xl text-ink">Shelves in this wing</h2>
            <span className="font-mono-num text-[11px] uppercase tracking-[0.14em] text-faint">
              {wing.shelves.length} shelves
            </span>
          </div>

          <div className="space-y-3">
            {wing.shelves.map((shelf: Shelf, i: number) => {
              const open = openShelf === shelf.id;
              return (
                <Reveal key={shelf.id} delay={i * 55} distance={12}>
                <article className="rounded-sm border border-rule bg-surface overflow-hidden">
                  <button
                    onClick={() => setOpenShelf(open ? '' : shelf.id)}
                    aria-expanded={open}
                    className="w-full text-left px-5 sm:px-6 py-4 flex items-start gap-4 hover:bg-paper transition-colors"
                  >
                    <span className="font-mono-num text-[11px] text-faint mt-1 w-10 shrink-0">
                      {wing.numeral}.{i + 1}
                    </span>
                    <span className="flex-1">
                      <span className="flex flex-wrap items-center gap-2.5">
                        <span className="font-editorial text-xl text-ink">{shelf.title}</span>
                        <LevelMark level={shelf.level} />
                      </span>
                      <span className="block mt-1 text-[12.5px] text-muted leading-relaxed">{shelf.summary}</span>
                    </span>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 mt-1 transition-transform ${open ? 'rotate-90 text-forest' : 'text-faint'}`}
                      aria-hidden="true"
                    />
                  </button>

                  {open && (
                    <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-rule animate-fade-in">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        <div className="lg:col-span-7">
                          <p className="font-mono-num text-[10px] uppercase tracking-[0.16em] text-faint mb-2.5">
                            What this shelf covers
                          </p>
                          <ul className="space-y-2">
                            {shelf.bullets.map((b) => (
                              <li key={b} className="flex items-start gap-2.5 text-[13px] text-ink-soft leading-relaxed">
                                <span className="w-1 h-1 rounded-full bg-forest mt-2 shrink-0" aria-hidden="true" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="lg:col-span-5 space-y-3">
                          {shelf.caution && (
                            <div className="p-3.5 rounded-sm bg-subtle border border-rule">
                              <p className="flex items-center gap-1.5 font-mono-num text-[9.5px] uppercase tracking-[0.14em] text-brass-ink mb-1.5">
                                <AlertTriangle className="w-3 h-3" aria-hidden="true" />
                                Read with care
                              </p>
                              <p className="text-[12px] text-ink-soft leading-relaxed">{shelf.caution}</p>
                            </div>
                          )}
                          <button
                            onClick={() => onNavigate(shelf.route)}
                            className={`w-full text-left px-4 py-3 rounded-sm border border-rule hover:border-ink/40 transition-colors ${a.chip}`}
                          >
                            <span className="flex items-center justify-between gap-2 text-[12.5px] font-semibold">
                              Open the reading and exercises
                              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            </span>
                            <span className="block mt-1 font-mono-num text-[10px] uppercase tracking-[0.12em] opacity-70">
                              Shelf {wing.numeral}.{i + 1}
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
                </Reveal>
              );
            })}
          </div>

          {/* Reading order / adjacent wings */}
          <nav aria-label="Wing navigation" className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {prev ? (
              <button
                onClick={() => onNavigate(prev.route)}
                className="text-left p-5 rounded-sm border border-rule bg-surface hover:border-ink/35 transition-colors group"
              >
                <span className="flex items-center gap-1.5 font-mono-num text-[10px] uppercase tracking-[0.16em] text-faint">
                  <ArrowLeft className="w-3 h-3" aria-hidden="true" />
                  Previous wing
                </span>
                <span className="block mt-1.5 font-editorial text-lg text-ink group-hover:text-forest">
                  {prev.numeral}. {prev.title}
                </span>
              </button>
            ) : (
              <button
                onClick={() => onNavigate('library')}
                className="text-left p-5 rounded-sm border border-rule bg-surface hover:border-ink/35 transition-colors"
              >
                <span className="block font-mono-num text-[10px] uppercase tracking-[0.16em] text-faint">Back to</span>
                <span className="block mt-1.5 font-editorial text-lg text-ink">The library index</span>
              </button>
            )}
            {next ? (
              <button
                onClick={() => onNavigate(next.route)}
                className="text-right p-5 rounded-sm border border-rule bg-surface hover:border-ink/35 transition-colors group sm:col-start-2"
              >
                <span className="flex items-center justify-end gap-1.5 font-mono-num text-[10px] uppercase tracking-[0.16em] text-faint">
                  Next wing
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </span>
                <span className="block mt-1.5 font-editorial text-lg text-ink group-hover:text-forest">
                  {next.numeral}. {next.title}
                </span>
              </button>
            ) : (
              <button
                onClick={() => onNavigate('practice')}
                className="text-right p-5 rounded-sm border border-rule bg-surface hover:border-ink/35 transition-colors sm:col-start-2"
              >
                <span className="block font-mono-num text-[10px] uppercase tracking-[0.16em] text-faint">Next</span>
                <span className="block mt-1.5 font-editorial text-lg text-ink">Practice rooms</span>
              </button>
            )}
          </nav>
        </div>
      </section>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* REFERENCE DESK                                                      */
/* ------------------------------------------------------------------ */
export const ReferencePage: React.FC<{ onNavigate: (p: PageRoute) => void }> = ({ onNavigate }) => {
  const groups = Array.from(new Set(CALCULATORS.map((c) => c.group)));
  return (
    <div>
      <LibraryMasthead
        kicker="The Library - Reference"
        title="The Reference Desk"
        subtitle="Definitions, arithmetic and market-data study. Consulted, not read cover to cover."
        intro="Reference material answers a question quickly and shows its assumptions. Every calculator states its formula and its limits. The market terminal uses fictional instruments so that nothing here can be mistaken for live trading data."
        meta={[`${GLOSSARY_ALL.length} dictionary terms`, `${CALCULATORS.length} calculators`, 'Market terminal', 'Revised December 2026']}
        image="engraving"
      />

      <section className="bg-paper">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-12 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: ScrollText,
                title: 'Glossary',
                route: 'glossary' as PageRoute,
                body: 'Terms defined in plain English, each with an example, a formula where one exists, why it matters and the common beginner mistake.',
                note: 'A to Z, searchable',
              },
              {
                icon: Calculator,
                title: 'Calculators',
                route: 'calculators' as PageRoute,
                body: 'From loss recovery to market capitalisation and retirement projections. Inputs explained, formula shown, arithmetic worked step by step.',
                note: `${CALCULATORS.length} tools in ${groups.length} groups`,
              },
              {
                icon: LineChart,
                title: 'Market terminal',
                route: 'terminal' as PageRoute,
                body: 'A watchlist, screener, announcement feed and research journal. Every instrument is fictional and labelled as such.',
                note: 'No live data',
              },
            ].map((x) => {
              const Icon = x.icon;
              return (
                <button
                  key={x.title}
                  onClick={() => onNavigate(x.route)}
                  className="text-left p-6 rounded-sm border border-rule bg-surface hover:border-ink/35 transition-colors group"
                >
                  <Icon className="w-5 h-5 text-forest mb-3" aria-hidden="true" />
                  <h2 className="font-editorial text-2xl text-ink group-hover:underline decoration-1 underline-offset-4">
                    {x.title}
                  </h2>
                  <p className="mt-2 text-[13px] text-ink-soft leading-relaxed">{x.body}</p>
                  <p className="mt-3 pt-3 border-t border-rule font-mono-num text-[10px] uppercase tracking-[0.14em] text-faint">
                    {x.note}
                  </p>
                </button>
              );
            })}
          </div>

          <div>
            <SectionRule label="Calculator index" count={`${CALCULATORS.length} tools`} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2">
              {groups.map((g) => (
                <div key={g}>
                  <p className="font-mono-num text-[10px] uppercase tracking-[0.16em] text-brass-ink py-2 border-b border-rule">
                    {g}
                  </p>
                  <ul className="py-1">
                    {CALCULATORS.filter((c) => c.group === g).map((c) => (
                      <li key={c.id}>
                        <button
                          onClick={() => onNavigate('calculators')}
                          className="w-full text-left py-1.5 text-[12.5px] text-ink-soft hover:text-forest transition-colors"
                        >
                          {c.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-sm border border-rule bg-subtle flex items-start gap-3">
            <Info className="w-4 h-4 text-forest shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-[12px] leading-relaxed text-ink-soft">
              <strong className="text-ink">Reference, not advice.</strong> A calculator produces an illustrative
              figure from the assumptions you enter. It does not produce a recommendation, and it does not know your
              circumstances. Tax figures are deliberately not hardcoded; confirm the current year's rules with SARS.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* ARCHIVES                                                            */
/* ------------------------------------------------------------------ */
export const ArchivesPage: React.FC<{ onNavigate: (p: PageRoute) => void }> = ({ onNavigate }) => (
  <div>
    <LibraryMasthead
      kicker="The Library - Archives"
      title="The Archives"
      subtitle="Recorded cases, ownership structures, corporate actions and fraud."
      intro="Archived material is kept for study after the fact. Every case states which figures are verifiable public facts and which are hypothetical illustrations. We do not publish accusations about named individuals or businesses without lawful, verified and reviewed evidence."
      meta={[`${CASE_STUDIES.length} recorded cases`, 'Facts labelled', 'No confidential information']}
      image="archive-desk"
    >
      <div className="mt-8">
        <button
          onClick={() => onNavigate('case-studies')}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-brass text-oxford-deep text-[13px] font-semibold hover:bg-brass/85 transition-colors"
        >
          <FolderOpen className="w-4 h-4" aria-hidden="true" />
          Open the case files
        </button>
      </div>
    </LibraryMasthead>

    <section className="bg-paper">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-12 space-y-10">
        <div>
          <SectionRule label="Catalogue of recorded cases" count={`${CASE_STUDIES.length} files`} />
          <div className="rounded-sm border border-rule overflow-hidden bg-surface">
            <div className="hidden sm:grid grid-cols-12 gap-4 px-5 py-2.5 bg-subtle border-b border-rule font-mono-num text-[10px] uppercase tracking-[0.14em] text-faint">
              <div className="col-span-1">Ref</div>
              <div className="col-span-6">Case</div>
              <div className="col-span-3">Category</div>
              <div className="col-span-2 text-right">Level</div>
            </div>
            <ul className="divide-y divide-rule">
              {CASE_STUDIES.map((cs, i) => (
                <li key={cs.id}>
                  <button
                    onClick={() => onNavigate('case-studies')}
                    className="w-full text-left px-5 py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline hover:bg-paper transition-colors group"
                  >
                    <span className="sm:col-span-1 font-mono-num text-[11px] text-faint">
                      ARC-{String(i + 1).padStart(3, '0')}
                    </span>
                    <span className="sm:col-span-6 font-editorial text-lg text-ink group-hover:text-forest leading-snug">
                      {cs.title}
                    </span>
                    <span className="sm:col-span-3 text-[11.5px] text-muted">{cs.category}</span>
                    <span className="sm:col-span-2 sm:text-right font-mono-num text-[10.5px] uppercase tracking-[0.1em] text-faint">
                      Level {cs.level}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-6 rounded-sm border border-rule bg-surface">
            <BookMarked className="w-5 h-5 text-burgundy mb-3" aria-hidden="true" />
            <h2 className="font-editorial text-xl text-ink">What belongs in the archives</h2>
            <ul className="mt-3 space-y-2 text-[13px] text-ink-soft">
              <li>Employee and broad-based ownership schemes, described structurally</li>
              <li>Dividend changes, rights issues, splits and consolidations</li>
              <li>Delistings, takeovers and schemes of arrangement</li>
              <li>Business failures and turnarounds, with the statements that preceded them</li>
              <li>Investment fraud patterns, described without naming unproven parties</li>
            </ul>
          </div>
          <div className="p-6 rounded-sm border border-rule bg-surface">
            <ShieldCheck className="w-5 h-5 text-forest mb-3" aria-hidden="true" />
            <h2 className="font-editorial text-xl text-ink">Archive standards</h2>
            <ul className="mt-3 space-y-2 text-[13px] text-ink-soft">
              <li>Public information only, with a stated source</li>
              <li>Hypothetical figures marked at the point where they appear</li>
              <li>No confidential information and no implied endorsement</li>
              <li>Descriptions of structure, not assessments of merit</li>
              <li>A review date on every file, and a correction route</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => onNavigate('case-studies')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-forest text-white text-[13px] font-semibold hover:bg-forest-deep transition-colors"
          >
            Read the case studies
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            onClick={() => onNavigate('agm-school')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-sm border border-rule text-ink text-[13px] font-semibold hover:border-ink/40 transition-colors"
          >
            <GraduationCap className="w-4 h-4" aria-hidden="true" />
            Visit the AGM simulation
          </button>
        </div>
      </div>
    </section>
  </div>
);
