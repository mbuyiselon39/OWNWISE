import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  ShieldCheck,
  AlertTriangle,
  Mail,
  MapPin,
  MessageSquare,
  Users,
  BookOpen,
  Calendar,
  Flag,
  Building,
  GraduationCap,
  Scale,
  Lock,
  Accessibility,
  FileText,
} from 'lucide-react';
import { PageRoute } from '../types';
import { PageHeader } from './LearnPages';
import { SCHOOLS, TOTAL_LESSONS, LEVELS, CORE_TRUTHS } from '../data/curriculum';

/* ================================================================== */
/* ABOUT                                                               */
/* ================================================================== */
export const AboutPage: React.FC<{ onNavigate: (p: PageRoute) => void }> = ({ onNavigate }) => (
  <div>
    <PageHeader
      eyebrow="About"
      title="We do not promise wealth. We teach people how money and investing actually work."
      intro="OwnWise Academy is a South African investor education academy. We take a person who knows nothing about money or investing and progressively teach how financial planning, shares, ETFs, unit trusts, bonds, property, tax, retirement, financial statements, valuation, portfolios, shareholder rights, investor psychology and investment scams actually work."
    />

    <section className="py-14 bg-surface">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-12">
        {/* Mission, vision, values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { t: 'Mission', d: 'To make structured, honest financial education available to every South African, starting from zero knowledge, in plain English, with South African examples.' },
            { t: 'Vision', d: 'A country in which nobody holds an investment they do not understand, and nobody loses money to a scheme they could have recognised.' },
            { t: 'Promise', d: 'We will never tell you what to buy. We will teach you how to work it out for yourself, and how to recognise when you cannot.' },
          ].map((x) => (
            <div key={x.t} className="p-6 rounded-2xl bg-surface border border-rule">
              <h2 className="text-lg font-bold text-ink mb-2.5">{x.t}</h2>
              <p className="text-[14px] text-ink-soft leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        {/* What we are not */}
        <div>
          <h2 className="text-2xl font-bold text-ink mb-2">What we are, and what we are not</h2>
          <p className="text-[14.5px] text-ink-soft mb-6 max-w-3xl">
            This boundary is the foundation of the platform. It is stated on every page, not buried in a
            legal footer.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-6 rounded-2xl bg-sage border-l-4 border-sage-ink">
              <h3 className="text-[11px] font-bold text-sage-ink uppercase tracking-wide mb-3.5">What we are</h3>
              <ul className="space-y-2.5">
                {[
                  'A financial education provider',
                  'A structured curriculum from beginner to advanced',
                  'A set of calculators, simulators and labs',
                  'A plain-English investment dictionary',
                  'A source of worked examples with the arithmetic shown',
                  'A scam-awareness resource',
                  'A shareholder and AGM education platform',
                ].map((x) => (
                  <li key={x} className="flex items-start gap-2.5 text-[13.5px] text-sage-ink">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-6 rounded-2xl bg-rose border-l-4 border-rose-ink">
              <h3 className="text-[11px] font-bold text-burgundy uppercase tracking-wide mb-3.5">What we are not</h3>
              <ul className="space-y-2.5">
                {[
                  'A broker or investment platform',
                  'An investment manager or discretionary manager',
                  'A stock-tipping or share-promotion service',
                  'A provider of personalised financial advice',
                  'A producer of personalised financial plans',
                  'A place that executes trades or holds client money',
                  'A promoter of any investment scheme',
                ].map((x) => (
                  <li key={x} className="flex items-start gap-2.5 text-[13.5px] text-rose-ink">
                    <XCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Seven differentiators */}
        <div>
          <h2 className="text-2xl font-bold text-ink mb-2">What makes us different</h2>
          <p className="text-[14.5px] text-ink-soft mb-6 max-w-3xl">
            There are thousands of investment websites. &ldquo;A website explaining shares&rdquo; is not
            enough. These are our seven differentiators.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { n: '01', t: 'South African first', d: 'Rands, JSE terminology, SARS concepts, local structures and locally relevant examples throughout.' },
              { n: '02', t: 'Zero-knowledge first', d: 'We assume absolutely no financial knowledge. Lesson 1 asks what money is.' },
              { n: '03', t: 'Plain English', d: 'Every technical term is defined before it is used, with an "explain it like I am 10" version available.' },
              { n: '04', t: 'Learn by doing', d: 'Simulators, quizzes, calculators, labs and a mock AGM rather than passive reading.' },
              { n: '05', t: 'Real-world case studies', d: 'Learn from actual corporate structures and events using properly sourced public information.' },
              { n: '06', t: 'No hype', d: 'No rockets, no casino graphics, no pressure countdowns, no promises. We sell understanding.' },
              { n: '07', t: 'Beginner to analyst', d: 'Start not knowing what a share is and finish reading three financial statements and testing a valuation.' },
            ].map((x) => (
              <div key={x.n} className="p-5 rounded-2xl bg-surface border border-rule">
                <span className="text-[11px] font-mono-num font-bold text-accent">{x.n}</span>
                <h3 className="text-[15.5px] font-bold text-ink mt-1.5 mb-2">{x.t}</h3>
                <p className="text-[12.5px] text-ink-soft leading-relaxed">{x.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Governance and editorial standard */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="p-6 rounded-2xl bg-surface border border-rule">
            <h2 className="text-lg font-bold text-ink mb-4">Content governance</h2>
            <div className="space-y-2.5 text-[13.5px] text-ink-soft">
              {[
                'Every lesson has a named content owner, author, reviewer and approver',
                'Every lesson carries a publication date, a last-reviewed date and a next-review date',
                'Every lesson carries a version number and a change history',
                'Time-sensitive content displays its applicable tax year and jurisdiction',
                'An urgent review process exists for law, tax and regulatory changes',
                'Factual content follows a documented source hierarchy, from primary legislation down',
                'We never fabricate citations, prices, financial results or tax amounts',
                'We distinguish educational explanation from legal requirement, historical fact, hypothetical example and assumption',
              ].map((x) => (
                <p key={x} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent-strong shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{x}</span>
                </p>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-oxford text-white on-dark">
            <h2 className="text-lg font-bold mb-4">Source hierarchy</h2>
            <ol className="space-y-2.5 text-[13.5px] text-white/80">
              {[
                'Primary legislation',
                'Official government publications',
                'Official regulatory publications',
                'Official tax authority publications',
                'Exchange publications',
                'Issuer financial statements and formal announcements',
                'Recognised accounting standards',
                'Reputable academic sources',
                'Properly reviewed secondary sources',
              ].map((x, i) => (
                <li key={x} className="flex items-start gap-3">
                  <span className="font-mono-num text-[11px] w-5 h-5 rounded-full bg-accent text-white flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{x}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Scale */}
        <div className="p-6 rounded-2xl bg-surface border border-rule grid grid-cols-2 sm:grid-cols-4 gap-5">
          {[
            { v: `${SCHOOLS.length}`, l: 'Schools' },
            { v: `${TOTAL_LESSONS}`, l: 'Lessons' },
            { v: `${LEVELS.length}`, l: 'Levels' },
            { v: '19', l: 'Calculators' },
          ].map((x) => (
            <div key={x.l} className="text-center">
              <div className="text-3xl font-bold font-mono-num text-accent-strong">{x.v}</div>
              <div className="text-[12px] text-muted mt-1">{x.l}</div>
            </div>
          ))}
        </div>

        <div className="p-6 rounded-2xl bg-brass-tint border-l-4 border-brass">
          <h2 className="text-lg font-bold text-brass-ink mb-2.5">Important regulatory note</h2>
          <p className="text-[13.5px] text-brass-ink leading-relaxed">
            OwnWise Academy is structured as a financial education service, not as personalised financial
            advice. A disclaimer does not by itself remove legal or regulatory obligations. Before public
            launch, and periodically thereafter, the precise services and features offered must be
            reviewed by appropriately qualified South African legal, tax, financial services, privacy and
            information security professionals. We do not imply any regulatory approval that we do not
            hold, and we do not present this platform as licensed advice.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button onClick={() => onNavigate('legal')} className="px-5 py-3 rounded-full bg-oxford hover:bg-accent text-white text-sm font-semibold transition-colors on-dark">
            Read our legal and disclosure pages
          </button>
          <button onClick={() => onNavigate('organisations')} className="px-5 py-3 rounded-full border border-rule hover:border-ink text-ink text-sm font-semibold transition-colors">
            Work with us
          </button>
        </div>
      </div>
    </section>
  </div>
);

export const WellnessPage: React.FC<{ onNavigate: (p: PageRoute) => void }> = ({ onNavigate }) => {
  const modules = [
    { t: 'Module 1: Where do I stand?', l: 'Net worth, income and expenses, budgeting, needs versus wants.', level: 1 },
    { t: 'Module 2: Building a buffer', l: 'Emergency funds, short-term goals, the difference between saving and investing.', level: 1 },
    { t: 'Module 3: Understanding debt', l: 'Interest rates, good and harmful debt, credit records, repayment order.', level: 1 },
    { t: 'Module 4: Protection first', l: 'Insurance fundamentals and why protection comes before growth.', level: 2 },
    { t: 'Module 5: Starting to invest', l: 'What a share is, what an ETF is, where returns come from, where losses come from.', level: 2 },
    { t: 'Module 6: Long-term planning', l: 'Retirement, education funding, inflation over decades, reviewing a plan.', level: 4 },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Financial Wellness"
        title="Structured programmes, not one-off talks."
        intro="A financial wellness programme that measures its success by understanding, not by product sales. We teach the concepts, show the arithmetic and never recommend a product or provider."
      />

      <section className="py-14 bg-surface">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-10">
          <div>
            <h2 className="text-2xl font-bold text-ink mb-6">The six-module programme</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {modules.map((m, i) => (
                <div key={m.t} className="p-6 rounded-2xl bg-surface border border-rule">
                  <span
                    className="w-9 h-9 rounded-xl flex items-center justify-center font-bold font-mono-num text-sm mb-3"
                    style={{ backgroundColor: LEVELS.find((l) => l.level === m.level)?.colour, color: '#0E1A2E' }}
                  >
                    {i + 1}
                  </span>
                  <h3 className="text-[16px] font-bold text-ink">{m.t}</h3>
                  <p className="text-[13px] text-ink-soft mt-2 leading-relaxed">{m.l}</p>
                  <p className="text-[11px] font-mono-num text-faint mt-3">Level {m.level}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="p-7 rounded-2xl bg-surface border border-rule">
              <h2 className="text-xl font-bold text-ink mb-4">How it is delivered</h2>
              <ul className="space-y-2.5 text-[13.5px] text-ink-soft">
                {[
                  'Self-paced lessons, mobile-first and low-data friendly',
                  'Facilitated group sessions for organisations',
                  'Printable worksheets for participants without reliable data',
                  'Quizzes with full explanations for every answer',
                  'Certificates of completion that claim no regulated competence',
                  'Anonymised aggregate reporting for the organisation only',
                ].map((x) => (
                  <li key={x} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-accent-strong shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-7 rounded-2xl bg-oxford text-white on-dark">
              <h2 className="text-xl font-bold mb-4">What we will never do in a wellness programme</h2>
              <ul className="space-y-2.5 text-[13.5px] text-ink-soft">
                {[
                  'Sell or promote a financial product to your employees',
                  'Collect individual income, debt or account information',
                  'Report individual learner results to an employer',
                  'Use urgency or pressure to drive enrolment',
                  'Describe completion as a financial qualification',
                  'Present past performance as an expectation',
                ].map((x) => (
                  <li key={x} className="flex items-start gap-2.5">
                    <XCircle className="w-4 h-4 mt-0.5 shrink-0 text-rose-ink" aria-hidden="true" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-7 rounded-2xl bg-surface border border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <h2 className="text-xl font-bold text-ink">Running a programme for a group?</h2>
              <p className="text-[13.5px] text-ink-soft mt-1.5">
                See our educator and employer solutions for group enrolment, facilitator resources and
                custom-branded portals.
              </p>
            </div>
            <button onClick={() => onNavigate('organisations')} className="px-6 py-3 rounded-full bg-accent hover:bg-accent-strong text-white text-sm font-semibold transition-colors shrink-0">
              Organisational solutions
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ================================================================== */
/* ORGANISATIONS                                                       */
/* ================================================================== */
export const OrganisationsPage: React.FC<{ onNavigate: (p: PageRoute) => void }> = ({ onNavigate }) => (
  <div>
    <PageHeader
      eyebrow="Educator & Employer Solutions"
      title="Investor education for organisations that own, employ or teach."
      intro="Employee share schemes, B-BBEE ownership schemes, universities, schools, financial wellness programmes and investment clubs all face the same problem: people hold financial interests they were never properly taught to understand."
    />

    <section className="py-14 bg-surface">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { i: Users, t: 'Employee share schemes', d: 'Teach participants what they actually hold: share classes, voting rights, vesting, the difference between profit and distribution, and where value can be absorbed by a funding structure before it reaches them.' },
            { i: Scale, t: 'B-BBEE ownership schemes', d: 'Explain broad-based ownership structures in plain language: what participants own, how funding arrangements may affect value, where distributions flow, and which documents to read.' },
            { i: GraduationCap, t: 'Universities and schools', d: 'A structured financial literacy curriculum mapped to five levels, with worksheets, quizzes and assessments, delivered low-data and mobile-first.' },
            { i: Building, t: 'Listed companies', d: 'Shareholder education that reduces the volume of confused queries to your investor relations and shareholder services teams, and prepares attendees for AGMs.' },
            { i: Calendar, t: 'Investment clubs and stokvels', d: 'Governance, shared decision-making, understanding risk, and recognising the difference between education and a tip.' },
            { i: BookOpen, t: 'Community organisations', d: 'Accessible money fundamentals and scam awareness for communities targeted by investment fraud.' },
          ].map((x) => {
            const Icon = x.i;
            return (
              <div key={x.t} className="p-6 rounded-2xl bg-surface border border-rule">
                <Icon className="w-6 h-6 text-accent-strong mb-3.5" aria-hidden="true" />
                <h3 className="text-[16.5px] font-bold text-ink mb-2">{x.t}</h3>
                <p className="text-[13px] text-ink-soft leading-relaxed">{x.d}</p>
              </div>
            );
          })}
        </div>

        {/* The specific problem */}
        <div className="p-7 sm:p-9 rounded-3xl bg-oxford text-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center on-dark">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-mono-num uppercase tracking-[0.18em] text-accent font-semibold mb-3">
              The problem we solve for organisations
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight">
              Someone can hold shares for twenty years and still not know what they own.
            </h2>
            <p className="text-white/75 mt-4 leading-relaxed">
              That gap produces confused queries to shareholder services, misplaced expectations, AGMs
              where nobody can engage with the resolutions, and participants who cannot tell a genuine
              entitlement from a fraud. It is a financial literacy problem, and it is teachable.
            </p>
          </div>
          <div className="lg:col-span-5 space-y-3">
            {CORE_TRUTHS.slice(0, 5).map((t) => (
              <div key={t} className="p-4 rounded-xl bg-surface/[0.06] border border-white/10">
                <p className="text-[13px] text-ink-soft leading-snug">{t}</p>
              </div>
            ))}
          </div>
        </div>

        {/* What is included */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="p-7 rounded-2xl bg-surface border border-rule">
            <h2 className="text-xl font-bold text-ink mb-4">What an institutional programme includes</h2>
            <ul className="space-y-2.5 text-[13.5px] text-ink-soft">
              {[
                'Group enrolment and organisation dashboards',
                'Custom-branded learning portals',
                'Facilitator guides and session plans',
                'Printable low-data worksheets',
                'Custom learning journeys mapped to your scheme or curriculum',
                'Anonymised aggregate learning reports only, never individual data',
                'Content licensing by agreement',
                'AGM preparation resources for shareholders',
              ].map((x) => (
                <li key={x} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent-strong shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-7 rounded-2xl bg-brass-tint border-l-4 border-brass">
            <h2 className="text-xl font-bold text-brass-ink mb-4">Our boundaries, even for clients</h2>
            <ul className="space-y-2.5 text-[13.5px] text-brass-ink">
              {[
                'We do not promote your share as an investment to your employees',
                'We do not tell participants whether to buy, hold or sell anything',
                'We do not produce personalised financial plans for scheme members',
                'We do not report individual learner results to any employer',
                'We do not imply endorsement of any product or provider',
                'We clearly separate education from regulated advice',
                'Where we describe a structure, we describe the mechanism, not the merits',
              ].map((x) => (
                <li key={x} className="flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button onClick={() => onNavigate('contact')} className="px-6 py-3.5 rounded-full bg-accent hover:bg-accent-strong text-white text-sm font-semibold transition-colors">
            Discuss a programme
          </button>
          <button onClick={() => onNavigate('wellness')} className="px-6 py-3.5 rounded-full border border-rule hover:border-ink text-ink text-sm font-semibold transition-colors">
            See the wellness curriculum
          </button>
        </div>
      </div>
    </section>
  </div>
);

/* ================================================================== */
/* COMMUNITY                                                           */
/* ================================================================== */
const FORUMS = [
  { i: MessageSquare, t: 'Beginner Questions', d: 'No question is too basic. Ask anything about money, shares or investing.', posts: 0 },
  { i: BookOpen, t: 'Annual Report Club', d: 'Read a fictional company statement together and work through the red flags.', posts: 0 },
  { i: GraduationCap, t: 'Course Discussions', d: 'Discuss lessons, worked examples and anything the arithmetic did not cover.', posts: 0 },
  { i: Flag, t: 'Explain This Announcement', d: 'Post a corporate action or results announcement and work out what it means together.', posts: 0 },
  { i: BookOpen, t: 'ETF Education', d: 'Indexes, replication, TERs, tracking difference and what diversification does not solve.', posts: 0 },
  { i: Building, t: 'AGM Discussions', d: 'How to read a notice, prepare questions and think about each type of resolution.', posts: 0 },
  { i: ShieldCheck, t: 'Scam Awareness', d: 'Share patterns and red flags. Never name individuals or businesses without verified evidence.', posts: 0 },
  { i: BookOpen, t: 'Investment Book Club', d: 'Read and discuss books on investing, behaviour and business analysis.', posts: 0 },
];

export const CommunityPage: React.FC = () => {
  const [agreed, setAgreed] = useState(false);

  return (
    <div>
      <PageHeader
        eyebrow="Community"
        title="A moderated community for learning, not for tips."
        intro="Our community exists for education, research and discussion. It has one absolute rule: nobody tells anybody what to buy. That single rule is what makes a learning community safe and what separates it from a pump-and-dump group."
      />

      <section className="py-14 bg-surface">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-10">
          {/* Rules */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="p-7 rounded-2xl bg-sage border-l-4 border-sage-ink">
              <h2 className="text-[11px] font-bold text-sage-ink uppercase tracking-wide mb-4">Allowed and encouraged</h2>
              <ul className="space-y-2.5 text-[13.5px] text-sage-ink">
                {[
                  'Asking genuine beginner questions',
                  'Explaining a concept in plain English',
                  'Working through a published financial statement together',
                  'Discussing how a corporate action works',
                  'Sharing educational resources with sources',
                  'Asking what information you would need before deciding',
                  'Politely correcting an error, with a source',
                ].map((x) => (
                  <li key={x} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-7 rounded-2xl bg-rose border-l-4 border-rose-ink">
              <h2 className="text-[11px] font-bold text-burgundy uppercase tracking-wide mb-4">Prohibited, and will be removed</h2>
              <ul className="space-y-2.5 text-[13.5px] text-rose-ink">
                {[
                  'Market manipulation of any kind',
                  'Pump-and-dump promotion',
                  'Guaranteed-return claims of any size',
                  'Unverified stock tips, including "BUY XYZ TOMORROW"',
                  'Impersonation of any person or organisation',
                  'Scams and solicitations',
                  'Harassment or discrimination',
                  'Publication of private information',
                  'Undisclosed promotions or affiliate links',
                  'Misleading financial claims',
                  'Requests for passwords or investment funds',
                ].map((x) => (
                  <li key={x} className="flex items-start gap-2.5">
                    <XCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Forums */}
          <div>
            <h2 className="text-2xl font-bold text-ink mb-2">Forums</h2>
            <p className="text-[14px] text-ink-soft mb-6">
              The community is being built and moderated before it opens. Here is what will be available.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {FORUMS.map((f) => {
                const Icon = f.i;
                return (
                  <div key={f.t} className="p-5 rounded-2xl bg-surface border border-rule">
                    <Icon className="w-5 h-5 text-accent-strong mb-3" aria-hidden="true" />
                    <h3 className="text-[15px] font-bold text-ink">{f.t}</h3>
                    <p className="text-[12.5px] text-ink-soft mt-1.5 leading-relaxed">{f.d}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Moderation */}
          <div className="p-7 rounded-2xl bg-surface border border-rule">
            <h2 className="text-xl font-bold text-ink mb-4">How moderation works</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-[13px]">
              {[
                { t: 'Reporting tools', d: 'Every post can be reported. Reports are triaged by human moderators.' },
                { t: 'Blocking', d: 'You can block any user. You will not see their content.' },
                { t: 'Moderation queues', d: 'Flagged content is held for review with an audit trail.' },
                { t: 'Repeat-offender controls', d: 'Escalating action for repeated breaches, documented at each step.' },
                { t: 'Educational reminders', d: 'First responses to minor breaches are educational, not punitive.' },
                { t: 'Conflict-of-interest disclosure', d: 'Moderators disclose any commercial interest in a topic.' },
                { t: 'No accusations', d: 'We do not publish accusations about named individuals or businesses without lawful, verified, reviewed evidence.' },
                { t: 'Appeals', d: 'A documented appeals process for moderation decisions.' },
              ].map((x) => (
                <div key={x.t} className="p-4 rounded-xl bg-subtle border border-rule">
                  <h3 className="font-bold text-ink mb-1.5">{x.t}</h3>
                  <p className="text-[12.5px] text-ink-soft leading-relaxed">{x.d}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Entry gate */}
          <div className="p-7 rounded-2xl bg-oxford text-white on-dark">
            <h2 className="text-xl font-bold mb-3">Before the community opens</h2>
            <p className="text-[13.5px] text-white/75 leading-relaxed mb-5 max-w-3xl">
              Community members will be asked to confirm the community guidelines. This is deliberate: it
              sets expectations before the first post, and it makes moderation decisions defensible.
            </p>
            <label className="flex items-start gap-3 p-4 rounded-xl bg-surface/[0.06] border border-white/10 cursor-pointer">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-1 accent-[var(--ow-accent)]"
              />
              <span className="text-[13px] text-ink-soft leading-relaxed">
                I understand that this community exists for education only. I will not post tips,
                guaranteed-return claims, promotions, or anything urging another person to buy or sell a
                specific investment.
              </span>
            </label>
            <button
              disabled={!agreed}
              className={`mt-4 px-6 py-3 rounded-full text-sm font-semibold transition-colors ${
                agreed ? 'bg-accent hover:bg-accent-strong text-white' : 'bg-surface/[0.08] text-white/65 cursor-not-allowed'
              }`}
            >
              {agreed ? 'Join the waiting list' : 'Confirm the guidelines to continue'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ================================================================== */
/* CONTACT                                                             */
/* ================================================================== */
export const ContactPage: React.FC = () => {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', topic: 'General question', message: '' });

  return (
    <div>
      <PageHeader
        eyebrow="Contact"
        title="Talk to the academy team."
        intro="Ask about the curriculum, report an error in a lesson, suggest a topic, or discuss an institutional programme. We are an education provider, so we cannot give you financial advice or tell you what to invest in."
      />

      <section className="py-14 bg-surface">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            {sent ? (
              <div className="p-8 rounded-2xl bg-sage border-l-4 border-sage-ink text-center">
                <CheckCircle2 className="w-12 h-12 text-sage-ink mx-auto mb-4" aria-hidden="true" />
                <h2 className="text-2xl font-bold text-sage-ink">Message received</h2>
                <p className="text-[14px] text-sage-ink mt-3 leading-relaxed max-w-md mx-auto">
                  Thank you. This is a demonstration build, so no message has actually been transmitted.
                  In the live platform this would reach the academy team and you would receive an
                  acknowledgement.
                </p>
                <button onClick={() => { setSent(false); setForm({ name: '', email: '', topic: 'General question', message: '' }); }} className="mt-5 px-5 py-2.5 rounded-full bg-oxford text-white text-[13px] font-semibold on-dark">
                  Write another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setSent(true); }}
                className="p-7 rounded-2xl bg-surface border border-rule space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ow-c-name" className="block text-[13px] font-semibold text-ink mb-1.5">Your name</label>
                    <input
                      id="ow-c-name" type="text" required value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-rule focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/45 focus-visible:ring-offset-1 text-[14px]"
                    />
                  </div>
                  <div>
                    <label htmlFor="ow-c-email" className="block text-[13px] font-semibold text-ink mb-1.5">Email address</label>
                    <input
                      id="ow-c-email" type="email" required value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-rule focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/45 focus-visible:ring-offset-1 text-[14px]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="ow-c-topic" className="block text-[13px] font-semibold text-ink mb-1.5">What is this about?</label>
                  <select
                    id="ow-c-topic" value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-rule focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/45 focus-visible:ring-offset-1 text-[14px] bg-surface"
                  >
                    <option>General question</option>
                    <option>Report an error in a lesson or a calculation</option>
                    <option>Suggest a topic or a glossary term</option>
                    <option>Institutional or employer programme</option>
                    <option>Content licensing</option>
                    <option>Accessibility problem</option>
                    <option>Report suspected investment fraud</option>
                    <option>Privacy or data request</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="ow-c-msg" className="block text-[13px] font-semibold text-ink mb-1.5">Message</label>
                  <textarea
                    id="ow-c-msg" required rows={5} value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-rule focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/45 focus-visible:ring-offset-1 text-[14px]"
                  />
                </div>

                <p className="text-[11.5px] text-faint leading-relaxed">
                  We only collect what is needed to reply to you. We do not ask for and you should never
                  send us your identity number, tax number, bank details, broker logins or investment
                  account information.
                </p>

                <button type="submit" className="w-full py-3.5 rounded-full bg-accent hover:bg-accent-strong text-white text-sm font-semibold transition-colors">
                  Send message
                </button>
              </form>
            )}
          </div>

          <aside className="lg:col-span-5 space-y-5">
            <div className="p-6 rounded-2xl bg-surface border border-rule">
              <h2 className="text-lg font-bold text-ink mb-4">What we can and cannot help with</h2>
              <div className="space-y-3 text-[13px]">
                <div className="p-3.5 rounded-xl bg-sage">
                  <p className="font-bold text-sage-ink mb-1">We can help with</p>
                  <p className="text-sage-ink leading-relaxed">
                    Explaining a concept, correcting an error in a lesson, clarifying a calculation,
                    discussing institutional programmes, accessibility problems, and privacy requests.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-rose">
                  <p className="font-bold text-burgundy mb-1">We cannot help with</p>
                  <p className="text-rose-ink leading-relaxed">
                    Telling you what to buy or sell, reviewing your personal portfolio, giving tax advice,
                    or recommending a financial product or provider. For those, consult an appropriately
                    qualified and authorised professional.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-oxford text-white space-y-3.5 on-dark">
              <h2 className="text-lg font-bold">Academy details</h2>
              <p className="flex items-start gap-2.5 text-[13px] text-white/75">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <span>Johannesburg, Gauteng, South Africa</span>
              </p>
              <p className="flex items-start gap-2.5 text-[13px] text-white/75">
                <Mail className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <span>hello@ownwise.academy</span>
              </p>
              <p className="text-[11.5px] text-white/65 leading-relaxed pt-2">
                We are an educational organisation. We are not a financial services provider, broker or
                investment manager, and we do not hold client money.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-brass-tint border-l-4 border-brass">
              <h2 className="text-[13px] font-bold text-brass-ink uppercase tracking-wide mb-2">
                Suspected investment fraud
              </h2>
              <p className="text-[12.5px] text-brass-ink leading-relaxed">
                If you believe you have been targeted by an investment scam, contact your bank
                immediately, then report it to the relevant South African authorities. Do not send further
                money, and do not rely on the promoter to return your funds. Keep every message, receipt
                and account detail as evidence.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

/* ================================================================== */
/* LEGAL & DISCLOSURES                                                 */
/* ================================================================== */
const LEGAL_SECTIONS = [
  {
    id: 'education-disclaimer',
    icon: ShieldCheck,
    title: 'Educational Disclaimer',
    body: [
      'OwnWise Academy provides general financial education only. We are not a broker, an investment manager, a stock promoter, a credit provider or a provider of personalised financial advice.',
      'Nothing on this platform is a recommendation, solicitation or offer to buy or sell any security or financial product. We never tell any user what to buy, hold or sell.',
      'All investments involve risk, including the possible loss of all money invested. Past performance, hypothetical projections and simulated outcomes are not reliable indicators of future results.',
      'Completing any course, level or assessment does not qualify you as a financial adviser, analyst or professional, and confers no regulated competence.',
    ],
  },
  {
    id: 'investment-risk',
    icon: AlertTriangle,
    title: 'Investment Risk Warning',
    body: [
      'An investment can increase, decrease, remain unchanged or lose most or all of its value. A company can be profitable without paying any dividend.',
      'Diversification reduces certain concentration risks. It does not eliminate investment risk. A fully diversified portfolio can still fall substantially in value.',
      'Money needed in the short term, including emergency savings, should not be invested in pursuit of higher returns. Borrowing to speculate is strongly discouraged.',
      'Historical returns do not guarantee future performance.',
    ],
  },
  {
    id: 'tax-disclaimer',
    icon: FileText,
    title: 'Tax Disclaimer',
    body: [
      'Tax content on this platform is educational and is not personalised tax advice. Tax legislation, rates, thresholds, exemptions and interpretation change over time.',
      'We deliberately do not present tax rates or thresholds as permanently applicable. Where a tax concept is explained, we describe the structure and direct you to the official South African Revenue Service publications for the current figures applicable to a specific tax year.',
      'Consult a registered tax practitioner for advice on your own circumstances.',
    ],
  },
  {
    id: 'data',
    icon: Lock,
    title: 'Data and Market Information Notice',
    body: [
      'All market instruments, share codes, company names, prices, trading volumes, financial results, index values and portfolio outcomes displayed on OwnWise Academy are fictional and invented for teaching purposes.',
      'No live, delayed or real market data is used anywhere on this platform. Where a company appears realistic, it does not exist.',
      'This is stated prominently on every page where fictional data appears, so that no learner mistakes an illustrative figure for a real market price.',
    ],
  },
  {
    id: 'privacy',
    icon: Lock,
    title: 'Privacy Notice Summary',
    body: [
      'We practise data minimisation. We ask only for information we need to deliver education. We never ask for your identity number, tax number, bank details, broker credentials or investment account information.',
      'Lesson notes, research templates and calculator inputs in this build are stored only in your browser session and are not transmitted to us.',
      'We do not sell learner data, and we do not use learner information to pressure anyone into investments.',
      'Where analytics are used, they are aggregate and anonymous: lesson starts, completions, quiz performance, calculator usage and content drop-off, so that we can improve teaching.',
      'The full privacy notice, the cookie notice, the consent mechanism, the data-processing register and the retention schedule must be professionally reviewed before public launch.',
    ],
  },
  {
    id: 'accessibility',
    icon: Accessibility,
    title: 'Accessibility Statement',
    body: [
      'We design toward WCAG 2.2 Level AA. This build includes semantic headings, skip-to-content navigation, visible focus indicators, keyboard operability, ARIA labelling on interactive controls, and reduced-motion support.',
      'Colour is never the only signal. Gains and losses are indicated by direction arrows and text labels as well as colour.',
      'Charts are given text alternatives and accessible table equivalents. All forms have programmatically associated labels and clear error messages.',
      'If you encounter an accessibility barrier, contact us and we will treat it as a defect and fix it.',
    ],
  },
  {
    id: 'content-review',
    icon: BookOpen,
    title: 'Content Review and Corrections Policy',
    body: [
      'Every lesson carries a content owner, author, reviewer and approver, a publication date, a last-reviewed date, a next-review date, a version number, a jurisdiction and a source list.',
      'An urgent review process exists for changes in law, tax, regulation, an identified calculation error, outdated disclosures, product or provider changes, and security incidents.',
      'Errors are corrected transparently with a visible change note rather than silently amended.',
      'We never fabricate citations, prices, financial results, legislation, tax amounts or regulatory requirements.',
    ],
  },
  {
    id: 'ip',
    icon: FileText,
    title: 'Intellectual Property and Design Credit',
    body: [
      'All educational text, curriculum structure, lesson templates, calculators and worksheets on OwnWise Academy are original works of the academy.',
      'Design credit: our Market Terminal module was inspired in part by the open-source Fincept Terminal project, released under the GNU Affero General Public License v3.0. OwnWise Academy is an independent educational project and is not affiliated with, endorsed by or connected to that project, or to any exchange, regulator or financial services provider.',
      'Third-party trademarks, exchange names and regulator names are referenced for identification and educational purposes only, and no endorsement is implied.',
    ],
  },
  {
    id: 'advertising',
    icon: Scale,
    title: 'Advertising, Sponsorship and Conflicts of Interest',
    body: [
      'If sponsorship, advertising or affiliate links are ever used, they will be clearly labelled, compensation will be disclosed, and commercial content will be visually separated from independent education.',
      'Sponsors will never control editorial conclusions. We will not recommend unsuitable or unverified products, and we will not use misleading rankings.',
      'Any comparison methodology will be published. A public conflict-of-interest policy will be maintained.',
      'Core education will remain accessible without disguised sales pressure.',
    ],
  },
  {
    id: 'community',
    icon: Users,
    title: 'Community Guidelines and Acceptable Use',
    body: [
      'The community exists for education only. Market manipulation, pump-and-dump promotion, guaranteed-return claims, unverified stock tips, impersonation, scams, harassment, discrimination, publication of private information, undisclosed promotion and misleading financial claims are prohibited.',
      'Requesting another user\'s account password or investment funds is prohibited.',
      'We do not publish accusations about named individuals or businesses without lawful, verified and appropriately reviewed evidence.',
      'Breaches are handled through documented moderation, escalation and appeals processes.',
    ],
  },
  {
    id: 'terms',
    icon: FileText,
    title: 'Terms of Use Summary',
    body: [
      'By using OwnWise Academy you accept that the platform provides education, not advice, and that you remain solely responsible for your own financial decisions.',
      'You may use the educational material for personal learning. Commercial reuse, bulk reproduction and content licensing require written agreement.',
      'The platform must not be used to promote investments, solicit funds or impersonate any person or organisation.',
      'Full terms of use, including limitation of liability, governing law and jurisdiction, must be professionally reviewed before public launch.',
    ],
  },
  {
    id: 'complaints',
    icon: MessageSquare,
    title: 'Complaints Process',
    body: [
      'Complaints about content accuracy, accessibility, moderation decisions, privacy or conduct are logged, acknowledged and tracked to resolution.',
      'You may escalate a complaint if you are not satisfied with the initial outcome.',
      'Because we are not a financial services provider, complaints about regulated financial products or advisers should be directed to the relevant provider and the appropriate statutory ombud or regulator.',
    ],
  },
];

export const LegalPage: React.FC = () => {
  const [open, setOpen] = useState<string>('education-disclaimer');

  return (
    <div>
      <PageHeader
        eyebrow="Legal & Disclosures"
        title="Our boundaries, stated clearly and in full."
        intro="A disclaimer does not by itself remove legal or regulatory obligations. This page sets out what we are, what we are not, how our data is handled, and how content is governed and corrected."
      />

      <section className="py-12 bg-surface">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          <div className="space-y-3">
            {LEGAL_SECTIONS.map((s) => {
              const Icon = s.icon;
              const isOpen = open === s.id;
              return (
                <article key={s.id} className="bg-surface rounded-2xl border border-rule overflow-hidden">
                  <button
                    onClick={() => setOpen(isOpen ? '' : s.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-subtle transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-accent-strong shrink-0" aria-hidden="true" />
                      <span className="text-[15.5px] font-bold text-ink">{s.title}</span>
                    </span>
                    <span className="text-2xl text-accent-strong leading-none shrink-0" aria-hidden="true">
                      {isOpen ? '\u2212' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 border-t border-rule animate-fade-in">
                      {s.body.map((p, i) => (
                        <p key={i} className="text-[13.5px] text-ink-soft leading-relaxed mb-3 last:mb-0">{p}</p>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <div className="mt-8 p-6 rounded-2xl bg-brass-tint border-l-4 border-brass">
            <h2 className="text-lg font-bold text-brass-ink mb-2.5">Pre-launch review requirement</h2>
            <p className="text-[13.5px] text-brass-ink leading-relaxed">
              Before public launch, the precise services and features offered by OwnWise Academy must be
              reviewed by appropriately qualified South African legal, financial services, tax, privacy
              and information security professionals. This platform is presented as an educational
              demonstration and does not claim any regulatory approval, licence or authorisation that it
              does not hold.
            </p>
          </div>

          <p className="mt-8 text-[11.5px] text-faint leading-relaxed">
            Document version 1.4.0. Published 12 January 2026. Last reviewed 4 October 2026. Next
            scheduled review 4 April 2027. Jurisdiction: South Africa.
          </p>
        </div>
      </section>
    </div>
  );
};

/* ================================================================== */
/* DASHBOARD (placeholder state, clearly labelled)                      */
/* ================================================================== */
export const DashboardPage: React.FC<{ onNavigate: (p: PageRoute) => void }> = ({ onNavigate }) => (
  <div>
    <PageHeader
      eyebrow="Learner Dashboard"
      title="Your learning progress."
      intro="The dashboard shows your completed lessons, quiz results, bookmarks, saved notes, streaks without manipulative pressure, achievement badges and module certificates."
    />
    <section className="py-14 bg-surface">
      <div className="max-w-[900px] mx-auto px-4 sm:px-6">
        <div className="p-8 rounded-2xl bg-surface border border-rule text-center">
          <GraduationCap className="w-12 h-12 text-accent-strong mx-auto mb-4" aria-hidden="true" />
          <h2 className="text-xl font-bold text-ink mb-2">Progress tracking is not active in this build</h2>
          <p className="text-[13.5px] text-ink-soft leading-relaxed max-w-md mx-auto">
            Registration, secure login, saved progress and certificates require the full platform build.
            We will not launch with placeholder buttons that pretend to work, so this page states plainly
            what is not yet available. All lessons are open to you right now without an account.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button onClick={() => onNavigate('start-here')} className="px-5 py-3 rounded-full bg-accent hover:bg-accent-strong text-white text-sm font-semibold transition-colors">
              Start Lesson 1 instead
            </button>
            <button onClick={() => onNavigate('learning-paths')} className="px-5 py-3 rounded-full border border-rule hover:border-ink text-ink text-sm font-semibold transition-colors">
              See the learning paths
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
);
