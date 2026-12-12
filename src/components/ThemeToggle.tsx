'use client';

import { useEffect, useState } from 'react';

export type Theme = 'dark' | 'light';

/**
 * Runs before paint, so the page never flashes the wrong theme. Kept inline in <head>.
 * Light is the default: only a choice the visitor has made themselves turns on dark mode.
 */
export const THEME_INIT = `(function(){try{var t=localStorage.getItem('pdfa-theme');if(t!=='dark'&&t!=='light'){t='light'}document.documentElement.setAttribute('data-theme',t)}catch(e){document.documentElement.setAttribute('data-theme','light')}})()`;

export default function ThemeToggle({ className = '' }: { className?: string }) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const t = document.documentElement.getAttribute('data-theme');
    setTheme(t === 'dark' ? 'dark' : 'light');
  }, []);

  const set = (next: Theme) => {
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('pdfa-theme', next);
    } catch {
      /* private browsing: the choice just will not persist */
    }
  };

  const next: Theme = theme === 'light' ? 'dark' : 'light';

  return (
    <button
      type="button"
      onClick={() => set(next)}
      aria-label={theme ? `Switch to ${next} mode` : 'Switch colour theme'}
      title={theme ? `Switch to ${next} mode` : 'Switch colour theme'}
      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line-2 text-sand/70 transition-colors hover:bg-hover hover:text-sand ${className}`}
    >
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        {theme === 'light' ? (
          <path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1Z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2.6v2M12 19.4v2M2.6 12h2M19.4 12h2M5.4 5.4l1.4 1.4M17.2 17.2l1.4 1.4M18.6 5.4l-1.4 1.4M6.8 17.2l-1.4 1.4" />
          </>
        )}
      </svg>
    </button>
  );
}
