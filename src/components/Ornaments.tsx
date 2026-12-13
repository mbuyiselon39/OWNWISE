import React from 'react';

/* ------------------------------------------------------------------ */
/* The academy crest                                                   */
/* ------------------------------------------------------------------ */
export const Crest: React.FC<{ className?: string; tone?: 'paper' | 'oxford' }> = ({
  className = '',
  tone = 'oxford',
}) => {
  const ink = tone === 'paper' ? '#FCFAF5' : '#15243D';
  const brass = tone === 'paper' ? '#D8BE8A' : '#C2A05A';
  return (
    <svg viewBox="0 0 64 76" className={className} fill="none" role="img" aria-label="OwnWise Academy crest">
      {/* shield */}
      <path d="M32 2 60 11v28c0 18-12 28-28 35C16 67 4 57 4 39V11L32 2Z" stroke={brass} strokeWidth="1.1" />
      <path d="M32 7 55 14.5V39c0 15.5-10.4 24.4-23 30.5C19.4 63.4 9 54.5 9 39V14.5L32 7Z" stroke={ink} strokeOpacity="0.35" strokeWidth="0.8" />
      {/* open book */}
      <path d="M17 45c5-2.6 9.4-2.2 15 .8 5.6-3 10-3.4 15-.8V31c-5-2.6-9.4-2.2-15 .8-5.6-3-10-3.4-15-.8v14Z" stroke={brass} strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M32 31.8v14" stroke={brass} strokeWidth="0.9" />
      {/* rising rule */}
      <path d="M24 39.5 29 36l4 2.6" stroke={ink} strokeOpacity="0.5" strokeWidth="0.9" />
      {/* knowledge point */}
      <circle cx="32" cy="21" r="2.2" fill={brass} />
      <path d="M26.5 24.5h11" stroke={brass} strokeWidth="0.8" />
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* Classical arch colonnade, used as a section watermark               */
/* ------------------------------------------------------------------ */
export const ArchColonnade: React.FC<{ className?: string; opacity?: number }> = ({
  className = '',
  opacity = 0.06,
}) => (
  <svg
    className={className}
    viewBox="0 0 800 400"
    fill="none"
    preserveAspectRatio="xMidYMax slice"
    aria-hidden="true"
    style={{ opacity }}
  >
    <defs>
      <pattern id="ow-arch" width="100" height="400" patternUnits="userSpaceOnUse">
        <path d="M10 400V170a40 40 0 0 1 80 0v230" stroke="currentColor" strokeWidth="1.1" />
        <path d="M22 400V172a28 28 0 0 1 56 0v228" stroke="currentColor" strokeWidth="0.6" />
        <path d="M10 170h80M10 186h80" stroke="currentColor" strokeWidth="0.6" />
        <path d="M50 118v-14M46 108l4-6 4 6" stroke="currentColor" strokeWidth="0.7" />
      </pattern>
    </defs>
    <rect width="800" height="400" fill="url(#ow-arch)" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* Engraved contour lines                                              */
/* ------------------------------------------------------------------ */
export const ContourField: React.FC<{ className?: string; opacity?: number }> = ({
  className = '',
  opacity = 0.09,
}) => (
  <svg className={className} viewBox="0 0 600 600" fill="none" aria-hidden="true" style={{ opacity }}>
    {Array.from({ length: 16 }).map((_, i) => {
      const k = i * 16;
      return (
        <path
          key={i}
          d={`M-40 ${300 + k * 0.8} C 90 ${210 + k}, 180 ${400 - k * 0.5}, 300 ${280 + k * 0.55} S 500 ${120 + k * 0.9}, 660 ${260 + k * 0.4}`}
          stroke="currentColor"
          strokeWidth={i % 5 === 0 ? 1 : 0.55}
        />
      );
    })}
  </svg>
);

/* ------------------------------------------------------------------ */
/* Rule with a centred lozenge                                         */
/* ------------------------------------------------------------------ */
export const RuleOrnament: React.FC<{ className?: string; tone?: 'brass' | 'ink' }> = ({
  className = '',
  tone = 'brass',
}) => {
  const c = tone === 'brass' ? '#C2A05A' : 'currentColor';
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px flex-1" style={{ backgroundColor: c, opacity: 0.45 }} />
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path d="M6 0.8 11.2 6 6 11.2 0.8 6 6 0.8Z" stroke={c} strokeWidth="0.9" />
        <circle cx="6" cy="6" r="1.2" fill={c} />
      </svg>
      <span className="h-px flex-1" style={{ backgroundColor: c, opacity: 0.45 }} />
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Engraved chart, animates its draw on reveal                         */
/* ------------------------------------------------------------------ */
export const EngravedChart: React.FC<{ className?: string; animate?: boolean }> = ({
  className = '',
  animate = true,
}) => (
  <svg className={className} viewBox="0 0 320 160" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="ow-chart-fill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2F5D46" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#2F5D46" stopOpacity="0" />
      </linearGradient>
    </defs>
    {[32, 64, 96, 128].map((y) => (
      <line key={y} x1="0" y1={y} x2="320" y2={y} stroke="#E2DACA" strokeWidth="0.8" strokeDasharray="2 4" />
    ))}
    {[0, 64, 128, 192, 256, 320].map((x) => (
      <line key={x} x1={x} y1="0" x2={x} y2="160" stroke="#E2DACA" strokeWidth="0.5" />
    ))}
    <path d="M0 132 32 124 64 128 96 108 128 114 160 96 192 78 224 84 256 56 288 44 320 30V160H0Z" fill="url(#ow-chart-fill)" />
    <path
      d="M0 132 32 124 64 128 96 108 128 114 160 96 192 78 224 84 256 56 288 44 320 30"
      stroke="#2F5D46"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={animate ? 'ow-draw' : undefined}
      pathLength={1}
    />
    <path d="M0 140 48 136 96 138 144 126 192 130 240 120 288 124 320 116" stroke="#C2A05A" strokeWidth="1.1" strokeDasharray="4 3" />
    {[112, 96, 78, 56, 30].map((y, i) => (
      <circle key={i} cx={[96, 160, 192, 256, 320][i]} cy={y} r="2.4" fill="#FCFAF5" stroke="#2F5D46" strokeWidth="1.2" />
    ))}
  </svg>
);

/* ------------------------------------------------------------------ */
/* Muted candlestick study chart (no neon, no terminal feel)           */
/* ------------------------------------------------------------------ */
export const StudyCandles: React.FC<{ className?: string }> = ({ className = '' }) => {
  const candles = [
    { x: 18, o: 92, c: 70, h: 60, l: 100, up: true },
    { x: 44, o: 70, c: 78, h: 64, l: 86, up: false },
    { x: 70, o: 78, c: 58, h: 50, l: 84, up: true },
    { x: 96, o: 58, c: 64, h: 52, l: 72, up: false },
    { x: 122, o: 64, c: 44, h: 36, l: 70, up: true },
    { x: 148, o: 44, c: 52, h: 38, l: 58, up: false },
    { x: 174, o: 52, c: 34, h: 28, l: 58, up: true },
    { x: 200, o: 34, c: 40, h: 30, l: 48, up: false },
    { x: 226, o: 40, c: 26, h: 20, l: 44, up: true },
    { x: 252, o: 26, c: 22, h: 18, l: 32, up: true },
  ];
  return (
    <svg className={className} viewBox="0 0 280 120" fill="none" role="img" aria-label="Illustrative candlestick study chart, fictional data">
      {[40, 80].map((y) => (
        <line key={y} x1="0" y1={y} x2="280" y2={y} stroke="#E2DACA" strokeWidth="0.7" />
      ))}
      {candles.map((k, i) => {
        const colour = k.up ? '#2F5D46' : '#6E2B38';
        const top = Math.min(k.o, k.c);
        const height = Math.max(3, Math.abs(k.o - k.c));
        return (
          <g key={i} className="ow-candle" style={{ animationDelay: `${i * 90}ms` }}>
            <line x1={k.x} y1={k.h} x2={k.x} y2={k.l} stroke={colour} strokeWidth="1" />
            <rect x={k.x - 5} y={top} width="10" height={height} stroke={colour} strokeWidth="1" fill={colour} fillOpacity="0.18" />
          </g>
        );
      })}
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* Portfolio allocation ring                                           */
/* ------------------------------------------------------------------ */
export const AllocationRing: React.FC<{ className?: string }> = ({ className = '' }) => {
  const r = 40;
  const c = 2 * Math.PI * r;
  const arcs = [
    { pct: 34, colour: '#2F5D46' },
    { pct: 22, colour: '#1D3557' },
    { pct: 18, colour: '#C2A05A' },
    { pct: 14, colour: '#6E2B38' },
    { pct: 12, colour: '#8C8577' },
  ];
  let offset = 0;
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" role="img" aria-label="Illustrative portfolio allocation ring">
      <circle cx="50" cy="50" r={r} stroke="#E2DACA" strokeWidth="9" />
      {arcs.map((a, i) => {
        const dash = (a.pct / 100) * c;
        const el = (
          <circle
            key={i}
            cx="50"
            cy="50"
            r={r}
            stroke={a.colour}
            strokeWidth="9"
            strokeDasharray={`${dash} ${c - dash}`}
            strokeDashoffset={-offset}
            transform="rotate(-90 50 50)"
            strokeLinecap="butt"
          />
        );
        offset += dash;
        return el;
      })}
      <circle cx="50" cy="50" r="27" fill="#FFFDFA" />
      <text x="50" y="47" textAnchor="middle" fontSize="6.5" fill="#5C574C" fontFamily="JetBrains Mono, monospace">
        ASSET
      </text>
      <text x="50" y="57" textAnchor="middle" fontSize="8" fill="#23262B" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        MIX
      </text>
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* Paper grain overlay                                                 */
/* ------------------------------------------------------------------ */
export const Grain: React.FC<{ className?: string; opacity?: number }> = ({ className = '', opacity = 0.35 }) => (
  <svg className={`pointer-events-none absolute inset-0 w-full h-full ${className}`} aria-hidden="true" style={{ opacity }}>
    <filter id="ow-grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" filter="url(#ow-grain)" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* Floating paper motes (very light, purely decorative)                */
/* ------------------------------------------------------------------ */
export const Motes: React.FC<{ count?: number }> = ({ count = 14 }) => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    {Array.from({ length: count }).map((_, i) => {
      const left = (i * 37 + 11) % 100;
      const delay = (i * 0.9) % 14;
      const dur = 14 + ((i * 3) % 9);
      const size = i % 4 === 0 ? 3 : 2;
      return (
        <span
          key={i}
          className="absolute rounded-full motion-safe:animate-[owFloat_var(--d)_ease-in-out_infinite]"
          style={{
            left: `${left}%`,
            top: `${(i * 23) % 100}%`,
            width: size,
            height: size,
            background: '#D8BE8A',
            opacity: 0.5,
            animationDelay: `${delay}s`,
            ['--d' as string]: `${dur}s`,
          }}
        />
      );
    })}
  </div>
);

/* ------------------------------------------------------------------ */
/* Chapter mark / folio number                                         */
/* ------------------------------------------------------------------ */
export const ChapterMark: React.FC<{ numeral: string; label: string; tone?: 'paper' | 'oxford' }> = ({
  numeral,
  label,
  tone = 'oxford',
}) => (
  <div className="flex items-center gap-3">
    <span
      className={`font-editorial text-2xl leading-none ${tone === 'paper' ? 'text-brass-light' : 'text-brass-ink'}`}
    >
      {numeral}
    </span>
    <span className={`h-6 w-px ${tone === 'paper' ? 'bg-paper/25' : 'bg-rule-strong'}`} aria-hidden="true" />
    <span
      className={`font-mono-num text-[10px] uppercase tracking-[0.24em] ${
        tone === 'paper' ? 'text-paper/60' : 'text-faint'
      }`}
    >
      {label}
    </span>
  </div>
);

/* ------------------------------------------------------------------ */
/* Warning seal for the fraud section                                  */
/* ------------------------------------------------------------------ */
export const WarningSeal: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
    <defs>
      <path id="ow-seal-top" d="M60 14a46 46 0 1 1-0.1 0" />
      <path id="ow-seal-bottom" d="M28 92a46 46 0 0 1 0-64" />
    </defs>
    <circle cx="60" cy="60" r="52" stroke="#6E2B38" strokeWidth="1.2" strokeDasharray="3 3" />
    <circle cx="60" cy="60" r="44" stroke="#6E2B38" strokeWidth="0.9" />
    <text fontSize="7.4" fill="#6E2B38" fontFamily="JetBrains Mono, monospace" letterSpacing="2.6">
      <textPath href="#ow-seal-top" startOffset="2%">NO GUARANTEED RETURNS · VERIFY · NO GUARANTEED RETURNS ·</textPath>
    </text>
    <text x="60" y="56" textAnchor="middle" fontSize="15" fill="#6E2B38" fontFamily="Newsreader, serif">
      Question
    </text>
    <text x="60" y="68" textAnchor="middle" fontSize="15" fill="#6E2B38" fontFamily="Newsreader, serif">
      the promise
    </text>
    <line x1="42" y1="74" x2="78" y2="74" stroke="#6E2B38" strokeWidth="0.8" />
  </svg>
);
