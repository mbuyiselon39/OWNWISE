import { Lesson } from '../types';
import { WINGS } from '../data/library';
import { SCHOOLS } from '../data/curriculum';
import { GLOSSARY_ALL, FAQS_ALL, CASE_STUDIES } from '../data/glossary';
import { CALCULATORS } from '../data/tools';
import { LESSONS } from '../data/lessons';
import { SEO } from './seo';
import { siteRoot } from './assets';

const SITE = siteRoot();

const header = (title: string, subtitle: string, extra: string[] = []) =>
  [
    'OWNWISE ACADEMY',
    'A South African library of investor education',
    'Understand Money. Understand Investing. Build Wisely.',
    '',
    '='.repeat(72),
    title.toUpperCase(),
    '='.repeat(72),
    subtitle,
    ...(extra.length ? ['', ...extra] : []),
    '',
    'This material is financial education only. It is not personalised',
    'financial advice and does not recommend any security.',
    'OwnWise Academy is not a broker, investment manager or adviser.',
    `Canonical source: ${SITE}`,
    `Downloaded: ${new Date().toISOString().slice(0, 10)}`,
    '',
  ].join('\n');

/* ------------------------------------------------------------------ */
/* Lesson to Markdown                                                  */
/* ------------------------------------------------------------------ */
export function lessonToMarkdown(lesson: Lesson): string {
  const wing = WINGS.find((w) => w.shelves.some((s) => s.route === 'library-instruments'));
  const lines: string[] = [];

  lines.push(header(lesson.title, lesson.summary, [
    `Level ${lesson.level} · ${lesson.minutes} minute read · ${lesson.governance.jurisdiction}`,
    `Version ${lesson.governance.version} · Last reviewed ${lesson.governance.lastReviewed}`,
  ]));

  lines.push('## Learning objectives\n');
  lesson.objectives.forEach((o) => lines.push(`- ${o}`));
  lines.push('');

  lesson.blocks.forEach((b) => {
    lines.push(`## ${b.title}\n`);
    b.body?.forEach((p) => lines.push(`${p}\n`));
    if (b.formula) lines.push('```\n' + b.formula + '\n```\n');
    if (b.steps) b.steps.forEach((s, i) => lines.push(`${i + 1}. ${s}`));
    if (b.bullets) b.bullets.forEach((x) => lines.push(`- ${x}`));
    if (b.caution) lines.push(`> Read with care: ${b.caution}\n`);
    lines.push('');
  });

  lines.push('## Knowledge check\n');
  lesson.quiz.forEach((q, i) => {
    lines.push(`**Question ${i + 1}.** ${q.prompt}\n`);
    q.options.forEach((o, oi) => lines.push(`- ${String.fromCharCode(65 + oi)}. ${o}`));
    lines.push('');
    lines.push(`Answer: ${String.fromCharCode(65 + q.correctIndex)}. ${q.whyCorrect}\n`);
    q.whyOthersWrong.forEach((w, wi) => lines.push(`- Why ${q.options[wi]} is wrong: ${w}`));
    lines.push('');
  });

  lines.push(`## ${lesson.worksheet.title}\n`);
  lesson.worksheet.items.forEach((i) => lines.push(`- [ ] ${i}`));
  lines.push('');

  lines.push('## Continue learning\n');
  lesson.furtherLearning.forEach((f) => lines.push(`- ${f}`));
  lines.push('');

  lines.push('## Content governance\n');
  lines.push(`- Author: ${lesson.governance.author}`);
  lines.push(`- Reviewer: ${lesson.governance.reviewer}`);
  lines.push(`- Approver: ${lesson.governance.approver}`);
  lines.push(`- Published: ${lesson.governance.publishedOn}`);
  lines.push(`- Last reviewed: ${lesson.governance.lastReviewed}`);
  lines.push(`- Next review: ${lesson.governance.nextReview}`);
  lines.push(`- Jurisdiction: ${lesson.governance.jurisdiction}`);
  lines.push(`- Sources: ${lesson.governance.sources.join('; ')}`);
  lines.push('');
  void wing;

  return lines.join('\n');
}

/* ------------------------------------------------------------------ */
/* Collection-level packs                                              */
/* ------------------------------------------------------------------ */
export function curriculumMarkdown(): string {
  const lines: string[] = [];
  lines.push(header('The complete curriculum', 'Seven wings, their shelves, and every course and module', [
    `${WINGS.length} wings · ${WINGS.reduce((n, w) => n + w.shelves.length, 0)} shelves · ${SCHOOLS.length} courses · ${LESSONS.length} written lessons`,
  ]));

  WINGS.forEach((wing) => {
    lines.push(`# Wing ${wing.numeral}: ${wing.title}\n`);
    lines.push(`${wing.subtitle}\n`);
    lines.push(`${wing.intro}\n`);
    lines.push(`Canonical path: ${SITE}${wing.path}\n`);
    if (wing.note) lines.push(`> ${wing.note}\n`);
    wing.shelves.forEach((s, i) => {
      lines.push(`## ${wing.numeral}.${i + 1} ${s.title}\n`);
      lines.push(`${s.summary}\n`);
      lines.push(`Level ${s.level}\n`);
      s.bullets.forEach((b) => lines.push(`- ${b}`));
      if (s.caution) lines.push(`\n> Read with care: ${s.caution}`);
      lines.push('');
    });
  });

  lines.push('# Course catalogue with full topic lists\n');
  SCHOOLS.forEach((s) => {
    lines.push(`## ${s.name} (Level ${s.level}, ${s.lessonCount} lessons)\n`);
    lines.push(`${s.tagline}\n`);
    lines.push(`${s.description}\n`);
    lines.push('Modules:');
    s.modules.forEach((m) => lines.push(`- ${m.title} (${m.lessonCount}): ${m.summary}`));
    lines.push('\nTopics:');
    lines.push(s.topics.join(' · '));
    lines.push('');
  });

  lines.push('# Written lessons available now\n');
  LESSONS.forEach((l) => lines.push(`- ${l.title} (Level ${l.level}, ${l.minutes} min)`));
  lines.push('');
  return lines.join('\n');
}

export function glossaryMarkdown(): string {
  const lines: string[] = [];
  lines.push(header('The investment dictionary', `${GLOSSARY_ALL.length} plain-English definitions`, [
    'Each entry: simple definition, detailed definition, example, why it matters, common mistake, related terms',
  ]));
  GLOSSARY_ALL.forEach((g) => {
    lines.push(`## ${g.term}\n`);
    lines.push(`**Simple.** ${g.simple}\n`);
    lines.push(`**Detailed.** ${g.detailed}\n`);
    lines.push(`**Example.** ${g.example}\n`);
    if (g.formula) lines.push(`**Formula.** ${g.formula}\n`);
    lines.push(`**Why it matters.** ${g.whyItMatters}\n`);
    lines.push(`**Common mistake.** ${g.commonMistake}\n`);
    lines.push(`**Related.** ${g.related.join(', ')}\n`);
  });
  return lines.join('\n');
}

export function worksheetsMarkdown(): string {
  const lines: string[] = [];
  lines.push(header('Worksheet pack', `${LESSONS.length} printable worksheets from the written lessons`, [
    'Print this document and complete each worksheet by hand.',
  ]));
  LESSONS.forEach((l, i) => {
    lines.push(`## ${i + 1}. ${l.worksheet.title}\n`);
    lines.push(`From: ${l.title} (Level ${l.level})\n`);
    l.worksheet.items.forEach((it) => lines.push(`- [ ] ${it}: ______________________________________________`));
    lines.push('');
  });
  return lines.join('\n');
}

export function formulasMarkdown(): string {
  const lines: string[] = [];
  lines.push(header('Formula sheet', 'Every calculation used in the collection, with its assumptions', [
    `${CALCULATORS.length} calculator formulas, plus core ratios`,
  ]));
  CALCULATORS.forEach((c) => {
    lines.push(`## ${c.name}\n`);
    lines.push(`Purpose: ${c.purpose}\n`);
    lines.push('```\n' + c.formula + '\n```\n');
    lines.push('Assumptions:');
    c.assumptions.forEach((a) => lines.push(`- ${a}`));
    lines.push('');
  });
  return lines.join('\n');
}

export function faqMarkdown(): string {
  const lines: string[] = [];
  lines.push(header('Questions and answers', `${FAQS_ALL.length} questions answered plainly`, [
    'Written for search and for reading. No jargon without explanation.',
  ]));
  FAQS_ALL.forEach((f, i) => {
    lines.push(`## ${i + 1}. ${f.question}\n`);
    lines.push(`${f.answer}\n`);
  });
  return lines.join('\n');
}

export function caseStudiesMarkdown(): string {
  const lines: string[] = [];
  lines.push(header('Archive case studies', `${CASE_STUDIES.length} recorded cases with facts and illustrations separated`, [
    'Educational material. No confidential information. No endorsement of any named party.',
  ]));
  CASE_STUDIES.forEach((c) => {
    lines.push(`## ${c.title}\n`);
    lines.push(`Category: ${c.category} · Level ${c.level}\n`);
    lines.push(`**Teaching point.** ${c.teachingPoint}\n`);
    c.story.forEach((p) => lines.push(`${p}\n`));
    lines.push('### Walkthrough\n');
    c.walkThrough.forEach((w) => lines.push(`**${w.step}** ${w.detail}\n`));
    lines.push(`### Historical fact\n${c.factsVsIllustrations.fact}\n`);
    lines.push(`### Hypothetical illustration\n${c.factsVsIllustrations.illustration}\n`);
    lines.push('### Questions to ask\n');
    c.questionsToAsk.forEach((q) => lines.push(`- ${q}`));
    lines.push(`\n> ${c.disclaimer}\n`);
  });
  return lines.join('\n');
}

export function guideMarkdown(route: keyof typeof SEO): string {
  const m = SEO[route];
  const lines: string[] = [];
  lines.push(header(m.title, m.description, [
    `Section: ${m.section ?? 'Home'}`,
    `Keywords: ${m.keywords.join(', ')}`,
  ]));
  lines.push(`Canonical: ${SITE}${route === 'home' ? '/' : '/' + String(route) + '/'}`);
  lines.push('');
  lines.push('Read the full page online for worked examples, diagrams and interactive tools.');
  return lines.join('\n');
}

/* ------------------------------------------------------------------ */
/* File operations                                                     */
/* ------------------------------------------------------------------ */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export function downloadText(filename: string, content: string, mime = 'text/markdown;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function downloadLesson(lesson: Lesson) {
  downloadText(`ownwise-${slugify(lesson.title)}.md`, lessonToMarkdown(lesson));
}

export function printPage() {
  window.print();
}

export async function shareContent(title: string, text: string, url: string): Promise<'shared' | 'copied' | 'failed'> {
  try {
    if (navigator.share) {
      await navigator.share({ title, text, url });
      return 'shared';
    }
  } catch {
    /* fall through to clipboard */
  }
  try {
    await navigator.clipboard.writeText(`${title}\n${text}\n${url}`);
    return 'copied';
  } catch {
    return 'failed';
  }
}

export function citation(lesson: Lesson): string {
  return `OwnWise Academy (${lesson.governance.lastReviewed.slice(0, 4)}). "${lesson.title}." South African Library of Investor Education, version ${lesson.governance.version}. ${SITE}/library/. Accessed ${new Date().toISOString().slice(0, 10)}.`;
}
