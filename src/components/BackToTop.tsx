import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

/**
 * Long-form reading means long scrolls. This appears once the reader is well
 * below the fold and returns them to the top of the document without touching
 * their place in the URL.
 */
export const BackToTop: React.FC = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
        document.getElementById('main-content')?.focus({ preventScroll: true });
      }}
      aria-label="Back to the top of the page"
      className="no-print fixed bottom-5 left-5 z-[65] inline-flex h-11 w-11 items-center justify-center rounded-full border border-rule bg-surface text-forest shadow-[0_10px_26px_-14px_rgba(21,36,61,0.5)] transition-colors hover:border-forest hover:bg-sage sm:bottom-7 sm:left-7"
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  );
};
