import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ShieldCheck,
  Library,
  GraduationCap,
} from 'lucide-react';
import { PageRoute, Lesson } from '../types';
import { WINGS, SHELF_COUNT, Wing } from '../data/library';
import { LEVELS, TOTAL_LESSONS, CORE_TRUTHS, SCHOOLS, COMPLETION_STATEMENT } from '../data/curriculum';
import { LESSONS } from '../data/lessons';
import { FAQS_ALL } from '../data/glossary';
import { CALCULATORS } from '../data/tools';
import { Reveal, CountUp, Marquee, Tilt, useSpotlight } from '../components/motion';
import {
  Crest,
  ArchColonnade,
  ContourField,
  RuleOrnament,
  EngravedChart,
  StudyCandles,
  AllocationRing,
  Grain,
  Motes,
  ChapterMark,
  WarningSeal,
} from '../components/Ornaments';
import { asset } from '../lib/assets';

interface HomePageProps {
  onNavigate: (p: PageRoute) => void;
  onOpenLesson: (l: Lesson) => void;
  onOpenAssessment: () => void;
  onOpenFirstShare: () => void;
}

const WING_IMAGES = [
  asset('/images/reading-room.jpg'),
  asset('/images/archive-desk.jpg'),
  asset('/images/engraving.jpg'),
  asset('/images/library-hero.jpg'),
  asset('/images/archive-desk.jpg'),
  asset('/images/reading-room.jpg'),
  asset('/images/engraving.jpg'),
];

const SectionHead: React.FC<{
  numeral: string;
  label: string;
  title: React.ReactNode;
  intro?: string;
  action?: { label: string; onClick: () => void };
  tone?: 'paper' | 'oxford';
}> = ({ numeral, label, title, intro, action, tone = 'oxford' }) => (
  <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
    <div className="max-w-2xl">
      <ChapterMark numeral={numeral} label={label} tone={tone} />
      <h2
        className={`mt-4 font-editorial text-3xl sm:text-[2.9rem] leading-[1.12] ${
          tone === 'paper' ? 'text-paper' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-3 text-[14.5px] leading-relaxed ${tone === 'paper' ? 'text-paper/70' : 'text-ink-soft'}`}>
          {intro}
        </p>
      )}
    </div>
    {action && (
      <button
        onClick={action.onClick}
        className={`ow-link font-mono-num text-[10.5px] uppercase tracking-[0.18em] shrink-0 pb-1 ${
          tone === 'paper' ? 'text-brass-light' : 'text-forest'
        }`}
      >
        {action.label}
        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    )}
  </div>
);

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenLesson,
  onOpenAssessment,
  onOpenFirstShare,
}) => {
  const lesson1 = LESSONS[0];
  const lesson4 = LESSONS[3];
  const spotlight = useSpotlight();

  const heroStats = [
    { value: WINGS.length, label: 'Wings', suffix: '' },
    { value: SHELF_COUNT, label: 'Shelves', suffix: '' },
    { value: SCHOOLS.length, label: 'Courses', suffix: '' },
    { value: TOTAL_LESSONS, label: 'Lessons', suffix: '' },
  ];

  return (
    <div className="bg-paper">
      {/* ================================================================= */}
      {/* I. HERO                                                           */}
      {/* ================================================================= */}
      <section
        ref={spotlight.ref}
        onPointerMove={spotlight.onMove}
        className="on-dark relative isolate overflow-hidden bg-oxford text-paper min-h-[86vh] flex flex-col justify-between"
      >
        <div className="absolute inset-0 -z-10">
          <img
            src={asset('/images/library-hero.jpg')}
            alt="A grand academic library at dusk, with tall oak shelves and warm brass reading lamps"
            className="h-full w-full object-cover ow-kenburns"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-oxford-deep via-oxford/92 to-oxford/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-oxford-deep via-transparent to-oxford-deep/70" />
          <div
            className="absolute inset-0 opacity-60 transition-opacity duration-700"
            style={{
              background:
                'radial-gradient(560px circle at var(--mx, 68%) var(--my, 30%), rgba(194,160,90,0.16), transparent 62%)',
            }}
            aria-hidden="true"
          />
          <Grain opacity={0.05} />
          <Motes count={16} />
        </div>

        <div className="ow-hairline-gold w-full" aria-hidden="true" />

        <div className="mx-auto w-full max-w-[1220px] px-4 sm:px-6 pt-12 sm:pt-16 pb-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left: the address */}
          <div className="lg:col-span-8">
            <div className="ow-hero-line flex items-center gap-4" style={{ animationDelay: '80ms' }}>
              <Crest className="h-12 w-10 shrink-0" tone="paper" />
              <div className="border-l border-paper/20 pl-4">
                <p className="font-mono-num text-[9.5px] sm:text-[10px] uppercase tracking-[0.26em] text-brass-light">
                  South African Library of Investor Education
                </p>
                <p className="mt-1 font-mono-num text-[9.5px] uppercase tracking-[0.18em] text-paper/65">
                  Established MMXXVI · Johannesburg
                </p>
              </div>
            </div>

            <h1 className="ow-hero-line mt-8 font-editorial text-[2.7rem] sm:text-6xl lg:text-[4.6rem] leading-[0.98] tracking-[-0.02em] text-paper" style={{ animationDelay: '180ms' }}>
              Learn money and
              <br />
              investing{' '}
              <em className="ow-foil font-editorial italic">from zero.</em>
            </h1>

            <p className="ow-hero-line mt-7 max-w-xl text-[15px] sm:text-[17px] leading-relaxed text-paper/75" style={{ animationDelay: '280ms' }}>
              A structured collection for people who intend to understand. No stock hype, no guaranteed
              wealth, no unexplained jargon. Begin with what a share is and finish able to read a set of
              financial statements.
            </p>

            <div className="ow-hero-line mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: '380ms' }}>
              <button
                onClick={() => onNavigate('library')}
                className="group inline-flex items-center gap-3 rounded-sm bg-brass px-6 py-3.5 text-[13px] font-semibold text-oxford-deep transition-all hover:bg-brass-light"
              >
                <Library className="h-4 w-4" aria-hidden="true" />
                Enter the library
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </button>
              <button
                onClick={() => onOpenLesson(lesson1)}
                className="inline-flex items-center gap-2.5 rounded-sm border border-paper/25 px-6 py-3.5 text-[13px] font-semibold text-paper transition-colors hover:border-brass/60 hover:bg-paper/[0.06]"
              >
                <BookOpen className="h-4 w-4 text-brass-light" aria-hidden="true" />
                Read Lesson 1
              </button>
            </div>

            <div className="ow-hero-line mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono-num text-[10px] uppercase tracking-[0.16em] text-paper/65" style={{ animationDelay: '480ms' }}>
              <span>No account required</span>
              <span className="h-3 w-px bg-paper/20" aria-hidden="true" />
              <span>Free to read</span>
              <span className="h-3 w-px bg-paper/20" aria-hidden="true" />
              <span>Revised October 2026</span>
            </div>
          </div>

          {/* Right: catalogue slip */}
          <div className="lg:col-span-4 lg:pl-6">
            <Reveal from="right" delay={280}>
              <div className="relative border border-paper/20 bg-oxford-deep/55 backdrop-blur-[2px] px-6 py-6">
                <span className="absolute -top-px left-0 h-px w-16 bg-brass" aria-hidden="true" />
                <div className="flex items-start justify-between">
                  <p className="font-mono-num text-[9.5px] uppercase tracking-[0.22em] text-brass-light">
                    Catalogue slip
                  </p>
                  <span className="font-mono-num text-[9px] text-paper/65">OW·2026</span>
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-5">
                  {heroStats.map((s) => (
                    <div key={s.label}>
                      <dd className="font-editorial text-3xl leading-none text-paper">
                        <CountUp to={s.value} suffix={s.suffix} />
                      </dd>
                      <dt className="mt-1.5 font-mono-num text-[9px] uppercase tracking-[0.18em] text-paper/65">
                        {s.label}
                      </dt>
                    </div>
                  ))}
                </dl>

                <div className="mt-5 h-px bg-paper/15" aria-hidden="true" />
                <p className="mt-4 font-editorial text-[15px] italic leading-snug text-paper/70">
                  &ldquo;We do not promise wealth. We teach how money and investing actually work.&rdquo;
                </p>
                <button
                  onClick={() => onOpenAssessment()}
                  className="mt-5 flex w-full items-center justify-between gap-2 border border-paper/20 px-3.5 py-2.5 font-mono-num text-[10px] uppercase tracking-[0.14em] text-paper/70 transition-colors hover:border-brass/60 hover:text-brass-light"
                >
                  Find your starting level
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Bottom rail */}
        <div className="mx-auto w-full max-w-[1220px] px-4 sm:px-6 pb-7 flex items-end justify-between gap-6">
          <div className="hidden sm:flex items-center gap-3 text-paper/65">
            <span className="ow-scroll-cue" aria-hidden="true" />
            <span className="font-mono-num text-[9px] uppercase tracking-[0.22em]">Scroll</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono-num text-[9.5px] uppercase tracking-[0.16em] text-paper/65">
            <span className="text-brass-light">Seven wings</span>
            <span className="h-3 w-px bg-paper/20" aria-hidden="true" />
            <span>Foundations to advanced analysis</span>
            <span className="h-3 w-px bg-paper/20" aria-hidden="true" />
            <span>Reference · Practice · Archives</span>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* II. WING TICKER                                                   */}
      {/* ================================================================= */}
      <div className="on-dark border-y border-paper/10 bg-oxford-deep text-brass-light">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6">
          <Marquee
            className="py-3 font-mono-num text-[10px] uppercase tracking-[0.24em]"
            items={WINGS.map((w) => `${w.numeral} · ${w.title}`)}
            separator={<span className="text-brass/40">◆</span>}
          />
        </div>
      </div>

      {/* ================================================================= */}
      {/* III. PROSPECTUS                                                   */}
      {/* ================================================================= */}
      <section className="relative ow-paper-texture border-b border-rule">
        <ArchColonnade className="pointer-events-none absolute right-0 bottom-0 h-64 w-[46%] text-forest" opacity={0.045} />
        <div className="relative mx-auto max-w-[1220px] px-4 sm:px-6 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <ChapterMark numeral="§" label="Prospectus" />
              <h2 className="mt-4 font-editorial text-3xl sm:text-[2.65rem] leading-[1.14] text-ink max-w-xl">
                A library for people who intend to understand, not to be sold to.
              </h2>
            </Reveal>
            <Reveal delay={110}>
              <p className="ow-dropcap mt-6 text-[15px] leading-[1.85] text-ink-soft max-w-xl">
                The collection is arranged so that a reader who knows nothing can begin at Wing I, Shelf 1
                and finish able to read a set of financial statements and test an investment thesis. Taught
                material lives in the wings. Definitions and arithmetic live at the reference desk. Exercises
                have their own rooms, and recorded cases are kept in the archives.
              </p>
              <p className="mt-4 text-[15px] leading-[1.85] text-ink-soft max-w-xl">
                Nothing in the collection recommends a security. Nothing promises a return. Every chart is
                either labelled as fictional or cited, and every shelf states what it cannot tell you.
              </p>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4">
                {[
                  { k: `${CALCULATORS.length}`, v: 'Calculators with formulas shown' },
                  { k: '28', v: 'Field company research template' },
                  { k: '5', v: 'Study levels' },
                ].map((s) => (
                  <div key={s.v} className="border-t border-rule-strong pt-2.5">
                    <div className="font-editorial text-2xl text-forest">{s.k}</div>
                    <div className="mt-0.5 text-[11.5px] leading-snug text-muted">{s.v}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:pl-10 lg:border-l border-rule">
            <Reveal from="right" delay={140}>
              <p className="font-mono-num text-[9.5px] uppercase tracking-[0.22em] text-brass-ink">
                The collection at a glance
              </p>
              <dl className="mt-4 divide-y divide-rule">
                {[
                  { k: 'Wings of study', v: WINGS.length },
                  { k: 'Numbered shelves', v: SHELF_COUNT },
                  { k: 'Courses and modules', v: SCHOOLS.length },
                  { k: 'Individual lessons', v: TOTAL_LESSONS },
                  { k: 'Reference calculators', v: CALCULATORS.length },
                  { k: 'Recorded study levels', v: LEVELS.length },
                ].map((row) => (
                  <div key={row.k} className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-[13px] text-ink-soft">{row.k}</dt>
                    <dd className="font-mono-num text-[15px] font-semibold text-ink">
                      <CountUp to={row.v} />
                    </dd>
                  </div>
                ))}
              </dl>
              <RuleOrnament className="mt-6" />
              <p className="mt-4 text-[11px] leading-relaxed text-muted">
                Revised 4 October 2026 · Next scheduled review April 2027 · Jurisdiction: South Africa.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* IV. THE SEVEN WINGS                                               */}
      {/* ================================================================= */}
      <section className="bg-surface border-b border-rule">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 py-16 sm:py-20">
          <Reveal>
            <SectionHead
              numeral="I to VII"
              label="The reading sequence"
              title={
                <>
                  Seven wings, arranged to be <em className="font-editorial italic text-forest">read in order.</em>
                </>
              }
              intro="Start at the first shelf of the first wing. Each shelf lists what it covers, its study level and what it cannot tell you."
              action={{ label: 'Full library index', onClick: () => onNavigate('library') }}
            />
          </Reveal>

          <div className="mt-10 border-t border-rule-strong">
            {WINGS.map((wing: Wing, i) => (
              <Reveal key={wing.id} delay={i * 45} distance={14}>
                <button
                  onClick={() => onNavigate(wing.route)}
                  className="ow-wing-row group relative grid w-full grid-cols-12 items-center gap-3 sm:gap-5 border-b border-rule py-5 sm:py-6 text-left"
                >
                  <span className="col-span-2 sm:col-span-1 font-editorial text-2xl sm:text-3xl text-faint transition-colors group-hover:text-brass-ink">
                    {wing.numeral}
                  </span>
                  <span className="col-span-10 sm:col-span-4">
                    <span className="ow-wing-title block font-editorial text-xl sm:text-2xl text-ink">{wing.title}</span>
                    <span className="mt-1 block font-mono-num text-[9.5px] uppercase tracking-[0.16em] text-faint sm:hidden">
                      {wing.shelves.length} shelves
                    </span>
                  </span>
                  <span className="ow-wing-sub col-span-9 col-start-3 sm:col-span-5 sm:col-start-auto text-[12.5px] leading-relaxed text-muted">
                    {wing.subtitle}
                  </span>
                  <span className="col-span-1 hidden sm:block text-right font-mono-num text-[10px] uppercase tracking-[0.12em] text-faint">
                    {String(wing.shelves.length).padStart(2, '0')} sh.
                  </span>
                  <span className="col-span-12 sm:col-span-1 flex justify-end">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-rule transition-all group-hover:border-forest group-hover:bg-forest group-hover:text-paper">
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </span>

                  {/* hover / focus preview, desktop only */}
                  <span className="ow-preview absolute right-[16%] top-1/2 z-20 hidden h-[128px] w-[196px] -translate-y-1/2 lg:block">
                    <span className="ow-frame relative block h-full w-full overflow-hidden border border-rule-strong bg-paper shadow-[0_18px_38px_-20px_rgba(21,36,61,0.45)]">
                      <img
                        src={WING_IMAGES[i % WING_IMAGES.length]}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute inset-x-0 bottom-0 bg-oxford/85 px-2.5 py-1.5 font-mono-num text-[8.5px] uppercase tracking-[0.16em] text-paper/85">
                        Wing {wing.numeral} · {wing.shelfLabel}
                      </span>
                    </span>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>

          <Reveal delay={80}>
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-[12px] text-muted">
                Not sure where to begin? The orientation course assumes absolutely no prior knowledge.
              </p>
              <button
                onClick={() => onNavigate('start-here')}
                className="ow-link font-mono-num text-[10px] uppercase tracking-[0.18em] text-forest"
              >
                Begin at Wing I, Shelf 1 <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================================= */}
      {/* V. EXHIBITION                                                     */}
      {/* ================================================================= */}
      <section className="on-dark relative overflow-hidden bg-oxford text-paper">
        <ContourField className="pointer-events-none absolute -left-32 top-0 h-[700px] w-[700px] text-brass" opacity={0.1} />
        <div className="relative mx-auto max-w-[1220px] px-4 sm:px-6 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <Reveal>
              <ChapterMark numeral="✦" label="Current exhibition" tone="paper" />
              <h2 className="mt-4 font-editorial text-3xl sm:text-[2.7rem] leading-[1.12] text-paper">
                Owning something is not the same as understanding it.
              </h2>
            </Reveal>
            <Reveal delay={110}>
              <p className="mt-5 text-[14.5px] leading-[1.85] text-paper/72 max-w-xl">
                Someone can hold shares for five, ten or twenty years and still not know what they own, what
                determines its value, where returns come from, or how company performance reaches them. That
                is a financial literacy problem, not a share problem. It is the problem this library exists
                to solve.
              </p>
              <ul className="mt-7 space-y-3.5">
                {[
                  'What you own, and what ownership actually entitles you to',
                  'Where a return comes from, and where it can disappear',
                  'How to read a results announcement without a glossary open',
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-[13.5px] text-paper/85">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-brass" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() => onNavigate('start-here')}
                  className="inline-flex items-center gap-2 rounded-sm bg-brass px-5 py-3 text-[12.5px] font-semibold text-oxford-deep transition-colors hover:bg-brass-light"
                >
                  Enter the orientation course
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  onClick={() => onOpenFirstShare()}
                  className="inline-flex items-center gap-2 rounded-sm border border-paper/25 px-5 py-3 text-[12.5px] font-semibold text-paper transition-colors hover:border-brass/60 hover:bg-paper/[0.06]"
                >
                  How to buy a first share
                </button>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <Reveal from="right" delay={120}>
              <figure className="relative">
                <div className="ow-frame relative overflow-hidden border border-paper/20 bg-oxford-deep">
                  <img
                    src={asset('/images/archive-desk.jpg')}
                    alt="An archivist's desk with an open ledger, a brass pen and cloth-bound financial volumes"
                    loading="lazy"
                    className="h-[320px] w-full object-cover sm:h-[420px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-oxford-deep/70 via-transparent to-transparent" />
                </div>
                <figcaption className="mt-4 flex items-start justify-between gap-4 border-t border-paper/15 pt-3">
                  <span className="font-mono-num text-[9px] uppercase tracking-[0.18em] text-paper/65">
                    Plate I · The archive desk
                  </span>
                  <span className="font-editorial text-[13px] italic text-paper/70">
                    Facts are recorded. Interpretations are argued.
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* VI. INSTRUMENTS                                                   */}
      {/* ================================================================= */}
      <section className="ow-paper-texture border-b border-rule">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 py-16 sm:py-20">
          <Reveal>
            <SectionHead
              numeral="§"
              label="Outside the reading sequence"
              title={
                <>
                  Consult. <em className="font-editorial italic text-forest">Practise.</em> Then read again.
                </>
              }
              intro="Reference material, practice rooms and the study terminal are used differently from a lesson, so they live outside the wings."
              action={{ label: 'Reference desk', onClick: () => onNavigate('reference') }}
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                n: '01',
                title: 'The Reference Desk',
                body: 'Definitions, formulas and nineteen calculators. Each tool states its assumptions and shows its arithmetic step by step.',
                route: 'reference' as PageRoute,
                graphic: <EngravedChart className="h-full w-full" />,
                caption: 'Compound growth, illustrated',
              },
              {
                n: '02',
                title: 'Practice Rooms',
                body: 'A virtual portfolio with fictional prices, a statement lab with deliberate warning signs, and a simulated annual general meeting.',
                route: 'practice' as PageRoute,
                graphic: <AllocationRing className="mx-auto h-full max-h-[150px] w-auto" />,
                caption: 'Allocation, not prescription',
              },
              {
                n: '03',
                title: 'Chart Literacy',
                body: 'Price bars, trend and levels taught as descriptions of recorded activity, with the limitations printed on every shelf.',
                route: 'library-technical-analysis' as PageRoute,
                graphic: <StudyCandles className="h-full w-full" />,
                caption: 'Illustrative, fictional data',
              },
            ].map((card, i) => (
              <Reveal key={card.title} delay={i * 90} className="h-full">
                <Tilt max={4} className="h-full">
                  <button
                    onClick={() => onNavigate(card.route)}
                    className="ow-card group flex h-full w-full flex-col border border-rule bg-surface text-left"
                  >
                    <span className="flex items-center justify-between border-b border-rule px-5 py-2.5">
                      <span className="font-mono-num text-[9px] uppercase tracking-[0.2em] text-faint">{card.n}</span>
                      <span className="font-mono-num text-[9px] uppercase tracking-[0.14em] text-brass-ink">{card.caption}</span>
                    </span>
                    <span className="flex h-[164px] items-center justify-center border-b border-rule bg-subtle/60 px-6">
                      {card.graphic}
                    </span>
                    <span className="flex flex-1 flex-col px-5 py-5">
                      <span className="font-editorial text-xl text-ink transition-colors group-hover:text-forest">{card.title}</span>
                      <span className="mt-2 flex-1 text-[12.5px] leading-relaxed text-ink-soft">{card.body}</span>
                      <span className="mt-4 inline-flex items-center gap-1.5 font-mono-num text-[9.5px] uppercase tracking-[0.16em] text-forest">
                        Open <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </span>
                  </button>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* VII. MANIFESTO                                                    */}
      {/* ================================================================= */}
      <section className="on-dark relative overflow-hidden bg-oxford-deep text-paper">
        <div className="pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden="true">
          <Crest className="absolute left-1/2 top-1/2 h-[560px] w-[470px] -translate-x-1/2 -translate-y-1/2" tone="paper" />
        </div>
        <div className="relative mx-auto max-w-[1000px] px-4 sm:px-6 py-16 sm:py-20 text-center">
          <Reveal>
            <RuleOrnament className="mx-auto max-w-[220px]" />
            <blockquote className="mt-7 font-editorial text-2xl sm:text-[2.5rem] leading-[1.28] text-paper">
              &ldquo;We do not promise wealth. We teach people how money and investing
              <em className="font-editorial italic text-brass-light"> actually work.</em>&rdquo;
            </blockquote>
            <p className="mt-5 font-mono-num text-[9.5px] uppercase tracking-[0.24em] text-paper/65">
              The central promise of the academy
            </p>
            <RuleOrnament className="mx-auto mt-8 max-w-[220px]" />
          </Reveal>

          <Reveal delay={140}>
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3 text-left">
              {CORE_TRUTHS.slice(0, 8).map((t) => (
                <p key={t} className="flex items-start gap-3 border-b border-paper/10 pb-2.5 text-[12.5px] leading-snug text-paper/65">
                  <span className="mt-[6px] h-1 w-1 shrink-0 rotate-45 bg-brass" aria-hidden="true" />
                  {t}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================================= */}
      {/* VIII. STUDY PATH                                                  */}
      {/* ================================================================= */}
      <section className="bg-surface border-b border-rule">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 py-16 sm:py-20">
          <Reveal>
            <SectionHead
              numeral="V"
              label="The reading path"
              title={
                <>
                  Five levels, one continuum.
                </>
              }
              intro="Each level has lessons, worked examples, a knowledge check and an assessment. We never describe a learner as an adviser or an analyst for completing one."
              action={{ label: 'Full study paths', onClick: () => onNavigate('learning-paths') }}
            />
          </Reveal>

          <div className="mt-12 relative">
            <div className="absolute left-[15px] top-2 bottom-2 w-px bg-rule lg:left-0 lg:right-0 lg:top-[15px] lg:bottom-auto lg:h-px lg:w-auto" aria-hidden="true" />
            <ol className="relative grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-4">
              {LEVELS.map((l, i) => (
                <Reveal as="li" key={l.level} delay={i * 90} className="relative pl-11 lg:pl-0">
                  <span
                    className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border bg-surface font-mono-num text-[11px] font-bold lg:relative lg:mb-5"
                    style={{ borderColor: l.colour, color: l.colour }}
                  >
                    {l.level}
                  </span>
                  <p className="font-mono-num text-[9px] uppercase tracking-[0.18em] text-faint">{l.badge}</p>
                  <h3 className="mt-1 font-editorial text-lg leading-snug text-ink">{l.name}</h3>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-muted">{l.statement}</p>
                </Reveal>
              ))}
            </ol>
          </div>

          <Reveal delay={120}>
            <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-rule pt-6">
              <p className="max-w-2xl text-[11.5px] leading-relaxed text-muted">
                {COMPLETION_STATEMENT}
              </p>
              <button
                onClick={() => onOpenAssessment()}
                className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-forest px-5 py-3 text-[12.5px] font-semibold text-paper transition-colors hover:bg-forest-deep"
              >
                Take the beginner assessment
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================================= */}
      {/* IX. PROTECTION                                                    */}
      {/* ================================================================= */}
      <section className="relative overflow-hidden border-b border-rule bg-rose">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <Reveal>
              <ChapterMark numeral="!" label="Investor protection" />
              <h2 className="mt-4 font-editorial text-3xl sm:text-[2.5rem] leading-[1.14] text-burgundy">
                A guaranteed return should trigger questions, not excitement.
              </h2>
              <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-ink-soft">
                South Africans lose enormous sums to investment fraud every year. Ponzi schemes, cloned
                platforms, fake brokers and WhatsApp clubs all follow recognisable patterns. Learn them
                before they cost you.
              </p>
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
                {[
                  'A guaranteed return, of any size',
                  'Returns that are high and suspiciously steady',
                  'Pressure to act before a deadline',
                  'A licence you cannot verify independently',
                  'Requests for a password or one-time code',
                  'Deposits into a personal bank account',
                ].map((f) => (
                  <p key={f} className="flex items-start gap-2.5 text-[12px] leading-snug text-burgundy">
                    <span className="mt-[6px] h-1 w-1 shrink-0 rotate-45 bg-burgundy" aria-hidden="true" />
                    {f}
                  </p>
                ))}
              </div>
              <button
                onClick={() => onNavigate('library-behaviour')}
                className="mt-7 inline-flex items-center gap-2 rounded-sm border border-burgundy/40 px-5 py-3 text-[12.5px] font-semibold text-burgundy transition-colors hover:bg-burgundy hover:text-paper"
              >
                Read the protection wing
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </Reveal>
          </div>
          <div className="lg:col-span-5 flex justify-center">
            <Reveal from="right" delay={140}>
              <WarningSeal className="h-56 w-56 sm:h-72 sm:w-72 opacity-90" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* X. ORGANISATIONS                                                  */}
      {/* ================================================================= */}
      <section className="bg-surface">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <Reveal from="left">
              <figure className="relative">
                <div className="ow-frame relative overflow-hidden border border-rule bg-subtle">
                  <img
                    src={asset('/images/reading-room.jpg')}
                    alt="A private reading room in an old university library with a leather armchair and arched window"
                    loading="lazy"
                    className="h-[300px] w-full object-cover sm:h-[400px]"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between border-t border-rule pt-2.5">
                  <span className="font-mono-num text-[9px] uppercase tracking-[0.18em] text-faint">
                    Plate II · Reading room
                  </span>
                  <span className="font-mono-num text-[9px] uppercase tracking-[0.14em] text-brass-ink">
                    Programmes
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <Reveal delay={100}>
              <ChapterMark numeral="✦" label="For organisations" />
              <h2 className="mt-4 font-editorial text-3xl sm:text-[2.4rem] leading-[1.14] text-ink">
                Investor education for the people who hold your shares.
              </h2>
              <p className="mt-4 text-[14px] leading-relaxed text-ink-soft">
                Structured programmes for employee share schemes, broad-based ownership schemes, employers,
                universities and community organisations. Anonymised aggregate reporting only. No individual
                data sold, ever.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3">
                {[
                  'Employee share schemes',
                  'B-BBEE ownership schemes',
                  'University programmes',
                  'Financial wellness',
                ].map((x) => (
                  <p key={x} className="flex items-start gap-2.5 text-[12.5px] text-ink-soft">
                    <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" aria-hidden="true" />
                    {x}
                  </p>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  onClick={() => onNavigate('organisations')}
                  className="inline-flex items-center gap-2 rounded-sm bg-oxford px-5 py-3 text-[12.5px] font-semibold text-paper transition-colors hover:bg-oxford-deep"
                >
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  Educator and employer solutions
                </button>
                <button
                  onClick={() => onNavigate('case-studies')}
                  className="inline-flex items-center gap-2 rounded-sm border border-rule px-5 py-3 text-[12.5px] font-semibold text-ink transition-colors hover:border-ink/40"
                >
                  Browse the archives
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* X(bis). DOWNLOADS                                                  */}
      {/* ================================================================= */}
      <section className="border-y border-rule bg-surface">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <ChapterMark numeral="↓" label="Downloadable materials" />
              <h2 className="mt-3 font-editorial text-3xl sm:text-[2.2rem] leading-[1.14] text-ink">
                Take the library with you.
              </h2>
              <p className="mt-3 max-w-xl text-[13.5px] leading-relaxed text-ink-soft">
                Every lesson downloads as a complete study document, including the knowledge check with
                explanations and the worksheet. Print the packs for a classroom, a study group or a stokvel.
                No account, no email address, no charge.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {['Complete curriculum', 'Worksheet pack', 'Dictionary', 'Formula sheet', 'Casebook'].map((x) => (
                  <span key={x} className="border border-rule px-2.5 py-1 font-mono-num text-[9.5px] uppercase tracking-[0.12em] text-muted">
                    {x}
                  </span>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5 lg:pl-8 lg:border-l border-rule">
              <div className="flex flex-col gap-2.5">
                <button
                  onClick={() => onNavigate('downloads')}
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-oxford px-5 py-3 text-[12.5px] font-semibold text-paper transition-colors hover:bg-oxford-deep"
                >
                  Open the downloads library
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  onClick={() => onNavigate('library-instruments')}
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-rule px-5 py-3 text-[12.5px] font-semibold text-ink transition-colors hover:border-forest hover:text-forest"
                >
                  Instruments: JSE, Strate, ETFs, bonds, money market, CFDs
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* XI. QUESTIONS                                                     */}
      {/* ================================================================= */}
      <section className="border-y border-rule bg-paper">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6 py-16">
          <Reveal>
            <div className="text-center">
              <ChapterMark numeral="?" label="Common questions" />
              <h2 className="mt-4 font-editorial text-3xl sm:text-[2.3rem] text-ink">Straight answers, no jargon.</h2>
            </div>
          </Reveal>
          <div className="mt-8 divide-y divide-rule border-y border-rule">
            {FAQS_ALL.slice(0, 6).map((f, i) => (
              <Reveal key={f.question} delay={i * 40} distance={10}>
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-5 py-4">
                    <h3 className="font-editorial text-[17px] leading-snug text-ink">{f.question}</h3>
                    <span className="mt-0.5 font-mono-num text-lg leading-none text-forest transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="pb-5 pr-8 text-[13px] leading-relaxed text-ink-soft">{f.answer}</p>
                </details>
              </Reveal>
            ))}
          </div>
          <Reveal delay={60}>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <button onClick={() => onNavigate('help')} className="ow-link font-mono-num text-[10px] uppercase tracking-[0.18em] text-forest">
                All questions in the help centre <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span className="font-mono-num text-[9.5px] uppercase tracking-[0.16em] text-faint">
                Education only · Not financial advice
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================================= */}
      {/* XII. CLOSING                                                      */}
      {/* ================================================================= */}
      <section className="ow-paper-texture">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 py-16 sm:py-20 text-center">
          <Reveal>
            <Crest className="mx-auto h-16 w-[54px]" />
            <h2 className="mt-6 font-editorial text-3xl sm:text-[2.6rem] leading-[1.14] text-ink">
              Begin at the first shelf.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-[13.5px] leading-relaxed text-ink-soft">
              The library is open, free to read, and arranged so that nobody has to pretend to understand
              something they have not yet been taught.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button
                onClick={() => onOpenLesson(lesson1)}
                className="inline-flex items-center gap-2 rounded-sm bg-forest px-6 py-3.5 text-[13px] font-semibold text-paper transition-colors hover:bg-forest-deep"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Lesson 1: what is money?
              </button>
              <button
                onClick={() => onOpenLesson(lesson4)}
                className="inline-flex items-center gap-2 rounded-sm border border-rule-strong px-6 py-3.5 text-[13px] font-semibold text-ink transition-colors hover:border-ink/40"
              >
                The cheap-share myth
              </button>
            </div>
            <RuleOrnament className="mx-auto mt-10 max-w-[200px]" />
            <p className="mt-4 font-mono-num text-[9px] uppercase tracking-[0.22em] text-faint">
              Understand money · Understand investing · Build wisely
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
