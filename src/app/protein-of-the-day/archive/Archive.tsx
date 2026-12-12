'use client';

import Link from '@/components/SiteLink';
import { useMemo, useState } from 'react';
import { CATEGORIES, PROTEINS } from '@/data/proteins';
import { featuredIndexForDay, lagosDayIndex } from '@/lib/rotation';

export default function Archive() {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('all');
  const [scope, setScope] = useState<'all' | 'endemic' | 'global-high-burden'>('all');

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return PROTEINS.filter((p) => {
      if (cat !== 'all' && p.category !== cat) return false;
      if (scope !== 'all' && p.scope !== scope) return false;
      if (!needle) return true;
      const hay = [p.name, p.disease, p.pdb, p.title, p.function, p.africa, ...p.organisms, ...p.genes, ...p.uniprot]
        .join(' ')
        .toLowerCase();
      return hay.includes(needle);
    });
  }, [q, cat, scope]);

  const randomHref = () => {
    const pick = PROTEINS[Math.floor(Math.random() * PROTEINS.length)];
    return `/protein-of-the-day/${pick.pdb}`;
  };

  const todayPdb = PROTEINS[featuredIndexForDay(lagosDayIndex())].pdb;

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="flex-1">
          <span className="sr-only">Search the collection</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search protein, disease, organism, gene or PDB ID…"
            className="field"
          />
        </label>
        <label className="sm:w-56">
          <span className="sr-only">Filter by disease</span>
          <select value={cat} onChange={(e) => setCat(e.target.value)} className="field">
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
        <Link href={randomHref()} className="btn-ghost shrink-0">
          Random
        </Link>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {(
          [
            ['all', 'Any scope'],
            ['endemic', 'Endemic to Africa'],
            ['global-high-burden', 'Global, high African burden'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setScope(id)}
            aria-pressed={scope === id}
            className={`rounded-full border px-3 py-1 text-xs transition-colors ${
              scope === id
                ? 'border-sky/60 bg-sky/15 text-sand'
                : 'border-line-2 text-sand/60 hover:border-line-2 hover:text-sand'
            }`}
          >
            {label}
          </button>
        ))}
        <p className="ml-auto text-xs text-sand/45" aria-live="polite">
          {results.length} of {PROTEINS.length}
        </p>
      </div>

      {results.length === 0 ? (
        <p className="mt-10 text-sand/60">
          Nothing matches that. Try a disease name, an organism, or a PDB identifier.
        </p>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((p) => (
            <li key={p.pdb}>
              <Link href={`/protein-of-the-day/${p.pdb}`} className="card block h-full">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-sand/45">{p.pdb}</span>
                  {p.pdb === todayPdb && (
                    <span className="rounded-full border border-clay/50 bg-clay/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-clay">
                      Today
                    </span>
                  )}
                </div>
                <h3 className="mt-2 text-[15px] font-semibold leading-snug">{p.name}</h3>
                <p className="mt-1.5 text-xs text-sky">{p.disease}</p>
                <p className="prose-body mt-2 line-clamp-3 text-[13px]">{p.function}</p>
                <p className="mt-3 text-[11px] text-sand/40">
                  {p.method}
                  {p.resolution ? ` · ${p.resolution} Å` : ''}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
