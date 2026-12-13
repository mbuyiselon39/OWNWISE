import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { currentTheme, toggleTheme, watchTheme, type ThemeChoice } from '../lib/theme';

/**
 * One control, one idea: switch the reading surface. It reflects the theme
 * that is actually on the document (set by the head bootstrap or another tab)
 * rather than keeping its own copy of the state.
 */
export const ThemeToggle: React.FC<{ className?: string; labelled?: boolean }> = ({
  className = '',
  labelled = false,
}) => {
  const [theme, setTheme] = useState<ThemeChoice>(() =>
    typeof document === 'undefined' ? 'light' : currentTheme()
  );

  useEffect(() => {
    const sync = () => setTheme(currentTheme());
    const stopWatching = watchTheme();
    window.addEventListener('ow:themechange', sync);
    return () => {
      stopWatching();
      window.removeEventListener('ow:themechange', sync);
    };
  }, []);

  const dark = theme === 'dark';
  const label = dark ? 'Switch to the paper reading surface' : 'Switch to the dark reading surface';

  return (
    <button
      type="button"
      onClick={() => setTheme(toggleTheme())}
      title={label}
      aria-label={label}
      aria-pressed={dark}
      className={`inline-flex items-center gap-2 rounded-sm border border-paper/20 px-2.5 py-1.5 text-[12.5px] text-paper/80 transition-colors hover:border-brass/60 hover:text-paper ${className}`}
    >
      {dark ? (
        <Sun className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
      ) : (
        <Moon className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
      )}
      {labelled && <span>{dark ? 'Paper' : 'Night'}</span>}
    </button>
  );
};
