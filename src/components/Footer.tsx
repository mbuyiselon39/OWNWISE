import React from 'react';
import { AlertTriangle, Mail, ShieldCheck, ExternalLink, ArrowRight } from 'lucide-react';
import { PageRoute } from '../types';
import { OwnWiseLogo } from './Logo';
import { WINGS, SHELF_COUNT } from '../data/library';
import { Crest, RuleOrnament } from './Ornaments';
import { SCHOOLS, TOTAL_LESSONS } from '../data/curriculum';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

const COLUMNS: { heading: string; links: { route: PageRoute; label: string }[] }[] = [
  {
    heading: 'The Library',
    links: [
      { route: 'library', label: 'Library index' },
      { route: 'library-foundations', label: 'I. Foundations' },
      { route: 'library-instruments', label: 'II. Instruments' },
      { route: 'library-technical-analysis', label: 'III. Technical Analysis' },
      { route: 'library-fundamental-analysis', label: 'IV. Fundamental Analysis' },
      { route: 'library-trading-frameworks', label: 'V. Trading Frameworks' },
      { route: 'library-long-term', label: 'VI. Long-term & Portfolio' },
      { route: 'library-behaviour', label: 'VII. Behaviour & Protection' },
    ],
  },
  {
    heading: 'Reference',
    links: [
      { route: 'reference', label: 'Reference desk' },
      { route: 'glossary', label: 'Investment dictionary' },
      { route: 'calculators', label: 'Calculators' },
      { route: 'terminal', label: 'Market terminal' },
      { route: 'courses', label: 'Course catalogue' },
      { route: 'learning-paths', label: 'Study paths' },
      { route: 'downloads', label: 'Downloads & printables' },
    ],
  },
  {
    heading: 'Practice',
    links: [
      { route: 'practice', label: 'Paper trading' },
      { route: 'portfolio-lab', label: 'Portfolio lab' },
      { route: 'company-analysis', label: 'Company analysis' },
      { route: 'financial-statements', label: 'Statement lab' },
      { route: 'agm-school', label: 'AGM simulation' },
    ],
  },
  {
    heading: 'Archives',
    links: [
      { route: 'archives', label: 'The Archives' },
      { route: 'case-studies', label: 'Case studies' },
      { route: 'community', label: 'Reading room' },
      { route: 'start-here', label: 'Orientation' },
    ],
  },
  {
    heading: 'Institution',
    links: [
      { route: 'about', label: 'About the academy' },
      { route: 'organisations', label: 'For organisations' },
      { route: 'wellness', label: 'Financial wellness' },
      { route: 'contact', label: 'Contact' },
      { route: 'help', label: 'Help centre' },
      { route: 'legal', label: 'Legal & disclosures' },
      { route: 'privacy', label: 'Privacy notice' },
      { route: 'terms', label: 'Terms of use' },
      { route: 'accessibility', label: 'Accessibility' },
      { route: 'sitemap', label: 'Site index' },
      { route: 'search', label: 'Search the collection' },
    ],
  },
];

const OFFICIAL_SOURCES = [
  { label: 'South African Revenue Service', href: 'https://www.sars.gov.za/' },
  { label: 'Financial Sector Conduct Authority', href: 'https://www.fsca.co.za/' },
  { label: 'JSE Limited', href: 'https://www.jse.co.za/' },
  { label: 'South African Reserve Bank', href: 'https://www.resbank.co.za/' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => (
  <footer className="on-dark bg-oxford-deep text-paper mt-auto">
    {/* Educational disclaimer, stated before the footer navigation */}
    <div className="bg-surface border-t-4 border-brass">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-5 flex items-start gap-3.5">
        <AlertTriangle className="w-5 h-5 text-brass-ink shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-[12.5px] leading-relaxed text-ink-soft">
          <strong className="text-ink">Educational disclaimer.</strong> OwnWise Academy provides general financial
          education only. We are not a broker, an investment manager, a stock promoter or a provider of personalised
          financial advice, and we do not tell you what to buy or sell. Investing involves risk, including the
          possible loss of all money invested. Nothing here is a promise or guarantee of any return. Tax and legal
          concepts are explained as concepts; confirm current figures with the relevant authority or a qualified
          professional.
        </div>
      </div>
    </div>

    <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3.5">
            <Crest className="h-12 w-9" tone="paper" />
            <OwnWiseLogo variant="light" size="lg" />
          </div>
          <p className="mt-4 font-editorial text-lg text-paper/85 leading-snug max-w-sm">
            A South African library of investor education. Read the wings in order, consult the reference desk,
            practise in the rooms and study the archives.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 font-mono-num text-[10.5px] uppercase tracking-[0.1em]">
            <span className="px-2 py-1 border border-paper/15 text-paper/70">
              <ShieldCheck className="w-3 h-3 inline mr-1 text-brass" aria-hidden="true" />
              {WINGS.length} wings
            </span>
            <span className="px-2 py-1 border border-paper/15 text-paper/70">{SHELF_COUNT} shelves</span>
            <span className="px-2 py-1 border border-paper/15 text-paper/70">{SCHOOLS.length} courses</span>
            <span className="px-2 py-1 border border-paper/15 text-paper/70">{TOTAL_LESSONS} lessons</span>
          </div>

          <RuleOrnament className="mt-6 max-w-[220px]" />
          <div className="mt-5">
            <p className="font-mono-num text-[10px] uppercase tracking-[0.18em] text-paper/65 mb-2">
              Official sources we point to
            </p>
            <ul className="space-y-1.5 text-[12px]">
              {OFFICIAL_SOURCES.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-paper/60 hover:text-brass transition-colors inline-flex items-center gap-1.5"
                  >
                    {s.label}
                    <ExternalLink className="w-2.5 h-2.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <nav aria-label="Footer" className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-7">
          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className="font-mono-num text-[10px] uppercase tracking-[0.18em] text-brass mb-3">
                {col.heading}
              </h3>
              <ul className="space-y-2 text-[12.5px]">
                {col.links.map((l) => (
                  <li key={`${col.heading}-${l.label}`}>
                    <button
                      onClick={() => onNavigate(l.route)}
                      className="text-paper/65 hover:text-paper text-left transition-colors leading-snug"
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* Wing index for crawlable internal linking */}
      <div className="mt-10 pt-6 border-t border-paper/10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono-num text-[10px] uppercase tracking-[0.18em] text-paper/65 mr-1">
            Catalogue
          </span>
          {WINGS.map((w) => (
            <button
              key={w.id}
              onClick={() => onNavigate(w.route)}
              className="px-2.5 py-1 border border-paper/12 text-[11.5px] text-paper/60 hover:text-brass hover:border-brass/40 transition-colors"
            >
              {w.numeral}. {w.title}
            </button>
          ))}
          <button
            onClick={() => onNavigate('library')}
            className="px-2.5 py-1 border border-paper/12 text-[11.5px] text-paper/60 hover:text-brass hover:border-brass/40 transition-colors inline-flex items-center gap-1"
          >
            Full index <ArrowRight className="w-3 h-3" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-paper/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11.5px] text-paper/65">
        <p>
          &copy; {new Date().getFullYear()} OwnWise Academy. South Africa. Content is educational and is not a
          substitute for professional advice.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <button onClick={() => onNavigate('terms')} className="hover:text-paper transition-colors">Terms of use</button>
          <button onClick={() => onNavigate('privacy')} className="hover:text-paper transition-colors">Privacy</button>
          <button onClick={() => onNavigate('accessibility')} className="hover:text-paper transition-colors">Accessibility</button>
          <button onClick={() => onNavigate('sitemap')} className="hover:text-paper transition-colors">Site index</button>
          <button onClick={() => onNavigate('search')} className="hover:text-paper transition-colors">Search</button>
          <button onClick={() => onNavigate('contact')} className="inline-flex items-center gap-1.5 hover:text-paper transition-colors">
            <Mail className="w-3 h-3" aria-hidden="true" />
            Contact
          </button>
        </div>
      </div>

      <p className="mt-6 text-[10.5px] text-paper/65 leading-relaxed max-w-4xl">
        Data notice: all market instruments, prices, companies, financial results and portfolio outcomes shown on
        OwnWise Academy are fictional and invented for teaching. No live market data is used. Design credit: the
        market terminal module was inspired in part by the open-source Fincept Terminal project (AGPL-3.0).
        OwnWise Academy is an independent educational project, not affiliated with or endorsed by any exchange,
        regulator or financial services provider.
      </p>
    </div>
  </footer>
);
