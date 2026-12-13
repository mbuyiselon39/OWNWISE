import React, { useState } from 'react';
import { Download, Printer, Share2, Check, Copy, FileText } from 'lucide-react';
import { Lesson } from '../types';
import { downloadLesson, downloadText, printPage, shareContent, citation, slugify, lessonToMarkdown } from '../lib/download';

/* ------------------------------------------------------------------ */
/* Toolbar used on lesson pages                                        */
/* ------------------------------------------------------------------ */
export const LessonToolbar: React.FC<{ lesson: Lesson }> = ({ lesson }) => {
  const [status, setStatus] = useState<string | null>(null);

  const flash = (m: string) => {
    setStatus(m);
    setTimeout(() => setStatus(null), 2600);
  };

  const handleShare = async () => {
    const url = `${window.location.origin}${window.location.pathname}${window.location.hash}`;
    const r = await shareContent(lesson.title, lesson.summary, url);
    flash(r === 'shared' ? 'Shared' : r === 'copied' ? 'Link and summary copied' : 'Copy the address bar to share');
  };

  const handleCite = async () => {
    try {
      await navigator.clipboard.writeText(citation(lesson));
      flash('Citation copied');
    } catch {
      flash('Select the text to copy it manually');
    }
  };

  const btn =
    'inline-flex items-center gap-1.5 rounded-sm border border-rule bg-surface px-3 py-2 text-[11.5px] font-semibold text-ink-soft transition-colors hover:border-forest hover:text-forest';

  return (
    <div className="rounded-sm border border-rule bg-surface no-print">
      <div className="flex flex-wrap items-center gap-2 border-b border-rule px-4 py-2.5">
        <span className="mr-auto font-mono-num text-[9.5px] uppercase tracking-[0.16em] text-faint">
          Take this lesson with you
        </span>
        <button className={btn} onClick={() => { downloadLesson(lesson); flash('Markdown file downloaded'); }}>
          <Download className="h-3.5 w-3.5" aria-hidden="true" /> Download
        </button>
        <button
          className={btn}
          onClick={() => {
            downloadText(`ownwise-${slugify(lesson.title)}.txt`, lessonToText(lesson), 'text/plain;charset=utf-8');
            flash('Plain text file downloaded');
          }}
        >
          <FileText className="h-3.5 w-3.5" aria-hidden="true" /> Text
        </button>
        <button className={btn} onClick={() => printPage()}>
          <Printer className="h-3.5 w-3.5" aria-hidden="true" /> Print / PDF
        </button>
        <button className={btn} onClick={handleShare}>
          <Share2 className="h-3.5 w-3.5" aria-hidden="true" /> Share
        </button>
        <button className={btn} onClick={handleCite}>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" /> Cite
        </button>
      </div>
      <p className="px-4 py-2 text-[11px] leading-relaxed text-muted">
        Downloads are generated in your browser and are never uploaded. The file includes the objectives,
        the full lesson, the knowledge check with answers, the worksheet and the governance record.
        {status && (
          <span className="ml-1 inline-flex items-center gap-1 font-semibold text-forest">
            <Check className="h-3 w-3" aria-hidden="true" /> {status}
          </span>
        )}
      </p>
    </div>
  );
};

/* A plain-text variant, so the download works even without a markdown reader. */
function lessonToText(lesson: Lesson): string {
  return lessonToMarkdown(lesson)
    .replace(/^#{1,6}\s*/gm, '')
    .replace(/\*\*/g, '')
    .replace(/^```$/gm, '')
    .replace(/^---$/gm, '');
}

/* ------------------------------------------------------------------ */
/* Download card used on the Downloads page                            */
/* ------------------------------------------------------------------ */
export const DownloadCard: React.FC<{
  title: string;
  format: string;
  description: string;
  contents: string[];
  onDownload: () => void;
  onPreview?: () => void;
  accent?: string;
}> = ({ title, format, description, contents, onDownload, accent = '#2F5D46' }) => {
  const [done, setDone] = useState(false);
  return (
    <article className="ow-card flex h-full flex-col rounded-sm border border-rule bg-surface">
      <div className="flex items-start justify-between gap-3 border-b border-rule px-5 py-4">
        <div>
          <p className="font-mono-num text-[9.5px] uppercase tracking-[0.18em]" style={{ color: accent }}>
            {format}
          </p>
          <h3 className="mt-1 font-editorial text-xl text-ink">{title}</h3>
        </div>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-rule">
          <Download className="h-4 w-4" style={{ color: accent }} aria-hidden="true" />
        </span>
      </div>
      <div className="flex flex-1 flex-col px-5 py-4">
        <p className="text-[12.5px] leading-relaxed text-ink-soft">{description}</p>
        <ul className="mt-3 space-y-1.5">
          {contents.map((c) => (
            <li key={c} className="flex items-start gap-2 text-[12px] text-muted">
              <span className="mt-[6px] h-1 w-1 shrink-0 rotate-45 bg-brass" aria-hidden="true" />
              {c}
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-rule px-5 py-3">
        <button
          onClick={() => { onDownload(); setDone(true); setTimeout(() => setDone(false), 3000); }}
          className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-oxford px-4 py-2.5 text-[12px] font-semibold text-paper transition-colors hover:bg-oxford-deep"
        >
          {done ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Download className="h-3.5 w-3.5" aria-hidden="true" />}
          {done ? 'Downloaded' : `Download ${format}`}
        </button>
      </div>
    </article>
  );
};
