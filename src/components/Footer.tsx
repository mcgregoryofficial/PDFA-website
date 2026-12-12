import Link from '@/components/SiteLink';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import { ORG } from '@/data/org';
import { NAV } from './navItems';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-ink-2">
      <div className="wrap grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Logo size={42} />
          <p className="mt-4 max-w-sm text-[15px] italic text-sand/70">{ORG.motto}</p>
          <p className="mt-4 text-sm text-sand/55">
            <a className="link" href={`mailto:${ORG.email}`}>
              {ORG.email}
            </a>
          </p>
          {ORG.linkedin ? (
            <p className="mt-1.5 text-sm">
              <a className="link" href={ORG.linkedin} target="_blank" rel="noreferrer noopener">
                PDFA on LinkedIn
              </a>
            </p>
          ) : (
            <p className="mt-1.5 text-xs text-sand/40">
              {/* Replace with the organisation LinkedIn page once its URL is supplied. */}
              LinkedIn page: to be added
            </p>
          )}
        </div>

        <nav aria-label="Footer: about">
          <h2 className="eyebrow">The organisation</h2>
          <ul className="mt-3 space-y-2">
            {NAV.slice(1, 7).map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-sm text-sand/65 hover:text-sand">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer: more">
          <h2 className="eyebrow">More</h2>
          <ul className="mt-3 space-y-2">
            {NAV.slice(7).map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-sm text-sand/65 hover:text-sand">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-2 py-5 text-xs text-sand/45 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-3">
            <ThemeToggle />
            <span>&copy; {new Date().getFullYear()} Protein Design For Africa. All rights reserved.</span>
          </p>
          <p>
            Structures from the{' '}
            <a className="link" href="https://www.rcsb.org" target="_blank" rel="noreferrer noopener">
              RCSB Protein Data Bank
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
