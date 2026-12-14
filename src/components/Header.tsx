import React, { useState, useEffect } from 'react';
import {
  Search,
  ChevronDown,
  ArrowRight,
  Menu,
  X,
  BookOpen,
  Library,
  BookMarked,
  Calculator,
  LineChart,
  FileText,
  FolderOpen,
  Compass,
  Building2,
} from 'lucide-react';
import { PageRoute } from '../types';
import { OwnWiseLogo } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import { WINGS, LIBRARY_ANNEXES } from '../data/library';
import { CALCULATORS } from '../data/tools';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  /** The element that opened search is passed back so focus can return to it. */
  onOpenSearch: (trigger?: HTMLElement) => void;
}

type MenuId = 'library' | 'reference' | 'practice' | 'archives' | null;

const PRACTICE_LINKS: { route: PageRoute; title: string; desc: string }[] = [
  { route: 'practice', title: 'Paper trading', desc: 'R100 000 of virtual money, a fictional market and a mandatory rationale' },
  { route: 'portfolio-lab', title: 'Portfolio lab', desc: 'Build a hypothetical allocation and inspect the exposure it creates' },
  { route: 'company-analysis', title: 'Company analysis', desc: 'A 28-field research template that ends in a written thesis' },
  { route: 'financial-statements', title: 'Statement lab', desc: 'Three statements from one fictional company with real warning signs' },
  { route: 'agm-school', title: 'AGM simulation', desc: 'Read a notice, review resolutions and decide how you would vote' },
];

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate, onOpenSearch }) => {
  const [openMenu, setOpenMenu] = useState<MenuId>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenSearch();
      }
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onOpenSearch]);

  const go = (p: PageRoute) => {
    setOpenMenu(null);
    setMobileOpen(false);
    onNavigate(p);
  };

  const isLibrary = currentPage === 'library' || currentPage.startsWith('library-') || ['start-here', 'learning-paths', 'courses'].includes(currentPage);
  const isReference = ['reference', 'glossary', 'calculators', 'terminal', 'help'].includes(currentPage);
  const isPractice = ['practice', 'portfolio-lab', 'company-analysis', 'financial-statements', 'agm-school', 'dashboard'].includes(currentPage);
  const isArchives = ['archives', 'case-studies', 'community'].includes(currentPage);

  const navBtn = (active: boolean) =>
    `px-3 py-2 text-[13.5px] font-medium rounded-sm inline-flex items-center gap-1.5 transition-colors ${
      active ? 'text-brass' : 'text-paper/85 hover:text-paper'
    }`;

  return (
    <header
      className={`on-dark sticky top-0 z-50 bg-oxford text-paper border-b border-paper/10 transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_6px_22px_rgba(14,26,46,0.28)]' : ''
      }`}
      onMouseLeave={() => setOpenMenu(null)}
    >
      <div className="h-[2px] w-full bg-gradient-to-r from-brass/0 via-brass to-brass/0" aria-hidden="true" />
      {/* Utility strip */}
      <div className="bg-oxford-deep border-b border-paper/10">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 h-8 flex items-center justify-between gap-3 text-[11px]">
          <p className="text-paper/60 truncate">
            <span className="text-paper/85 font-medium">The Library is open.</span>
            <span className="hidden sm:inline"> Understand Money. Understand Investing. Build Wisely.</span>
          </p>
          <nav aria-label="Secondary" className="flex items-center gap-4 shrink-0">
            <button onClick={() => go('organisations')} className="hidden sm:inline text-paper/60 hover:text-brass transition-colors">
              For organisations
            </button>
            <button onClick={() => go('help')} className="hidden sm:inline text-paper/60 hover:text-brass transition-colors">
              Help
            </button>
            <span className="hidden md:inline text-paper/65 font-mono-num">Revised December 2026</span>
            <ThemeToggle labelled />
          </nav>
        </div>
      </div>

      {/* Main bar */}
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 h-[66px] flex items-center justify-between gap-3">
        <button onClick={() => go('home')} className="flex items-center shrink-0" aria-label="OwnWise Academy home">
          <OwnWiseLogo variant="light" size="md" />
        </button>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-0.5">
          <div className="relative" onMouseEnter={() => setOpenMenu('library')}>
            <button
              onClick={() => setOpenMenu(openMenu === 'library' ? null : 'library')}
              aria-expanded={openMenu === 'library'}
              className={navBtn(isLibrary)}
            >
              The Library
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openMenu === 'library' ? 'rotate-180' : 'opacity-60'}`} aria-hidden="true" />
            </button>
          </div>

          <div className="relative" onMouseEnter={() => setOpenMenu('reference')}>
            <button
              onClick={() => setOpenMenu(openMenu === 'reference' ? null : 'reference')}
              aria-expanded={openMenu === 'reference'}
              className={navBtn(isReference)}
            >
              Reference
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openMenu === 'reference' ? 'rotate-180' : 'opacity-60'}`} aria-hidden="true" />
            </button>
          </div>

          <div className="relative" onMouseEnter={() => setOpenMenu('practice')}>
            <button
              onClick={() => setOpenMenu(openMenu === 'practice' ? null : 'practice')}
              aria-expanded={openMenu === 'practice'}
              className={navBtn(isPractice)}
            >
              Practice
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openMenu === 'practice' ? 'rotate-180' : 'opacity-60'}`} aria-hidden="true" />
            </button>
          </div>

          <div className="relative" onMouseEnter={() => setOpenMenu('archives')}>
            <button
              onClick={() => setOpenMenu(openMenu === 'archives' ? null : 'archives')}
              aria-expanded={openMenu === 'archives'}
              className={navBtn(isArchives)}
            >
              Archives
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openMenu === 'archives' ? 'rotate-180' : 'opacity-60'}`} aria-hidden="true" />
            </button>
          </div>

          <button
            onMouseEnter={() => setOpenMenu(null)}
            onClick={() => go('learning-paths')}
            className={`${navBtn(currentPage === 'learning-paths')} hidden xl:inline-flex`}
          >
            Study paths
          </button>
          <button
            onMouseEnter={() => setOpenMenu(null)}
            onClick={() => go('organisations')}
            className={`${navBtn(currentPage === 'organisations' || currentPage === 'wellness')} hidden xl:inline-flex`}
          >
            For organisations
          </button>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle className="sm:hidden" />
          <button
            onClick={(event) => onOpenSearch(event.currentTarget)}
            className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-sm border border-paper/20 text-[12.5px] text-paper/80 hover:border-brass/60 hover:text-paper transition-colors"
            aria-label="Search the library catalogue"
          >
            <Search className="w-3.5 h-3.5 text-brass" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden md:inline-block font-mono-num text-[9.5px] px-1 py-0.5 border border-paper/20 text-paper/65">
              Ctrl K
            </kbd>
          </button>

          <button
            onClick={() => go('start-here')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-brass text-oxford-deep text-[12.5px] font-semibold hover:bg-brass/85 transition-colors"
          >
            Start reading
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-sm text-paper hover:bg-paper/10 transition-colors"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mega menus */}
      {openMenu && (
        <div className="hidden lg:block border-t border-paper/10 bg-navy shadow-2xl animate-fade-in">
          <div className="max-w-[1180px] mx-auto px-6 py-7">
            {openMenu === 'library' && (
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-3 border-r border-paper/10 pr-6">
                  <p className="font-mono-num text-[10px] uppercase tracking-[0.2em] text-brass mb-2">The Collection</p>
                  <p className="font-editorial text-xl text-paper leading-snug">Seven wings, arranged to be read in order.</p>
                  <p className="mt-3 text-[12px] text-paper/60 leading-relaxed">
                    Wings hold the taught sequence. Reference, practice and archives sit outside it, because they are used differently.
                  </p>
                  <button onClick={() => go('library')} className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-brass hover:text-paper transition-colors">
                    Library index <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </button>
                </div>
                <div className="col-span-6 grid grid-cols-2 gap-x-6 gap-y-1">
                  {WINGS.map((w) => (
                    <button
                      key={w.id}
                      onClick={() => go(w.route)}
                      className="text-left px-2 py-2 rounded-sm hover:bg-paper/[0.07] transition-colors group"
                    >
                      <span className="flex items-baseline gap-2">
                        <span className="font-mono-num text-[10px] text-brass/80 w-4 shrink-0">{w.numeral}</span>
                        <span className="text-[13px] font-medium text-paper group-hover:text-brass transition-colors">{w.title}</span>
                      </span>
                      <span className="block pl-6 text-[11px] text-paper/65 font-mono-num">{w.shelves.length} shelves</span>
                    </button>
                  ))}
                </div>
                <div className="col-span-3 pl-6 border-l border-paper/10 space-y-1">
                  <p className="font-mono-num text-[10px] uppercase tracking-[0.2em] text-brass mb-2">Orientation</p>
                  {[
                    ['start-here', 'Start here', 'Absolute beginner'],
                    ['learning-paths', 'Study paths', 'Five levels'],
                    ['courses', 'Course catalogue', 'All courses'],
                    ['downloads', 'Downloads', 'Packs and printables'],
                  ].map(([r, t, s]) => (
                    <button key={r} onClick={() => go(r as PageRoute)} className="w-full text-left px-2 py-2 rounded-sm hover:bg-paper/[0.07] transition-colors">
                      <span className="block text-[13px] text-paper/90">{t}</span>
                      <span className="block text-[10.5px] text-paper/65">{s}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {openMenu === 'reference' && (
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-3 border-r border-paper/10 pr-6">
                  <p className="font-mono-num text-[10px] uppercase tracking-[0.2em] text-brass mb-2">Reference Desk</p>
                  <p className="font-editorial text-xl text-paper leading-snug">Consulted, not read cover to cover.</p>
                  <p className="mt-3 text-[12px] text-paper/60 leading-relaxed">
                    Definitions and arithmetic with their assumptions shown. Nothing here recommends a security.
                  </p>
                </div>
                <div className="col-span-9 grid grid-cols-2 gap-3">
                  {[
                    { r: 'glossary' as PageRoute, icon: FileText, t: 'Investment dictionary', s: 'Terms with examples, formulas and common mistakes' },
                    { r: 'calculators' as PageRoute, icon: Calculator, t: 'Calculators', s: `${CALCULATORS.length} tools with formulas and assumptions` },
                    { r: 'terminal' as PageRoute, icon: LineChart, t: 'Market terminal', s: 'A study screen built on fictional instruments' },
                    { r: 'help' as PageRoute, icon: BookOpen, t: 'Help centre', s: 'The questions readers ask most often' },
                  ].map((x) => {
                    const Icon = x.icon;
                    return (
                      <button key={x.t} onClick={() => go(x.r)} className="text-left p-4 rounded-sm border border-paper/10 bg-paper/[0.04] hover:border-brass/40 transition-colors group">
                        <span className="flex items-center gap-2 text-[13.5px] font-semibold text-paper group-hover:text-brass transition-colors">
                          <Icon className="w-3.5 h-3.5 text-brass" aria-hidden="true" />
                          {x.t}
                        </span>
                        <span className="block mt-1 text-[11.5px] text-paper/70 leading-relaxed">{x.s}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {openMenu === 'practice' && (
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-3 border-r border-paper/10 pr-6">
                  <p className="font-mono-num text-[10px] uppercase tracking-[0.2em] text-brass mb-2">Practice Rooms</p>
                  <p className="font-editorial text-xl text-paper leading-snug">Learn by doing, with nothing at risk.</p>
                  <p className="mt-3 text-[12px] text-paper/60 leading-relaxed">
                    Fictional prices throughout. Simulated performance is not evidence of a real outcome.
                  </p>
                </div>
                <div className="col-span-9 grid grid-cols-2 gap-1.5">
                  {PRACTICE_LINKS.map((x) => (
                    <button key={x.route} onClick={() => go(x.route)} className="text-left px-3 py-2.5 rounded-sm hover:bg-paper/[0.07] transition-colors group">
                      <span className="block text-[13px] font-medium text-paper/90 group-hover:text-brass transition-colors">{x.title}</span>
                      <span className="block text-[11px] text-paper/65 leading-snug mt-0.5">{x.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {openMenu === 'archives' && (
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-3 border-r border-paper/10 pr-6">
                  <p className="font-mono-num text-[10px] uppercase tracking-[0.2em] text-brass mb-2">Archives</p>
                  <p className="font-editorial text-xl text-paper leading-snug">Past cases, recorded and labelled.</p>
                  <p className="mt-3 text-[12px] text-paper/60 leading-relaxed">
                    Verifiable public facts are separated from hypothetical illustrations at the point where each appears.
                  </p>
                </div>
                <div className="col-span-9 grid grid-cols-3 gap-3">
                  {[
                    { r: 'archives' as PageRoute, t: 'The Archives', s: 'The catalogue and archive standards', i: FolderOpen },
                    { r: 'case-studies' as PageRoute, t: 'Case studies', s: 'Ownership, corporate actions, failure, fraud', i: BookMarked },
                    { r: 'community' as PageRoute, t: 'Reading room', s: 'Moderated discussion. No tips, ever.', i: Compass },
                  ].map((x) => {
                    const Icon = x.i;
                    return (
                      <button key={x.t} onClick={() => go(x.r)} className="text-left p-4 rounded-sm border border-paper/10 bg-paper/[0.04] hover:border-brass/40 transition-colors group">
                        <Icon className="w-4 h-4 text-brass mb-2" aria-hidden="true" />
                        <span className="block text-[13px] font-semibold text-paper group-hover:text-brass transition-colors">{x.t}</span>
                        <span className="block mt-1 text-[11px] text-paper/65 leading-relaxed">{x.s}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-paper/10 bg-oxford max-h-[calc(100vh-100px)] overflow-y-auto px-4 py-5 space-y-5">
          <button onClick={() => go('start-here')} className="w-full py-3 rounded-sm bg-brass text-oxford-deep text-sm font-semibold flex items-center justify-center gap-2">
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            Start reading
          </button>

          <div>
            <p className="font-mono-num text-[10px] uppercase tracking-[0.2em] text-brass mb-2">Seven wings</p>
            <div className="space-y-1">
              {WINGS.map((w) => (
                <button key={w.id} onClick={() => go(w.route)} className="w-full text-left px-3 py-2 rounded-sm border border-paper/10 flex items-center justify-between">
                  <span className="text-[13px] text-paper/85">
                    <span className="font-mono-num text-[10px] text-brass/80 mr-2">{w.numeral}</span>
                    {w.title}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-paper/65" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>

          {[
            { label: 'Reference desk', links: [['reference', 'Reference index'], ['glossary', 'Dictionary'], ['calculators', 'Calculators'], ['terminal', 'Market terminal']] },
            { label: 'Practice rooms', links: [['practice', 'Paper trading'], ['portfolio-lab', 'Portfolio lab'], ['company-analysis', 'Company analysis'], ['financial-statements', 'Statement lab'], ['agm-school', 'AGM simulation']] },
            { label: 'Archives and reading room', links: [['archives', 'The Archives'], ['case-studies', 'Case studies'], ['community', 'Reading room']] },
            { label: 'The institution', links: [['about', 'About'], ['learning-paths', 'Study paths'], ['courses', 'Course catalogue'], ['organisations', 'For organisations'], ['wellness', 'Financial wellness'], ['help', 'Help centre'], ['contact', 'Contact'], ['downloads', 'Downloads'], ['legal', 'Legal and disclosures'], ['privacy', 'Privacy'], ['terms', 'Terms'], ['accessibility', 'Accessibility'], ['sitemap', 'Site index'], ['search', 'Search']] },
          ].map((group) => (
            <div key={group.label}>
              <p className="font-mono-num text-[10px] uppercase tracking-[0.2em] text-brass mb-2">{group.label}</p>
              <div className="grid grid-cols-2 gap-1.5">
                {group.links.map(([r, label]) => (
                  <button key={r} onClick={() => go(r as PageRoute)} className="text-left px-3 py-2 rounded-sm border border-paper/10 text-[12.5px] text-paper/80">
                    {label}
                  </button>
                ))}
              </div>
            </div>
          ))}

          <div className="border-t border-paper/10 pt-4">
            <p className="font-mono-num text-[10px] uppercase tracking-[0.2em] text-brass mb-2">Reading surface</p>
            <div className="flex items-center justify-between gap-3">
              <span className="text-[12px] text-paper/70 leading-snug">
                Paper is the default. Night mode lowers the glare for long evening reading.
              </span>
              <ThemeToggle labelled className="shrink-0" />
            </div>
          </div>

          <p className="text-[11px] text-paper/65 leading-relaxed border-t border-paper/10 pt-4">
            OwnWise Academy provides financial education only. We do not recommend investments, tell you what to
            buy or sell, or provide personalised financial advice.
          </p>
        </div>
      )}
    </header>
  );
};

export const LibraryIconRef = Library;
export const BuildingIconRef = Building2;
export const AnnexRef = LIBRARY_ANNEXES;
