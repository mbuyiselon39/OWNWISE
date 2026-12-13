import React, { useEffect, useRef, useState, useCallback } from 'react';

/* ------------------------------------------------------------------ */
/* Reduced-motion aware scroll reveal                                  */
/* ------------------------------------------------------------------ */
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const useInView = <T extends HTMLElement = HTMLDivElement>(
  options: { threshold?: number; rootMargin?: string; once?: boolean } = {}
) => {
  const { threshold = 0.16, rootMargin = '0px 0px -8% 0px', once = true } = options;
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return { ref, inView };
};

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Stagger in milliseconds. */
  delay?: number;
  /** Direction of travel. */
  from?: 'up' | 'down' | 'left' | 'right' | 'none';
  distance?: number;
  as?: 'div' | 'section' | 'article' | 'li' | 'span' | 'header' | 'figure';
  threshold?: number;
};

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  from = 'up',
  distance = 22,
  as = 'div',
  threshold = 0.16,
}) => {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold });
  const Tag = as as React.ElementType;
  const offset =
    from === 'none'
      ? 'translate3d(0,0,0)'
      : from === 'up'
      ? `translate3d(0,${distance}px,0)`
      : from === 'down'
      ? `translate3d(0,-${distance}px,0)`
      : from === 'left'
      ? `translate3d(-${distance}px,0,0)`
      : `translate3d(${distance}px,0,0)`;

  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translate3d(0,0,0)' : offset,
        filter: inView ? 'blur(0)' : 'blur(6px)',
        transition: `opacity 900ms cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 1000ms cubic-bezier(0.22,1,0.36,1) ${delay}ms, filter 900ms ease ${delay}ms`,
        willChange: 'opacity, transform',
      }}
    >
      {children}
    </Tag>
  );
};

/* ------------------------------------------------------------------ */
/* Animated counter                                                    */
/* ------------------------------------------------------------------ */
export const CountUp: React.FC<{
  to: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
  format?: (n: number) => string;
}> = ({ to, duration = 1700, suffix = '', prefix = '', className, format }) => {
  const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.4 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) {
      setValue(to);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      // easeOutExpo
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      setValue(to * eased);
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, to, duration]);

  const display = format
    ? format(value)
    : Number.isInteger(to)
    ? Math.round(value).toLocaleString('en-ZA')
    : value.toFixed(0);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
};

/* ------------------------------------------------------------------ */
/* Reading progress bar                                                */
/* ------------------------------------------------------------------ */
export const ReadingProgress: React.FC<{ targetId?: string }> = ({ targetId }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = targetId ? document.getElementById(targetId) : null;
      const start = el ? el.offsetTop : 0;
      const height = el ? el.scrollHeight : document.body.scrollHeight;
      const p = Math.max(0, Math.min(1, (window.scrollY - start) / Math.max(1, height - window.innerHeight)));
      setProgress(p);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [targetId]);

  return (
    <div className="fixed top-0 left-0 right-0 h-[2px] z-[80] bg-transparent no-print" aria-hidden="true">
      <div
        className="h-full origin-left"
        style={{
          transform: `scaleX(${progress})`,
          background: 'linear-gradient(90deg, var(--ow-forest) 0%, var(--ow-brass) 60%, var(--ow-brass-light) 100%)',
          transition: 'transform 120ms linear',
        }}
      />
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Parallax layer (subtle, pointer + scroll)                           */
/* ------------------------------------------------------------------ */
export const useParallax = (strength = 0.12) => {
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const onScroll = () => setOffset(window.scrollY * strength);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [strength]);
  return offset;
};

/* ------------------------------------------------------------------ */
/* Pointer spotlight for dark hero surfaces                            */
/* ------------------------------------------------------------------ */
export const useSpotlight = () => {
  const ref = useRef<HTMLDivElement | null>(null);
  const onMove = useCallback((e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
  }, []);
  return { ref, onMove };
};

/* ------------------------------------------------------------------ */
/* Marquee                                                             */
/* ------------------------------------------------------------------ */
export const Marquee: React.FC<{
  items: string[];
  className?: string;
  separator?: React.ReactNode;
  speed?: number;
}> = ({ items, className = '', separator, speed = 44 }) => {
  const row = [...items, ...items];
  return (
    <div className={`group relative overflow-hidden ${className}`} aria-hidden="true">
      <div
        className="flex w-max items-center gap-0 motion-safe:animate-[owMarquee_var(--dur)_linear_infinite] group-hover:[animation-play-state:paused]"
        style={{ ['--dur' as string]: `${speed}s` }}
      >
        {row.map((item, i) => (
          <React.Fragment key={`${item}-${i}`}>
            <span className="whitespace-nowrap">{item}</span>
            <span className="mx-6 inline-flex items-center opacity-50">{separator ?? '/'}</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Magnetic / lift hover wrapper                                       */
/* ------------------------------------------------------------------ */
export const Tilt: React.FC<{ children: React.ReactNode; className?: string; max?: number }> = ({
  children,
  className = '',
  max = 5,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);

  const onMove = (e: React.PointerEvent) => {
    if (prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) translateY(-4px)`;
  };

  const reset = () => {
    const el = ref.current;
    if (el) el.style.transform = 'perspective(900px) rotateX(0) rotateY(0) translateY(0)';
  };

  return (
    <div
      ref={ref}
      className={className}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ transition: 'transform 420ms cubic-bezier(0.22,1,0.36,1)' }}
    >
      {children}
    </div>
  );
};
