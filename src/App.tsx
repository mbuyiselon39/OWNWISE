import { useState, useEffect, useCallback } from 'react';
import { ChevronRight } from 'lucide-react';
import { PageRoute, Lesson } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SearchModal, AssessmentModal, CookieConsent, FirstShareModal, Toast } from './components/Modals';
import { ReadingProgress } from './components/motion';
import { BackToTop } from './components/BackToTop';
import { HomePage } from './pages/HomePage';
import {
  StartHerePage, LearningPathsPage, CoursesPage, GlossaryPage,
  CaseStudiesPage, AgmSchoolPage, HelpPage,
} from './pages/LearnPages';
import { CalculatorsPage, TerminalPage, PracticePage } from './pages/ToolPages';
import { CompanyAnalysisPage, FinancialStatementsPage, PortfolioLabPage } from './pages/LabPages';
import {
  AboutPage, WellnessPage, OrganisationsPage, CommunityPage,
  ContactPage, LegalPage, DashboardPage,
} from './pages/InfoPages';
import { LibraryPage, WingPage, ReferencePage, ArchivesPage } from './pages/LibraryPages';
import {
  LessonPage, SearchPage, SiteIndexPage, AccessibilityPage,
  PrivacyPage, TermsPage, NotFoundPage,
} from './pages/SeoPages';
import { WING_BY_ROUTE, lessonPathForSchool } from './data/library';
import { DownloadsPage } from './pages/DownloadsPage';
import { lessonBySlug } from './data/lessons';
import { SEO, applySeo } from './lib/seo';
import { pathFor, routeFromPath, lessonSlugFromPath } from './lib/routeMap';

function readLessonSlug(): string | null {
  const fromPath = lessonSlugFromPath(window.location.pathname);
  const fromHash = lessonSlugFromPath(window.location.hash);
  const candidate = fromHash ?? fromPath;
  return candidate && lessonBySlug(candidate) ? candidate : null;
}

function readRoute(): PageRoute {
  if (readLessonSlug()) return 'lesson';

  // Keep old hash URLs working, but make canonical pathname URLs authoritative
  // for all newly generated links and browser history.
  const rawHash = window.location.hash;
  if (rawHash && rawHash !== '#' && rawHash !== '#/') {
    return routeFromPath(rawHash) ?? 'not-found';
  }

  return routeFromPath(window.location.pathname) ?? 'not-found';
}

function readQuery(): string {
  const search = window.location.hash.includes('?')
    ? window.location.hash.split('?')[1]
    : window.location.search.replace(/^\?/, '');
  return new URLSearchParams(search).get('q') ?? '';
}

export function App() {
  const [page, setPage] = useState<PageRoute>(() => readRoute());
  const [lessonSlug, setLessonSlug] = useState<string | null>(() => readLessonSlug());
  const [query, setQuery] = useState(() => readQuery());
  const [searchOpen, setSearchOpen] = useState(false);
  const [assessmentOpen, setAssessmentOpen] = useState(false);
  const [firstShareOpen, setFirstShareOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const activeLesson: Lesson | null = lessonSlug ? lessonBySlug(lessonSlug) ?? null : null;

  useEffect(() => {
    const sync = () => {
      setPage(readRoute());
      setLessonSlug(readLessonSlug());
      setQuery(readQuery());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
    };
  }, []);

  const navigate = useCallback((p: PageRoute) => {
    setPage(p);
    if (p !== 'lesson') setLessonSlug(null);
    const next = p === 'search' && query
      ? `${pathFor(p)}?q=${encodeURIComponent(query)}`
      : pathFor(p);
    const current = `${window.location.pathname}${window.location.search}`;
    if (current !== next || window.location.hash) {
      window.history.pushState(null, '', next);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [query]);

  /** Open a lesson as a real, crawlable page rather than a modal. */
  const openLesson = useCallback((l: Lesson) => {
    setLessonSlug(l.slug);
    setPage('lesson');
    const next = lessonPathForSchool(l.schoolId, l.slug);
    const current = `${window.location.pathname}${window.location.search}`;
    if (current !== next || window.location.hash) {
      window.history.pushState(null, '', next);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setToast(`Opened: ${l.title}`);
    setTimeout(() => setToast(null), 2400);
  }, []);

  useEffect(() => {
    applySeo(page, activeLesson ?? undefined);
  }, [page, activeLesson]);

  // The search dialog owns its own Escape handling and focus restoration.
  // A global listener here would close it twice and fight the dialog for focus.
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  // Remember the control that opened search so focus can return to it, even in
  // browsers that do not focus a button on click.
  const [searchTrigger, setSearchTrigger] = useState<HTMLElement | null>(null);
  const openSearch = useCallback((trigger?: HTMLElement) => {
    setSearchTrigger(trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null));
    setSearchOpen(true);
  }, []);

  const meta = SEO[page];
  const wing = WING_BY_ROUTE[page];

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-sm focus:bg-oxford focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to main content
      </a>
      <ReadingProgress />
      <Header currentPage={page} onNavigate={navigate} onOpenSearch={openSearch} />

      {page !== 'home' && !activeLesson && (
        <nav aria-label="Breadcrumb" className="on-dark bg-oxford text-paper border-b border-paper/10">
          <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-2.5 flex items-center gap-1.5 text-[11.5px] font-mono-num">
            <button onClick={() => navigate('home')} className="text-paper/65 hover:text-paper transition-colors">OwnWise Academy</button>
            {meta.section && (
              <>
                <ChevronRight className="w-3 h-3 text-paper/30" aria-hidden="true" />
                <span className="text-paper/65">{meta.section}</span>
              </>
            )}
            {wing && (
              <>
                <ChevronRight className="w-3 h-3 text-paper/30" aria-hidden="true" />
                <span className="text-paper/55">Wing {wing.numeral}</span>
              </>
            )}
            <ChevronRight className="w-3 h-3 text-paper/30" aria-hidden="true" />
            <span className="text-brass-light font-semibold" aria-current="page">{meta.label}</span>
          </div>
        </nav>
      )}

      <main id="main-content" tabIndex={-1} className="flex-1" key={activeLesson ? activeLesson.id : page}>
        {page === 'home' && (
          <HomePage
            onNavigate={navigate}
            onOpenLesson={openLesson}
            onOpenAssessment={() => setAssessmentOpen(true)}
            onOpenFirstShare={() => setFirstShareOpen(true)}
          />
        )}

        {page === 'lesson' && activeLesson && (
          <LessonPage lesson={activeLesson} onNavigate={navigate} onOpenLesson={openLesson} />
        )}
        {page === 'lesson' && !activeLesson && <NotFoundPage onNavigate={navigate} />}

        {page === 'library' && <LibraryPage onNavigate={navigate} onOpenSearch={openSearch} />}
        {wing && <WingPage wing={wing} onNavigate={navigate} />}
        {page === 'reference' && <ReferencePage onNavigate={navigate} />}
        {page === 'archives' && <ArchivesPage onNavigate={navigate} />}

        {page === 'start-here' && (
          <StartHerePage
            onOpenLesson={openLesson}
            onOpenAssessment={() => setAssessmentOpen(true)}
            onOpenFirstShare={() => setFirstShareOpen(true)}
            onNavigate={navigate}
          />
        )}
        {page === 'learning-paths' && <LearningPathsPage onNavigate={navigate} onOpenLesson={openLesson} />}
        {page === 'courses' && <CoursesPage onNavigate={navigate} />}
        {page === 'glossary' && <GlossaryPage />}
        {page === 'case-studies' && <CaseStudiesPage onNavigate={navigate} />}
        {page === 'agm-school' && <AgmSchoolPage onNavigate={navigate} />}
        {page === 'help' && <HelpPage onNavigate={navigate} />}
        {page === 'calculators' && <CalculatorsPage />}
        {page === 'terminal' && <TerminalPage onNavigate={navigate} />}
        {page === 'practice' && <PracticePage />}
        {page === 'portfolio-lab' && <PortfolioLabPage onNavigate={navigate} />}
        {page === 'company-analysis' && <CompanyAnalysisPage onNavigate={navigate} />}
        {page === 'financial-statements' && <FinancialStatementsPage onNavigate={navigate} />}
        {page === 'community' && <CommunityPage />}
        {page === 'wellness' && <WellnessPage onNavigate={navigate} />}
        {page === 'organisations' && <OrganisationsPage onNavigate={navigate} />}
        {page === 'about' && <AboutPage onNavigate={navigate} />}
        {page === 'contact' && <ContactPage />}
        {page === 'legal' && <LegalPage />}
        {page === 'dashboard' && <DashboardPage onNavigate={navigate} />}

        {page === 'search' && <SearchPage initialQuery={query} onNavigate={navigate} onOpenLesson={openLesson} />}
        {page === 'downloads' && <DownloadsPage onNavigate={navigate} onOpenLesson={openLesson} />}
        {page === 'sitemap' && <SiteIndexPage onNavigate={navigate} onOpenLesson={openLesson} />}
        {page === 'accessibility' && <AccessibilityPage />}
        {page === 'privacy' && <PrivacyPage />}
        {page === 'terms' && <TermsPage />}
        {page === 'not-found' && <NotFoundPage onNavigate={navigate} />}
      </main>

      <Footer onNavigate={navigate} />
      <BackToTop />

      <SearchModal
        isOpen={searchOpen}
        onClose={closeSearch}
        onNavigate={navigate}
        onOpenLesson={openLesson}
        trigger={searchTrigger}
      />
      <AssessmentModal isOpen={assessmentOpen} onClose={() => setAssessmentOpen(false)} onNavigate={navigate} />
      <FirstShareModal isOpen={firstShareOpen} onClose={() => setFirstShareOpen(false)} onNavigate={navigate} />
      <CookieConsent />
      <Toast message={toast} />
    </div>
  );
}

export default App;
