import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}

export const OwnWiseLogo: React.FC<LogoProps> = ({
  variant = 'dark',
  size = 'md',
  showWordmark = true,
  className = '',
}) => {
  const ink = variant === 'light' ? '#FFFFFF' : '#15243D';
  const dim = variant === 'light' ? 'rgba(255,255,255,0.6)' : '#5C574C';

  const markAccent = variant === 'light' ? '#D8BE8A' : '#2F5D46';

  const dims = {
    sm: { mark: 26, word: 'text-[15px]', tag: 'text-[9px]' },
    md: { mark: 32, word: 'text-[19px]', tag: 'text-[10px]' },
    lg: { mark: 40, word: 'text-[24px]', tag: 'text-[11px]' },
  }[size];

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={dims.mark}
        height={dims.mark}
        viewBox="0 0 36 36"
        fill="none"
        role="img"
        aria-label="OwnWise Academy logo"
      >
        <rect width="36" height="36" rx="7" fill={ink} />
        {/* Ascending ownership stroke - teal */}
        <path d="M7 27L14 9h3.4l-7 18H7Z" fill={markAccent} />
        {/* Stable base stroke - gold */}
        <path d="M15.6 27l5.4-12.4L26.4 27h-3.4l-2-4.6-2 4.6h-3.4Z" fill="#C2A05A" />
        {/* Knowledge point */}
        <circle cx="28" cy="10" r="2.4" fill={markAccent} />
      </svg>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={`${dims.word} font-extrabold tracking-[-0.02em]`}
            style={{ color: ink }}
          >
            OWN<span style={{ color: markAccent }}>WISE</span>
          </span>
          <span
            className={`${dims.tag} font-mono-num uppercase tracking-[0.28em] mt-1`}
            style={{ color: dim }}
          >
            Academy
          </span>
        </span>
      )}
    </span>
  );
};
