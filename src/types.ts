export type PageRoute =
  | 'home'
  /* The library: seven wings of study */
  | 'library'
  | 'library-foundations'
  | 'library-instruments'
  | 'library-technical-analysis'
  | 'library-fundamental-analysis'
  | 'library-trading-frameworks'
  | 'library-long-term'
  | 'library-behaviour'
  | 'start-here'
  | 'learning-paths'
  | 'courses'
  /* Reference desk */
  | 'reference'
  | 'calculators'
  | 'terminal'
  | 'glossary'
  /* Practice rooms */
  | 'practice'
  | 'portfolio-lab'
  | 'company-analysis'
  | 'financial-statements'
  | 'agm-school'
  /* Archives and reading room */
  | 'archives'
  | 'case-studies'
  | 'community'
  /* Institution */
  | 'wellness'
  | 'organisations'
  | 'about'
  | 'help'
  | 'contact'
  | 'legal'
  | 'dashboard'
  | 'lesson'
  | 'accessibility'
  | 'privacy'
  | 'terms'
  | 'search'
  | 'sitemap'
  | 'downloads'
  | 'not-found';

export type LearningLevel = 1 | 2 | 3 | 4 | 5;

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type ReviewStatus = 'Published' | 'In professional review' | 'Scheduled';

export interface ContentGovernance {
  owner: string;
  author: string;
  reviewer: string;
  approver: string;
  publishedOn: string;
  lastReviewed: string;
  nextReview: string;
  jurisdiction: string;
  version: string;
  status: ReviewStatus;
  sources: string[];
}

export interface LessonBlock {
  kind: 'why' | 'eli10' | 'formal' | 'detail' | 'context' | 'example' | 'calculation' | 'visual' | 'pros' | 'cons' | 'risks' | 'misconceptions' | 'mistakes' | 'warnings' | 'questions' | 'exercise' | 'scenario' | 'takeaways';
  title: string;
  body?: string[];
  bullets?: string[];
  formula?: string;
  steps?: string[];
  caution?: string;
}

export interface QuizQuestion {
  id: string;
  type: 'multiple-choice' | 'true-false' | 'calculation' | 'scenario' | 'scam-detection' | 'risk-identification';
  prompt: string;
  options: string[];
  correctIndex: number;
  whyCorrect: string;
  whyOthersWrong: string[];
  lessonLink: string;
}

export interface Lesson {
  id: string;
  slug: string;
  schoolId: string;
  level: LearningLevel;
  title: string;
  minutes: number;
  objectives: string[];
  summary: string;
  blocks: LessonBlock[];
  quiz: QuizQuestion[];
  governance: ContentGovernance;
  worksheet: { title: string; items: string[] };
  furtherLearning: string[];
}

export interface SchoolModule {
  id: string;
  title: string;
  lessonCount: number;
  summary: string;
}

export interface School {
  id: string;
  slug: string;
  order: number;
  name: string;
  shortName: string;
  level: LearningLevel;
  tagline: string;
  description: string;
  icon: string;
  colour: 'teal' | 'gold' | 'navy' | 'success' | 'info';
  topics: string[];
  compulsoryLesson?: string;
  free: boolean;
  modules: SchoolModule[];
  lessonCount: number;
}

export interface GlossaryEntry {
  term: string;
  letter: string;
  simple: string;
  detailed: string;
  example: string;
  formula?: string;
  whyItMatters: string;
  commonMistake: string;
  related: string[];
  relatedLesson?: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  category: 'Ownership schemes' | 'Dividend changes' | 'Rights issues' | 'Delistings' | 'Business failure' | 'Turnarounds' | 'Market events' | 'Scam education';
  level: LearningLevel;
  teachingPoint: string;
  story: string[];
  walkThrough: { step: string; detail: string }[];
  factsVsIllustrations: { fact: string; illustration: string };
  questionsToAsk: string[];
  disclaimer: string;
}

export interface TerminalInstrument {
  ticker: string;
  name: string;
  sector: string;
  currency: 'ZAR';
  price: number;
  dayChangePct: number;
  marketCap: number;
  sharesInIssue: number;
  peRatio: number;
  dividendYieldPct: number;
  volume: number;
  liquidityBand: 'High' | 'Medium' | 'Low';
  note: string;
}

export interface TerminalNewsItem {
  id: string;
  time: string;
  category: string;
  headline: string;
  teachingNote: string;
}

export interface SimulatorHolding {
  ticker: string;
  name: string;
  shares: number;
  avgPrice: number;
  lastPrice: number;
  sector: string;
  rationale: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CalculatorSpec {
  id: string;
  name: string;
  group: 'Money basics' | 'Investing' | 'Valuation' | 'Income' | 'Risk' | 'Retirement' | 'Property' | 'Tax' | 'Portfolio';
  icon: string;
  purpose: string;
  inputs: { key: string; label: string; type: 'number' | 'currency'; default: number; min: number; max: number; step?: number; help: string }[];
  formula: string;
  explanation: string[];
  assumptions: string[];
  outputLabel: string;
}
