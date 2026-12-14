import React, { useState } from 'react';
import { Library, FileText, Printer, Share2, BookOpen, Check, Info } from 'lucide-react';
import { PageRoute } from '../types';
import { Crest, RuleOrnament } from '../components/Ornaments';
import { DownloadCard } from '../components/DownloadShare';
import { Reveal } from '../components/motion';
import { LESSONS } from '../data/lessons';
import { WINGS, SHELF_COUNT } from '../data/library';
import { GLOSSARY_ALL, FAQS_ALL, CASE_STUDIES } from '../data/glossary';
import { SCHOOLS } from '../data/curriculum';
import { CALCULATORS } from '../data/tools';
import {
  curriculumMarkdown, glossaryMarkdown, worksheetsMarkdown,
  formulasMarkdown, faqMarkdown, caseStudiesMarkdown,
  downloadText, printPage, shareContent,
} from '../lib/download';
import { asset } from '../lib/assets';

interface Props {
  onNavigate: (p: PageRoute) => void;
  onOpenLesson: (l: (typeof LESSONS)[number]) => void;
}

const PACKS = [
  {
    key: 'curriculum',
    title: 'The complete curriculum',
    format: 'Markdown',
    description:
      'The whole collection in one document: seven wings, every shelf, every course, every module and the full topic list for each school.',
    contents: [
      `${WINGS.length} wings and ${SHELF_COUNT} shelves`,
      `${SCHOOLS.length} courses with module structures`,
      'Every catalogued topic, school by school',
      `The ${LESSONS.length} lessons currently written in full`,
    ],
    build: curriculumMarkdown,
    filename: 'ownwise-complete-curriculum.md',
    accent: '#2F5D46',
  },
  {
    key: 'worksheets',
    title: 'Worksheet pack',
    format: 'Checklists',
    description:
      'Every worksheet from every written lesson, formatted to print and complete by hand. Designed for classrooms, study groups and stokvels.',
    contents: [
      `${LESSONS.length} printable worksheets`,
      'Budget, net worth and emergency fund',
      'Company research and statement analysis',
      'Dividend safety and scheme questions',
    ],
    build: worksheetsMarkdown,
    filename: 'ownwise-worksheet-pack.md',
    accent: '#1D3557',
  },
  {
    key: 'glossary',
    title: 'The investment dictionary',
    format: 'Reference',
    description:
      'Every entry in the dictionary with its simple definition, detailed definition, example, formula, why it matters and the common mistake.',
    contents: [
      `${GLOSSARY_ALL.length} entries, A to Z`,
      'Worked examples for each term',
      'Formulas where one applies',
      'Related terms for further reading',
    ],
    build: glossaryMarkdown,
    filename: 'ownwise-investment-dictionary.md',
    accent: '#C2A05A',
  },
  {
    key: 'formulas',
    title: 'Formula sheet',
    format: 'Reference',
    description:
      'Every formula used across the collection, with the assumptions behind it. Useful when you are working through a company report by hand.',
    contents: [
      `${CALCULATORS.length} calculator formulas`,
      'Assumptions stated for each',
      'Growth, yield, valuation and risk',
      'Loss recovery and fee impact',
    ],
    build: formulasMarkdown,
    filename: 'ownwise-formula-sheet.md',
    accent: '#6E2B38',
  },
  {
    key: 'faq',
    title: 'Questions and answers',
    format: 'Handbook',
    description:
      'Every question the academy answers, from what a share is to how to report an investment scam, in one searchable document.',
    contents: [
      `${FAQS_ALL.length} questions answered`,
      'Beginner to advanced topics',
      'Written for search engines and for reading',
      'No jargon left undefined',
    ],
    build: faqMarkdown,
    filename: 'ownwise-questions-and-answers.md',
    accent: '#31597F',
  },
  {
    key: 'cases',
    title: 'Archive case studies',
    format: 'Casebook',
    description:
      'The recorded cases, with each step of the walkthrough, the historical facts separated from the hypothetical illustrations, and the questions each case teaches.',
    contents: [
      `${CASE_STUDIES.length} recorded cases`,
      'Ownership, rights offers and delisting',
      'Business failure and fraud patterns',
      'Fact and illustration clearly separated',
    ],
    build: caseStudiesMarkdown,
    filename: 'ownwise-archive-casebook.md',
    accent: '#6E2B38',
  },
];

export const DownloadsPage: React.FC<Props> = ({ onNavigate, onOpenLesson }) => {
  const [shared, setShared] = useState(false);

  const share = async () => {
    const r = await shareContent(
      'OwnWise Academy study materials',
      'Downloadable study packs covering the full investor education curriculum.',
      `${window.location.origin}${window.location.pathname}#/downloads/`
    );
    if (r !== 'failed') {
      setShared(true);
      setTimeout(() => setShared(false), 2800);
    }
  };

  return (
    <div>
      <section className="on-dark relative overflow-hidden bg-oxford text-paper">
        <div className="absolute inset-0" aria-hidden="true">
          <img src={asset('/images/archive-desk.jpg')} alt="" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-oxford-deep via-oxford/92 to-oxford/50" />
        </div>
        <div className="ow-hairline-gold" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1180px] px-4 sm:px-6 py-14 sm:py-18">
          <div className="flex items-center gap-4">
            <Crest className="h-12 w-10 shrink-0" tone="paper" />
            <p className="font-mono-num text-[10px] uppercase tracking-[0.26em] text-brass-light">
              The collection · Downloadable materials
            </p>
          </div>
          <h1 className="mt-6 max-w-3xl font-editorial text-4xl sm:text-6xl leading-[1.04]">
            Take the library with you.
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-paper/78">
            Every pack is generated in your browser, free of charge, with no account and no email address.
            Download for offline study, print for a classroom or study group, or share a lesson with someone
            who needs it.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => printPage()}
              className="inline-flex items-center gap-2 rounded-sm bg-brass px-5 py-3 text-[12.5px] font-semibold text-oxford-deep hover:bg-brass-light"
            >
              <Printer className="h-4 w-4" aria-hidden="true" /> Print this page
            </button>
            <button
              onClick={share}
              className="inline-flex items-center gap-2 rounded-sm border border-paper/25 px-5 py-3 text-[12.5px] font-semibold text-paper hover:border-brass/60 hover:bg-paper/[0.06]"
            >
              {shared ? <Check className="h-4 w-4 text-brass-light" aria-hidden="true" /> : <Share2 className="h-4 w-4 text-brass-light" aria-hidden="true" />}
              {shared ? 'Link copied' : 'Share the downloads page'}
            </button>
          </div>
          <p className="mt-5 font-mono-num text-[10px] uppercase tracking-[0.16em] text-paper/50">
            No account · No email · Files generated locally · Revised 4 October 2026
          </p>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 py-12 sm:py-16">
          <div className="flex items-end justify-between gap-4 border-b-2 border-ink/15 pb-2 mb-6">
            <h2 className="font-editorial text-2xl text-ink">Study packs</h2>
            <span className="font-mono-num text-[10px] uppercase tracking-[0.16em] text-faint">
              {PACKS.length} packs · Markdown, print and share
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PACKS.map((pack, i) => (
              <Reveal key={pack.key} delay={i * 60} className="h-full">
                <DownloadCard
                  title={pack.title}
                  format={pack.format}
                  description={pack.description}
                  contents={pack.contents}
                  accent={pack.accent}
                  onDownload={() => downloadText(pack.filename, pack.build())}
                />
              </Reveal>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-sm border border-rule bg-surface p-6">
              <h2 className="font-editorial text-2xl text-ink">Individual lessons</h2>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft">
                Every written lesson has its own download and print controls, including the knowledge check
                with explanations, the worksheet and the governance record.
              </p>
              <ul className="mt-4 divide-y divide-rule">
                {LESSONS.map((l) => (
                  <li key={l.id}>
                    <button
                      onClick={() => onOpenLesson(l)}
                      className="group flex w-full items-baseline justify-between gap-3 py-2.5 text-left"
                    >
                      <span className="text-[13px] text-ink group-hover:text-forest">{l.title}</span>
                      <span className="shrink-0 font-mono-num text-[10px] uppercase tracking-[0.1em] text-faint">
                        L{l.level} · {l.minutes}m
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-sm border-l-4 border-forest bg-sage/60 p-5">
                <h2 className="font-mono-num text-[10px] uppercase tracking-[0.18em] text-sage-ink mb-2">
                  How to use these materials
                </h2>
                <ul className="space-y-2 text-[12.5px] leading-relaxed text-ink-soft">
                  <li>Open the Markdown files in any text editor, Obsidian, Notion or Google Docs.</li>
                  <li>Print the worksheet pack and complete it by hand, which slows down guesswork.</li>
                  <li>Use the formula sheet beside a company annual report.</li>
                  <li>Share a lesson link instead of copying the text, so the reader sees the current version.</li>
                </ul>
              </div>

              <div className="rounded-sm border border-rule bg-surface p-5">
                <h2 className="font-mono-num text-[10px] uppercase tracking-[0.18em] text-muted mb-2">
                  Licensing and sharing
                </h2>
                <p className="text-[12.5px] leading-relaxed text-ink-soft">
                  You may print, download and share these materials for personal study, classroom use and
                  non-commercial community education, provided OwnWise Academy is credited and the material
                  is not altered to remove the educational disclaimer. Commercial reuse and content
                  licensing require written agreement.
                </p>
                <button
                  onClick={() => onNavigate('terms')}
                  className="mt-3 font-mono-num text-[10px] uppercase tracking-[0.14em] text-forest hover:underline"
                >
                  Read the terms of use
                </button>
              </div>

              <div className="rounded-sm border border-rule bg-subtle p-5">
                <div className="flex items-start gap-2.5">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-brass-ink" aria-hidden="true" />
                  <p className="text-[12px] leading-relaxed text-muted">
                    These materials are financial education only. They do not constitute personalised
                    financial advice, do not recommend any security, and must not be presented as a
                    guarantee of any investment return.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <RuleOrnament className="mx-auto max-w-[220px]" />
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button onClick={() => onNavigate('library')} className="inline-flex items-center gap-2 rounded-sm bg-forest px-5 py-3 text-[12.5px] font-semibold text-paper hover:bg-forest-deep">
                <Library className="h-4 w-4" aria-hidden="true" /> Browse the library
              </button>
              <button onClick={() => onNavigate('reference')} className="inline-flex items-center gap-2 rounded-sm border border-rule px-5 py-3 text-[12.5px] font-semibold text-ink hover:border-ink/40">
                <FileText className="h-4 w-4" aria-hidden="true" /> Reference desk
              </button>
              <button onClick={() => onNavigate('help')} className="inline-flex items-center gap-2 rounded-sm border border-rule px-5 py-3 text-[12.5px] font-semibold text-ink hover:border-ink/40">
                <BookOpen className="h-4 w-4" aria-hidden="true" /> Help centre
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
