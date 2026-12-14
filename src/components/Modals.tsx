import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  X,
  Search,
  BookOpen,
  Calculator,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Cookie,
  Sparkles,
  FileSpreadsheet,
} from 'lucide-react';
import { PageRoute, Lesson } from '../types';
import { lockScroll, unlockScroll } from '../lib/theme';
import { OwnWiseLogo } from './Logo';
import { SCHOOLS, LEVELS } from '../data/curriculum';
import { LESSONS, FIRST_SHARE_STEPS } from '../data/lessons';
import { GLOSSARY_ALL, FAQS_ALL } from '../data/glossary';
import { CALCULATORS } from '../data/tools';

/* ------------------------------------------------------------------ */
/* 1. GLOBAL SEARCH                                                    */
/* ------------------------------------------------------------------ */
const PAGE_INDEX: { route: PageRoute; title: string; sub: string; type: string }[] = [
  { route: 'home', title: 'Home', sub: 'The entrance to the library', type: 'Page' },
  { route: 'library', title: 'The Library', sub: 'Seven wings of taught material, arranged to be read in order', type: 'Index' },
  { route: 'library-foundations', title: 'Wing I: Foundations', sub: 'Money, companies and what a share actually is', type: 'Wing' },
  { route: 'library-instruments', title: 'Wing II: Instruments', sub: 'Shares, ETFs, unit trusts, bonds and property', type: 'Wing' },
  { route: 'library-technical-analysis', title: 'Wing III: Technical Analysis', sub: 'Price bars, trend, support and resistance, patterns and limits', type: 'Wing' },
  { route: 'library-fundamental-analysis', title: 'Wing IV: Fundamental Analysis', sub: 'Statements, quality ratios, valuation and research', type: 'Wing' },
  { route: 'library-trading-frameworks', title: 'Wing V: Trading Frameworks', sub: 'Orders, position sizing, backtesting and journals', type: 'Wing' },
  { route: 'library-long-term', title: 'Wing VI: Long-term & Portfolio', sub: 'Allocation, dividends, tax and retirement', type: 'Wing' },
  { route: 'library-behaviour', title: 'Wing VII: Behaviour & Protection', sub: 'Psychology, shareholder rights, AGMs and fraud', type: 'Wing' },
  { route: 'start-here', title: 'Orientation: I know nothing about shares', sub: 'The absolute beginner course, five lessons from zero', type: 'Orientation' },
  { route: 'learning-paths', title: 'Study Paths', sub: 'Five levels from beginner to advanced', type: 'Study' },
  { route: 'courses', title: 'Course Catalogue', sub: 'Seventeen courses with module structures and topic lists', type: 'Catalogue' },
  { route: 'reference', title: 'Reference Desk', sub: 'Consult definitions, arithmetic and market study', type: 'Reference' },
  { route: 'glossary', title: 'Investment Dictionary', sub: 'Plain-English definitions with examples and formulas', type: 'Reference' },
  { route: 'calculators', title: 'Calculators', sub: `${CALCULATORS.length} educational calculators with assumptions shown`, type: 'Reference' },
  { route: 'terminal', title: 'Market Terminal', sub: 'A screener and journal on fictional instruments', type: 'Reference' },
  { route: 'practice', title: 'Paper Trading', sub: 'R100 000 of virtual money and a mandatory rationale', type: 'Practice' },
  { route: 'portfolio-lab', title: 'Portfolio Lab', sub: 'Build a hypothetical allocation and inspect the exposure', type: 'Practice' },
  { route: 'company-analysis', title: 'Company Analysis', sub: 'A 28-field research template ending in a thesis', type: 'Practice' },
  { route: 'financial-statements', title: 'Financial Statements Lab', sub: 'A fictional company with deliberate warning signs', type: 'Practice' },
  { route: 'agm-school', title: 'AGM Simulation', sub: 'Read a notice, review resolutions and decide how to vote', type: 'Practice' },
  { route: 'archives', title: 'The Archives', sub: 'Recorded cases, archive standards and the catalogue', type: 'Archives' },
  { route: 'case-studies', title: 'Case Studies', sub: 'Ownership schemes, rights offers, delistings and fraud', type: 'Archives' },
  { route: 'community', title: 'Reading Room', sub: 'Moderated discussion where no tipping is permitted', type: 'Reading room' },
  { route: 'organisations', title: 'Educator & Employer Solutions', sub: 'Shareholder and employee scheme education', type: 'Institution' },
  { route: 'wellness', title: 'Financial Wellness', sub: 'Structured programmes measured by understanding', type: 'Institution' },
  { route: 'about', title: 'About the Academy', sub: 'Mission, method, governance and editorial standard', type: 'Institution' },
  { route: 'help', title: 'Help Centre', sub: 'The questions readers ask most often', type: 'Institution' },
  { route: 'contact', title: 'Contact', sub: 'Ask about the collection or report an error', type: 'Institution' },
  { route: 'legal', title: 'Legal & Disclosures', sub: 'Disclaimer, risk warning, tax disclaimer, policies', type: 'Institution' },
  { route: 'privacy', title: 'Privacy Notice', sub: 'What we collect, consent, retention and your rights', type: 'Policy' },
  { route: 'terms', title: 'Terms of Use', sub: 'Education versus advice, risk, acceptable use', type: 'Policy' },
  { route: 'accessibility', title: 'Accessibility Statement', sub: 'WCAG 2.2 AA commitments and known limitations', type: 'Policy' },
  { route: 'downloads', title: 'Downloads and Printables', sub: 'Curriculum, worksheets, dictionary and formula packs', type: 'Library' },
  { route: 'sitemap', title: 'Site Index', sub: 'Every page and every written lesson in one list', type: 'Index' },
  { route: 'search', title: 'Search the Collection', sub: 'Lessons, dictionary, questions and tools', type: 'Tool' },
];

interface SearchProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (p: PageRoute) => void;
  onOpenLesson: (l: Lesson) => void;
  /**
   * The control that opened the dialog. Safari does not focus a button when it
   * is clicked, so `document.activeElement` can be the body; passing the trigger
   * explicitly guarantees focus returns somewhere useful.
   */
  trigger?: HTMLElement | null;
}

/**
 * Search over the whole collection, with three behaviours that matter as much
 * as the matching itself:
 *
 *   1. Every word typed must match somewhere, not just one of them, so
 *      "share dividend" does not return every lesson that mentions "share".
 *   2. A word may be one character out, because readers type quickly.
 *   3. Results are announced to screen readers and the count is visible, so a
 *      reader who cannot see the list still knows whether typing did anything.
 */
const searchableText = (l: Lesson) =>
  `${l.title} ${l.summary} ${l.objectives.join(' ')} ${l.blocks.map((b) => `${b.title} ${(b.body ?? []).join(' ')} ${(b.bullets ?? []).join(' ')}`).join(' ')}`;

const matchesWord = (haystack: string, word: string) => {
  const text = haystack.toLowerCase();
  if (text.includes(word)) return true;
  if (word.length < 4) return false;
  // Allow one edit: a dropped or wrong character near the start of the word.
  return text.includes(word.slice(0, -1)) || text.includes(word.slice(1));
};

const matchesQuery = (haystack: string, words: string[]) => words.every((word) => matchesWord(haystack, word));

export const SearchModal: React.FC<SearchProps> = ({ isOpen, onClose, onNavigate, onOpenLesson, trigger }) => {
  const [q, setQ] = useState('');
  const panelRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  const results = useMemo(() => {
    const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) {
      return { pages: PAGE_INDEX.slice(0, 5), lessons: LESSONS.slice(0, 4), glossary: [], faqs: [], calcs: [], schools: [] };
    }
    return {
      pages: PAGE_INDEX.filter((p) => matchesQuery(`${p.title} ${p.sub}`, words)),
      lessons: LESSONS.filter((l) => matchesQuery(searchableText(l), words)),
      glossary: GLOSSARY_ALL.filter((g) => matchesQuery(`${g.term} ${g.simple} ${g.detailed}`, words)).slice(0, 8),
      faqs: FAQS_ALL.filter((f) => matchesQuery(`${f.question} ${f.answer}`, words)).slice(0, 5),
      calcs: CALCULATORS.filter((c) => matchesQuery(`${c.name} ${c.purpose}`, words)).slice(0, 5),
      schools: SCHOOLS.filter((s) => matchesQuery(`${s.name} ${s.tagline} ${s.topics.join(' ')}`, words)).slice(0, 5),
    };
  }, [q]);

  const totalResults =
    results.pages.length + results.lessons.length + results.glossary.length +
    results.faqs.length + results.calcs.length + results.schools.length;

  useEffect(() => {
    if (!isOpen) setQ('');
  }, [isOpen]);

  // Move focus in on open, keep Tab inside the dialog, and hand focus back to
  // whatever opened it on close. Escape is handled here rather than globally.
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    // Prefer the trigger the app recorded, then whatever held focus, then the
    // document body. Safari does not focus a button on click, so the recorded
    // trigger is the only reliable source there.
    restoreFocusRef.current = trigger ?? (previous && previous !== document.body ? previous : null);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
    };

    lockScroll();
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      unlockScroll();
      document.removeEventListener('keydown', onKey);
      restoreFocusRef.current?.focus?.();
    };
  }, [isOpen, onClose, trigger]);

  if (!isOpen) return null;

  const empty =
    !results.pages.length && !results.lessons.length && !results.glossary.length &&
    !results.faqs.length && !results.calcs.length && !results.schools.length;

  const Section = ({ label, children }: { label: string; children: React.ReactNode }) =>
    children ? (
      <div>
        <p className="text-[11px] font-mono-num uppercase tracking-[0.18em] text-accent mb-2">{label}</p>
        <div className="space-y-1">{children}</div>
      </div>
    ) : null;

  return (
    <div
      className="fixed inset-0 z-[60] bg-oxford-deep/85 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4 on-dark"
      role="dialog"
      aria-modal="true"
      aria-label="Search OwnWise Academy"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className="w-full max-w-2xl bg-surface rounded-2xl border border-rule shadow-2xl overflow-hidden animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-rule">
          <Search className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
          <label htmlFor="ow-search" className="sr-only">Search</label>
          <input
            id="ow-search"
            ref={inputRef}
            type="search"
            role="combobox"
            aria-expanded={totalResults > 0}
            aria-controls="ow-search-results"
            aria-describedby="ow-search-count"
            autoComplete="off"
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Try: what is a share, market cap, rights offer, dividend, AGM, P/E, scam"
            className="w-full bg-transparent text-sm sm:text-base text-ink placeholder:text-faint focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/45 focus-visible:ring-offset-1"
          />
          <button onClick={onClose} className="p-1.5 rounded-lg text-muted hover:bg-subtle" aria-label="Close search">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div
          id="ow-search-results"
          className="max-h-[64vh] overflow-y-auto p-5 space-y-6"
          aria-busy={false}
        >
          <p
            id="ow-search-count"
            role="status"
            aria-live="polite"
            className="font-mono-num text-[10.5px] uppercase tracking-[0.16em] text-faint"
          >
            {q.trim()
              ? `${totalResults} result${totalResults === 1 ? '' : 's'} for "${q.trim()}"`
              : `${LESSONS.length} written lessons and ${GLOSSARY_ALL.length} dictionary terms. Start typing to narrow.`}
          </p>
          {empty && (
            <div className="py-10 text-center">
              <p className="text-sm text-muted">
                No results for &ldquo;{q}&rdquo;.
              </p>
              <p className="text-xs text-faint mt-2">
                Try &ldquo;share&rdquo;, &ldquo;ETF&rdquo;, &ldquo;dividend&rdquo;, &ldquo;market capitalisation&rdquo;,
                &ldquo;rights offer&rdquo;, &ldquo;AGM&rdquo; or &ldquo;scam&rdquo;. Still stuck?{' '}
                <button onClick={() => { onClose(); onNavigate('help'); }} className="text-accent-strong font-semibold underline">
                  Visit the Help Centre
                </button>
                .
              </p>
            </div>
          )}

          <Section label="Pages & tools">
            {results.pages.map((p) => (
              <button
                key={p.route + p.title}
                onClick={() => { onClose(); onNavigate(p.route); }}
                className="w-full text-left px-3.5 py-2.5 rounded-lg hover:bg-subtle flex items-center justify-between group"
              >
                <span>
                  <span className="block text-sm font-medium text-ink group-hover:text-accent-strong">{p.title}</span>
                  <span className="block text-xs text-muted">{p.sub}</span>
                </span>
                <span className="text-[10px] font-mono-num text-faint shrink-0">{p.type}</span>
              </button>
            ))}
          </Section>

          <Section label="Lessons">
            {results.lessons.map((l) => (
              <button
                key={l.id}
                onClick={() => { onClose(); onOpenLesson(l); }}
                className="w-full text-left px-3.5 py-2.5 rounded-lg hover:bg-subtle flex items-center justify-between group"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <BookOpen className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                  <span className="text-sm text-ink group-hover:text-accent-strong truncate">{l.title}</span>
                </span>
                <span className="text-[11px] font-mono-num text-faint shrink-0">{l.minutes} min</span>
              </button>
            ))}
          </Section>

          <Section label="Dictionary">
            {results.glossary.map((g) => (
              <button
                key={g.term}
                onClick={() => { onClose(); onNavigate('glossary'); }}
                className="w-full text-left px-3.5 py-2.5 rounded-lg hover:bg-subtle"
              >
                <span className="text-sm font-medium text-ink">{g.term}</span>
                <span className="block text-xs text-muted mt-0.5">{g.simple}</span>
              </button>
            ))}
          </Section>

          <Section label="Questions we answer">
            {results.faqs.map((f) => (
              <button
                key={f.question}
                onClick={() => { onClose(); onNavigate('help'); }}
                className="w-full text-left px-3.5 py-2.5 rounded-lg hover:bg-subtle"
              >
                <span className="text-sm font-medium text-ink">{f.question}</span>
              </button>
            ))}
          </Section>

          <Section label="Calculators">
            {results.calcs.map((c) => (
              <button
                key={c.id}
                onClick={() => { onClose(); onNavigate('calculators'); }}
                className="w-full text-left px-3.5 py-2.5 rounded-lg hover:bg-subtle flex items-center gap-2.5"
              >
                <Calculator className="w-4 h-4 text-accent" aria-hidden="true" />
                <span className="text-sm text-ink">{c.name}</span>
              </button>
            ))}
          </Section>

          <Section label="Schools">
            {results.schools.map((s) => (
              <button
                key={s.id}
                onClick={() => { onClose(); onNavigate('courses'); }}
                className="w-full text-left px-3.5 py-2.5 rounded-lg hover:bg-subtle"
              >
                <span className="text-sm font-medium text-ink">{s.name}</span>
                <span className="block text-xs text-muted mt-0.5">{s.tagline}</span>
              </button>
            ))}
          </Section>
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 2. LESSON READER with Explain-simply tiers + quiz                  */
/* ------------------------------------------------------------------ */
const EXPLAIN_MODES = [
  { id: 'eli10', label: 'Like I am 10' },
  { id: 'beginner', label: 'Beginner' },
  { id: 'detailed', label: 'Detailed' },
  { id: 'advanced', label: 'Advanced' },
  { id: 'example', label: 'Worked example' },
  { id: 'formula', label: 'Show the formula' },
  { id: 'risks', label: 'Show the risks' },
  { id: 'quiz', label: 'Test my understanding' },
] as const;

const BLOCK_STYLE: Record<string, { bg: string; border: string; label: string; text: string }> = {
  why: { bg: 'bg-slate-tint', border: 'border-l-[#31597F]', label: 'Why this matters', text: 'text-slate-ink' },
  eli10: { bg: 'bg-sage', border: 'border-l-[#2E6B4F]', label: 'Explain it like I am 10', text: 'text-sage-ink' },
  formal: { bg: 'bg-subtle', border: 'border-l-[#5C574C]', label: 'Formal definition', text: 'text-ink-soft' },
  detail: { bg: '', border: 'border-l-[#D8D5CB]', label: 'Detailed explanation', text: 'text-ink-soft' },
  context: { bg: 'bg-brass-tint', border: 'border-l-[#C2A05A]', label: 'South African context', text: 'text-brass-ink dark:text-brass-light' },
  example: { bg: 'bg-sage', border: 'border-l-accent', label: 'Example', text: 'text-sage-ink' },
  calculation: { bg: 'bg-oxford', border: 'border-l-brass', label: 'Step-by-step calculation', text: 'text-paper' },
  visual: { bg: 'bg-subtle', border: 'border-l-[#5C574C]', label: 'Visual illustration', text: 'text-ink-soft' },
  pros: { bg: 'bg-sage', border: 'border-l-[#2E6B4F]', label: 'Advantages', text: 'text-sage-ink' },
  cons: { bg: 'bg-rose', border: 'border-l-[#6E2B38]', label: 'Disadvantages', text: 'text-rose-ink' },
  risks: { bg: 'bg-rose', border: 'border-l-[#6E2B38]', label: 'Risks', text: 'text-rose-ink' },
  misconceptions: { bg: 'bg-brass-tint', border: 'border-l-[#C2A05A]', label: 'Common misconceptions', text: 'text-brass-ink dark:text-brass-light' },
  mistakes: { bg: 'bg-brass-tint', border: 'border-l-[#C2A05A]', label: 'Common beginner mistakes', text: 'text-brass-ink dark:text-brass-light' },
  warnings: { bg: 'bg-rose', border: 'border-l-[#6E2B38]', label: 'Warning signs', text: 'text-rose-ink' },
  questions: { bg: 'bg-slate-tint', border: 'border-l-[#31597F]', label: 'Questions to ask', text: 'text-slate-ink' },
  exercise: { bg: 'bg-subtle', border: 'border-l-[#5C574C]', label: 'Practical exercise', text: 'text-ink-soft' },
  scenario: { bg: 'bg-subtle', border: 'border-l-[#C2A05A]', label: 'Scenario', text: 'text-ink-soft' },
  takeaways: { bg: 'bg-oxford', border: 'border-l-brass', label: 'Key takeaways', text: 'text-paper' },
};

export const LessonReader: React.FC<{
  lesson: Lesson | null;
  onClose: () => void;
  onNavigate: (p: PageRoute) => void;
}> = ({ lesson, onClose, onNavigate }) => {
  const [explainMode, setExplainMode] = useState<string>('detailed');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const isOpen = Boolean(lesson);

  // A dialog that traps focus, closes on Escape and returns the reader to the
  // control they came from. Without this, keyboard users are left behind in
  // the page underneath the overlay.
  useEffect(() => {
    if (!isOpen) return;
    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    const timer = window.setTimeout(() => closeRef.current?.focus(), 30);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
    };

    lockScroll();
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      unlockScroll();
      document.removeEventListener('keydown', onKey);
      restoreFocusRef.current?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!lesson) return null;

  const school = SCHOOLS.find((s) => s.id === lesson.schoolId);
  const level = LEVELS.find((l) => l.level === lesson.level);

  const visibleBlocks = lesson.blocks.filter((b) => {
    if (explainMode === 'eli10') return ['why', 'eli10', 'takeaways'].includes(b.kind);
    if (explainMode === 'beginner') return !['formula'].includes(b.kind);
    if (explainMode === 'advanced') return true;
    if (explainMode === 'example') return ['example', 'calculation', 'scenario'].includes(b.kind);
    if (explainMode === 'formula') return ['formal', 'calculation'].includes(b.kind);
    if (explainMode === 'risks') return ['risks', 'warnings', 'misconceptions', 'mistakes', 'cons'].includes(b.kind);
    return true;
  });

  return (
    <div
      className="fixed inset-0 z-[60] bg-oxford-deep/88 backdrop-blur-sm overflow-y-auto on-dark"
      role="dialog"
      aria-modal="true"
      aria-label={lesson.title}
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className="min-h-full flex items-start justify-center p-3 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <article className="w-full max-w-3xl bg-surface rounded-2xl border border-rule shadow-2xl overflow-hidden animate-fade-in my-4">
          {/* Reader header */}
          <div className="sticky top-0 z-10 bg-oxford text-white px-5 sm:px-8 py-4 on-dark">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <OwnWiseLogo variant="light" size="sm" />
                <span className="hidden sm:inline text-[11px] font-mono-num text-white/70 truncate">
                  {school?.name} - Level {lesson.level}
                </span>
              </div>
              <button
                ref={closeRef}
                onClick={onClose}
                className="p-1.5 rounded-full bg-surface/10 hover:bg-surface/20 shrink-0"
                aria-label="Close lesson"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Explain-simply control */}
            <div className="mt-3.5">
              <p className="text-[10px] font-mono-num uppercase tracking-[0.18em] text-accent mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3 h-3" aria-hidden="true" />
                Explain it my way
              </p>
              <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                {EXPLAIN_MODES.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setExplainMode(m.id)}
                    aria-pressed={explainMode === m.id}
                    className={`px-3 py-1.5 rounded-full text-[11.5px] font-medium whitespace-nowrap transition-colors ${
                      explainMode === m.id
                        ? 'bg-accent text-white'
                        : 'bg-surface/10 text-white/75 hover:bg-surface/20'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="px-5 sm:px-8 py-8">
            <header className="mb-8">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-num mb-3">
                <span className="px-2.5 py-1 rounded bg-oxford text-white on-dark" style={{ backgroundColor: level?.colour, color: '#fff' }}>
                  Level {lesson.level}
                </span>
                <span className="px-2.5 py-1 rounded bg-sage text-sage-ink">{lesson.minutes} minutes</span>
                <span className="text-faint">
                  Published {lesson.governance.publishedOn} - v{lesson.governance.version}
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-ink">{lesson.title}</h1>
              <p className="mt-3 text-ink-soft text-base sm:text-lg leading-relaxed">{lesson.summary}</p>
            </header>

            {/* Objectives */}
            <section className="mb-8 p-5 rounded-xl bg-slate-tint border-l-4 border-slate-ink">
              <h2 className="text-sm font-bold text-slate-ink mb-2.5">By the end of this lesson you will be able to</h2>
              <ul className="space-y-1.5 text-sm text-slate-ink">
                {lesson.objectives.map((o) => (
                  <li key={o} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Blocks */}
            <div className="space-y-5">
              {visibleBlocks.map((b, i) => {
                const st = BLOCK_STYLE[b.kind] ?? BLOCK_STYLE.detail;
                const isDark = b.kind === 'calculation' || b.kind === 'takeaways';
                return (
                  <section
                    key={`${b.kind}-${i}`}
                    className={`rounded-xl border-l-4 p-5 ${st.bg} ${st.border}`}
                  >
                    <h2 className={`text-sm font-bold uppercase tracking-wide mb-3 ${isDark ? 'text-accent' : 'text-muted'}`}>
                      {b.title || st.label}
                    </h2>

                    {b.body?.map((p, j) => (
                      <p key={j} className={`mb-3 last:mb-0 text-[15px] leading-relaxed ${isDark ? 'text-paper/85' : 'text-ink-soft'}`}>
                        {p}
                      </p>
                    ))}

                    {b.formula && (
                      <div
                        className={`mt-4 p-4 rounded-lg font-mono-num text-[13.5px] overflow-x-auto ${
                          'bg-oxford-deep/60 text-brass-light'
                        } on-dark`}
                      >
                        {b.formula}
                      </div>
                    )}

                    {b.steps && (
                      <ol className={`mt-4 space-y-2 ${isDark ? 'text-ink-soft' : 'text-ink-soft'}`}>
                        {b.steps.map((s, j) => (
                          <li key={j} className="flex items-start gap-2.5 text-[14.5px]">
                            <span className="font-mono-num text-[11px] mt-1 w-5 h-5 rounded-full flex items-center justify-center shrink-0 bg-accent text-oxford-deep">
                              {j + 1}
                            </span>
                            <span className="leading-relaxed">{s}</span>
                          </li>
                        ))}
                      </ol>
                    )}

                    {b.bullets && (
                      <ul className={`space-y-2 ${isDark ? 'text-ink-soft' : 'text-ink-soft'}`}>
                        {b.bullets.map((bl, j) => (
                          <li key={j} className="flex items-start gap-2.5 text-[14.5px]">
                            <span className="text-accent font-bold mt-0.5 shrink-0" aria-hidden="true">&#9656;</span>
                            <span className="leading-relaxed">{bl}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                );
              })}
            </div>

            {/* Quiz */}
            <section className="mt-10 pt-8 border-t-2 border-rule">
              <h2 className="text-xl font-bold text-ink mb-1.5">Knowledge check</h2>
              <p className="text-sm text-muted mb-6">
                There is no penalty for a wrong answer. Every option is explained.
              </p>

              <div className="space-y-6">
                {lesson.quiz.map((qq) => {
                  const chosen = answers[qq.id] !== undefined && answers[qq.id] >= 0 ? answers[qq.id] : undefined;
                  const shown = revealed[qq.id];
                  return (
                    <div key={qq.id} className="p-5 rounded-xl bg-subtle border border-rule">
                      <p className="font-semibold text-ink text-[15px] mb-3.5">{qq.prompt}</p>
                      <div className="space-y-2">
                        {qq.options.map((opt, oi) => {
                          const isCorrect = oi === qq.correctIndex;
                          const isChosen = chosen === oi;
                          return (
                            <button
                              key={oi}
                              onClick={() => { setAnswers({ ...answers, [qq.id]: oi }); setRevealed({ ...revealed, [qq.id]: false }); }}
                              aria-pressed={isChosen}
                              className={`w-full text-left px-4 py-2.5 rounded-lg border text-sm transition-all ${
                                shown && isCorrect
                                  ? 'bg-sage border-sage-ink text-sage-ink font-semibold'
                                  : isChosen
                                  ? 'bg-surface border-accent text-ink'
                                  : 'bg-surface border-rule text-ink-soft hover:border-accent'
                              }`}
                            >
                              <span className="font-mono-num text-[11px] text-faint mr-2">{String.fromCharCode(65 + oi)}</span>
                              {opt}
                              {shown && isCorrect && (
                                <CheckCircle2 className="w-4 h-4 inline-block ml-2 text-sage-ink" aria-label="Correct answer" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {chosen !== undefined && chosen >= 0 && !shown && (
                        <button
                          onClick={() => setRevealed({ ...revealed, [qq.id]: true })}
                          className="mt-3.5 inline-flex items-center px-5 py-2 rounded-full bg-accent text-oxford-deep text-xs font-semibold"
                        >
                          Check my answer
                        </button>
                      )}

                      {shown && (
                        <div className="mt-4 space-y-3 animate-fade-in">
                          <div className="p-4 rounded-lg bg-sage border-l-4 border-sage-ink">
                            <p className="text-xs font-bold text-sage-ink uppercase tracking-wide mb-1.5">
                              Why this is correct
                            </p>
                            <p className="text-sm text-sage-ink leading-relaxed">{qq.whyCorrect}</p>
                          </div>
                          {qq.whyOthersWrong.map((w, wi) => (
                            <div key={wi} className="p-4 rounded-lg bg-rose border-l-4 border-rose-ink">
                              <p className="text-xs font-bold text-burgundy uppercase tracking-wide mb-1.5">
                                Why this option is wrong
                              </p>
                              <p className="text-sm text-rose-ink leading-relaxed">
                                <strong>{qq.options[wi]}:</strong> {w}
                              </p>
                            </div>
                          ))}
                          <button
                            onClick={() => { setAnswers({ ...answers, [qq.id]: -1 }); setRevealed({ ...revealed, [qq.id]: false }); }}
                            className="text-xs font-semibold text-accent-strong hover:underline"
                          >
                            Try again
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Worksheet */}
            <section className="mt-8 p-5 rounded-xl bg-subtle border border-rule">
              <h2 className="text-sm font-bold text-ink mb-2.5 flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-accent-strong" aria-hidden="true" />
                {lesson.worksheet.title}
              </h2>
              <ul className="space-y-1.5 text-sm text-ink-soft list-disc list-inside">
                {lesson.worksheet.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </section>

            {/* Governance */}
            <section className="mt-8 pt-6 border-t border-rule text-[11.5px] text-muted space-y-1.5">
              <p className="font-bold text-ink text-xs uppercase tracking-wide">Content governance</p>
              <p>Author: {lesson.governance.author} - Reviewer: {lesson.governance.reviewer} - Approver: {lesson.governance.approver}</p>
              <p>
                Version {lesson.governance.version} - Published {lesson.governance.publishedOn} -
                Last reviewed {lesson.governance.lastReviewed} - Next review {lesson.governance.nextReview}
              </p>
              <p>Jurisdiction: {lesson.governance.jurisdiction}</p>
              <p className="pt-1.5"><strong>Sources:</strong></p>
              <ul className="list-disc list-inside">
                {lesson.governance.sources.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </section>

            {/* Further learning */}
            <div className="mt-8 pt-6 border-t border-rule">
              <p className="text-xs font-bold text-ink uppercase tracking-wide mb-3">Continue learning</p>
              <div className="flex flex-wrap gap-2">
                {lesson.furtherLearning.map((f) => (
                  <button
                    key={f}
                    onClick={() => onNavigate('courses')}
                    className="px-3.5 py-2 rounded-full bg-sage text-sage-ink text-xs font-semibold hover:bg-accent hover:text-white transition-colors"
                  >
                    {f}
                  </button>
                ))}
                <button
                  onClick={() => onNavigate('calculators')}
                  className="px-3.5 py-2 rounded-full bg-accent text-oxford-deep text-xs font-semibold hover:bg-accent-strong transition-colors inline-flex items-center gap-1.5"
                >
                  Try a calculator <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 3. BEGINNER ASSESSMENT MODAL                                        */
/* ------------------------------------------------------------------ */
export const AssessmentModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (p: PageRoute) => void;
}> = ({ isOpen, onClose, onNavigate }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const questions = [
    { id: 'knowledge', q: 'How much do you already know about investing?', options: ['Absolutely nothing', 'I know the word share but not much more', 'I understand some basics', 'I understand a fair amount and want depth'] },
    { id: 'goal', q: 'What do you most want to achieve?', options: ['Understand what a share actually is', 'Understand shares I already own', 'Learn to research investments myself', 'Understand statements, valuation and corporate actions'] },
    { id: 'topics', q: 'Which topic interests you most right now?', options: ['Money, budgeting and inflation', 'Shares and the JSE', 'ETFs, unit trusts and bonds', 'Tax, retirement and planning'] },
    { id: 'format', q: 'How do you prefer to learn?', options: ['Short lessons with plain English', 'Step-by-step calculations', 'Practising with calculators and simulators', 'Working through case studies'] },
    { id: 'confidence', q: 'How confident do you feel about money decisions?', options: ['Not confident at all', 'Somewhat unsure', 'Reasonably confident', 'Confident but want to be better informed'] },
    { id: 'frequency', q: 'How often can you realistically study?', options: ['A few minutes a day', 'An hour or two a week', 'A few hours a week', 'Intensively over a short period'] },
  ];

  useEffect(() => { if (!isOpen) { setStep(0); setAnswers({}); setDone(false); } }, [isOpen]);

  if (!isOpen) return null;

  const recommended =
    answers.knowledge === 'Absolutely nothing' || answers.knowledge === 'I know the word share but not much more'
      ? { level: 1, route: 'start-here' as PageRoute, title: 'Start Here: I Know Nothing About Shares' }
      : answers.goal === 'Understand shares I already own'
      ? { level: 2, route: 'courses' as PageRoute, title: 'Shares and Shareholder Rights' }
      : answers.goal === 'Learn to research investments myself'
      ? { level: 3, route: 'company-analysis' as PageRoute, title: 'Company Analysis and Research Skills' }
      : { level: 4, route: 'financial-statements' as PageRoute, title: 'Financial Statements and Valuation' };

  return (
    <div className="fixed inset-0 z-[60] bg-oxford-deep/88 backdrop-blur-sm flex items-center justify-center p-4 on-dark" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="w-full max-w-xl bg-surface rounded-2xl p-6 sm:p-8 shadow-2xl animate-fade-in max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between mb-6">
          <div>
            <p className="text-[11px] font-mono-num uppercase tracking-[0.18em] text-accent-strong mb-1.5">
              Optional beginner assessment
            </p>
            <h2 className="text-2xl font-bold text-ink">Find your starting level</h2>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-muted hover:bg-subtle" aria-label="Close assessment">
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-muted bg-subtle rounded-lg p-3 mb-6 leading-relaxed">
          We ask only about your knowledge and preferences. We never ask for your income, debt, tax
          number, identity number, bank details or investment account information. This recommends a
          learning path, never investments.
        </p>

        {!done ? (
          <>
            <div className="flex items-center gap-2 mb-5">
              {questions.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 flex-1 rounded-full ${i <= step ? 'bg-accent' : 'bg-rule'}`}
                  aria-hidden="true"
                />
              ))}
            </div>
            <p className="text-xs font-mono-num text-faint mb-2">
              Question {step + 1} of {questions.length}
            </p>
            <h3 className="text-lg font-semibold text-ink mb-4">{questions[step].q}</h3>
            <div className="space-y-2">
              {questions[step].options.map((o) => (
                <button
                  key={o}
                  onClick={() => { setAnswers({ ...answers, [questions[step].id]: o }); setStep(step + 1); if (step === questions.length - 1) setDone(true); }}
                  className="w-full text-left px-4 py-3 rounded-xl border border-rule hover:border-accent hover:bg-sage/40 text-sm text-ink-soft transition-all"
                >
                  {o}
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full bg-sage flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-8 h-8 text-sage-ink" aria-hidden="true" />
            </div>
            <p className="text-[11px] font-mono-num uppercase tracking-[0.18em] text-accent-strong">
              Recommended starting point
            </p>
            <h3 className="text-xl font-bold text-ink mt-2">
              Level {recommended.level}: {recommended.title}
            </h3>
            <p className="text-sm text-muted mt-3 leading-relaxed max-w-sm mx-auto">
              {LEVELS.find((l) => l.level === recommended.level)?.outcome}
            </p>
            <button
              onClick={() => { onClose(); onNavigate(recommended.route); }}
              className="mt-6 px-6 py-3 rounded-full bg-accent hover:bg-accent-strong text-white text-sm font-semibold transition-colors"
            >
              Start Level {recommended.level}
            </button>
            <button
              onClick={() => { setStep(0); setDone(false); setAnswers({}); }}
              className="block mx-auto mt-3 text-xs text-muted hover:text-ink underline"
            >
              Start over
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 4. COOKIE / CONSENT BANNER (AdSense requirement)                    */
/* ------------------------------------------------------------------ */
export const CookieConsent: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem('ow-consent');
    if (!stored) setVisible(true);
  }, []);

  const decide = (value: 'all' | 'essential') => {
    window.localStorage.setItem('ow-consent', value);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[70] bg-oxford text-white border-t-4 border-accent shadow-2xl on-dark"
      role="region"
      aria-label="Cookie and consent notice"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-4">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          <div className="flex-1">
            <p className="flex items-center gap-2 text-sm font-semibold mb-1.5">
              <Cookie className="w-4 h-4 text-accent" aria-hidden="true" />
              Cookies and your choices
            </p>
            <p className="text-[12.5px] text-white/75 leading-relaxed">
              We use essential cookies to make this site work and to remember your lesson progress.
              With your consent we also use analytics to understand which lessons are confusing, and
              advertising cookies that help keep the free tier free. You can change your mind at any
              time. Read our{' '}
              <button onClick={() => setExpanded(!expanded)} className="underline text-accent font-semibold">
                {expanded ? 'Hide details' : 'what we use'}
              </button>
              .
            </p>

            {expanded && (
              <div className="mt-3 grid sm:grid-cols-3 gap-2.5 text-[11.5px]">
                <div className="p-3 rounded-lg bg-surface/[0.06] border border-white/10">
                  <p className="font-bold text-white mb-1">Essential</p>
                  <p className="text-white/65">Always on. Needed for the site, your progress and your saved notes.</p>
                </div>
                <div className="p-3 rounded-lg bg-surface/[0.06] border border-white/10">
                  <p className="font-bold text-white mb-1">Analytics</p>
                  <p className="text-white/65">Anonymous counts of lesson starts, completions and calculator use, so we can improve teaching.</p>
                </div>
                <div className="p-3 rounded-lg bg-surface/[0.06] border border-white/10">
                  <p className="font-bold text-white mb-1">Advertising</p>
                  <p className="text-white/65">Supports the free tier. Adverts are always labelled and never influence our conclusions.</p>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-2 shrink-0">
            <button
              onClick={() => decide('essential')}
              className="px-5 py-2.5 rounded-full border border-white/25 hover:bg-surface/10 text-white text-[13px] font-semibold transition-colors"
            >
              Essential only
            </button>
            <button
              onClick={() => decide('all')}
              className="px-5 py-2.5 rounded-full bg-accent hover:bg-accent-strong text-oxford-deep text-[13px] font-semibold transition-colors"
            >
              Accept all
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 5. GENERIC FEEDBACK TOAST                                           */
/* ------------------------------------------------------------------ */
export const Toast: React.FC<{ message: string | null }> = ({ message }) => {
  if (!message) return null;
  return (
    <div className="fixed bottom-24 right-6 z-[75] border-l-4 border-brass bg-oxford px-5 py-3.5 text-paper rounded-xl shadow-2xl flex items-center gap-3 text-sm animate-fade-in max-w-xs on-dark" role="status">
      <CheckCircle2 className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 6. FIRST SHARE STEPS MODAL                                          */
/* ------------------------------------------------------------------ */
export const FirstShareModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (p: PageRoute) => void;
}> = ({ isOpen, onClose, onNavigate }) => {
  const [openStep, setOpenStep] = useState(1);
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-oxford-deep/88 backdrop-blur-sm overflow-y-auto on-dark" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="min-h-full flex items-start justify-center p-3 sm:p-6" onClick={(e) => e.stopPropagation()}>
        <div className="w-full max-w-2xl bg-surface rounded-2xl shadow-2xl my-4 animate-fade-in">
          <div className="sticky top-0 bg-oxford text-white px-6 py-4 rounded-t-2xl flex items-center justify-between on-dark">
            <div>
              <OwnWiseLogo variant="light" size="sm" />
              <p className="text-[11px] font-mono-num text-white/70 mt-1">
                How to buy your first share - 10 steps, no product recommendations
              </p>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-full bg-surface/10 hover:bg-surface/20" aria-label="Close">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6 space-y-3">
            {FIRST_SHARE_STEPS.map((s) => (
              <div key={s.step} className="rounded-xl border border-rule overflow-hidden">
                <button
                  onClick={() => setOpenStep(openStep === s.step ? 0 : s.step)}
                  aria-expanded={openStep === s.step}
                  className="w-full flex items-center gap-3 p-4 text-left hover:bg-subtle transition-colors"
                >
                  <span className="w-7 h-7 rounded-full bg-oxford text-paper font-mono-num text-xs flex items-center justify-center shrink-0">
                    {s.step}
                  </span>
                  <span className="font-semibold text-ink text-[15px] flex-1">{s.title}</span>
                  {openStep === s.step ? (
                    <XCircle className="w-4 h-4 text-faint" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="w-4 h-4 text-faint" aria-hidden="true" />
                  )}
                </button>
                {openStep === s.step && (
                  <div className="px-4 pb-4 animate-fade-in">
                    <p className="text-sm text-ink-soft leading-relaxed">{s.detail}</p>
                    <p className="mt-2.5 text-xs text-brass-ink bg-brass-tint border-l-2 border-brass px-3 py-2 rounded">
                      {s.caution}
                    </p>
                  </div>
                )}
              </div>
            ))}

            <div className="pt-3 flex flex-wrap gap-2">
              <button
                onClick={() => { onClose(); onNavigate('calculators'); }}
                className="px-4 py-2.5 rounded-full bg-accent text-oxford-deep text-xs font-semibold hover:bg-accent-strong transition-colors"
              >
                Open the Budget Calculator
              </button>
              <button
                onClick={() => { onClose(); onNavigate('company-analysis'); }}
                className="px-4 py-2.5 rounded-full bg-sage text-sage-ink text-xs font-semibold hover:bg-accent hover:text-white transition-colors"
              >
                Open the research template
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
