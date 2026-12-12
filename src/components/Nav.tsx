'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from './SiteLink';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import { NAV, PRIMARY } from './navItems';

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const active = (href: string) =>
    href === '/' ? path === '/' || path === '/index.html' : path.startsWith(href) || path.startsWith(href + '.html');

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-ink/80 backdrop-blur-xl">
        <nav className="wrap flex h-[58px] items-center gap-3" aria-label="Main">
          <Link href="/" className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-sky">
            <Logo />
          </Link>

          <ul className="ml-auto hidden items-center gap-0.5 lg:flex">
            {NAV.filter((n) => PRIMARY.includes(n.href)).map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={active(n.href) ? 'page' : undefined}
                  className={`rounded-full px-3 py-1.5 text-[0.86rem] transition-colors ${
                    active(n.href) ? 'bg-hover text-sand' : 'text-sand/60 hover:text-sand'
                  }`}
                >
                  {n.short ?? n.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className={`flex items-center gap-2 ${'lg:ml-2'} ml-auto lg:ml-2`}>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="site-menu"
              className="inline-flex items-center gap-2 rounded-full border border-line-2 px-3.5 py-[0.42rem] text-[0.84rem] text-sand transition-colors hover:bg-hover"
            >
              <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
              Menu
            </button>
          </div>
        </nav>
      </header>

      {/* Opens from the very top of the viewport, over the page, whatever the scroll position. */}
      <div
        className={`fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`}
        aria-hidden={!open}
      >
        <button
          type="button"
          tabIndex={-1}
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-ink/70 backdrop-blur-sm transition-opacity duration-200 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div
          id="site-menu"
          className={`absolute inset-x-0 top-0 max-h-[88vh] overflow-y-auto border-b border-line bg-ink-2 shadow-card transition-transform duration-250 ease-out ${
            open ? 'translate-y-0' : '-translate-y-full'
          }`}
        >
          <div className="wrap flex h-[58px] items-center">
            <Logo />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="ml-auto grid h-9 w-9 place-items-center rounded-full border border-line-2 text-sand/70 transition-colors hover:bg-hover hover:text-sand"
              aria-label="Close menu"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <ul className="wrap grid gap-x-6 gap-y-0.5 border-t border-line py-4 sm:grid-cols-2 lg:grid-cols-3">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={active(n.href) ? 'page' : undefined}
                  className={`flex items-baseline gap-2.5 rounded-xl px-3 py-2.5 transition-colors ${
                    active(n.href) ? 'bg-hover text-sand' : 'text-sand/75 hover:bg-hover hover:text-sand'
                  }`}
                >
                  <span className="text-[0.98rem]">{n.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
