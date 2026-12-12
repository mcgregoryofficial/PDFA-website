'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import StructureViewer from '@/components/StructureViewer';
import { searchPdb, TOPICS, type Hit } from '@/lib/rcsb';

const ROWS = 24;

export default function Library() {
  const [text, setText] = useState('');
  const [query, setQuery] = useState('');
  const [hits, setHits] = useState<Hit[]>([]);
  const [total, setTotal] = useState(0);
  const [state, setState] = useState<'idle' | 'loading' | 'more' | 'error'>('loading');
  const [message, setMessage] = useState('');
  const [open, setOpen] = useState<Hit | null>(null);
  const abort = useRef<AbortController | null>(null);

  const run = useCallback(async (q: string, start: number) => {
    abort.current?.abort();
    const ctrl = new AbortController();
    abort.current = ctrl;
    setState(start === 0 ? 'loading' : 'more');
    setMessage('');
    try {
      const r = await searchPdb(q, { start, rows: ROWS, signal: ctrl.signal });
      setTotal(r.total);
      setHits((prev) => (start === 0 ? r.hits : [...prev, ...r.hits]));
      setState('idle');
    } catch (e) {
      if (ctrl.signal.aborted) return;
      setMessage(e instanceof Error ? e.message : 'The search could not be completed.');
      setState('error');
    }
  }, []);

  // debounce typing so every keystroke is not a request
  useEffect(() => {
    const t = setTimeout(() => setQuery(text), 350);
    return () => clearTimeout(t);
  }, [text]);

  useEffect(() => {
    run(query, 0);
  }, [query, run]);

  return (
    <div>
      <div className="sticky top-[58px] z-20 -mx-5 bg-ink/85 px-5 py-3 backdrop-blur-xl sm:-mx-8 sm:px-8">
        <label className="relative block">
          <span className="sr-only">Search the Protein Data Bank</span>
          <svg
            viewBox="0 0 24 24" width="17" height="17" aria-hidden
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sand/40"
            fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <input
            type="search"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Search by protein, organism, disease, author or PDB ID…"
            className="field !rounded-full !bg-card !py-3 !pl-11 !pr-4 shadow-card"
          />
        </label>

        <div className="mt-2.5 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {TOPICS.map((t) => (
            <button
              key={t.label}
              type="button"
              onClick={() => setText(t.query)}
              className={`shrink-0 rounded-full border px-3 py-1 text-[0.78rem] transition-all duration-200 hover:-translate-y-px ${
                text === t.query
                  ? 'border-sky bg-sky/12 text-sand'
                  : 'border-line-2 text-sand/60 hover:bg-hover hover:text-sand'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-3 text-[0.82rem] text-sand/50" aria-live="polite">
        {state === 'loading'
          ? 'Searching the Protein Data Bank…'
          : state === 'error'
            ? ''
            : total > 0
              ? `${total.toLocaleString()} structure${total === 1 ? '' : 's'} found · showing ${hits.length}`
              : query
                ? 'Nothing matched that.'
                : ''}
      </p>

      {state === 'error' && (
        <div className="card mt-4 border-clay/40">
          <p className="prose-body">{message}</p>
          <button type="button" onClick={() => run(query, 0)} className="btn-ghost mt-4">
            Try again
          </button>
        </div>
      )}

      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {hits.map((h, i) => (
          <li key={h.pdb}>
            <button
              type="button"
              onClick={() => setOpen(h)}
              style={{ animationDelay: `${Math.min(i, 11) * 28}ms` }}
              className="card card-hover motion-safe:animate-[rise_.4s_ease-out_both] h-full w-full text-left transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[0.78rem] font-semibold text-clay">{h.pdb}</span>
                <span className="text-[0.7rem] uppercase tracking-wider text-sand/40">
                  {h.method}
                  {h.resolution ? ` · ${h.resolution} Å` : ''}
                </span>
              </div>
              <h3 className="mt-2 line-clamp-3 text-[0.92rem] font-medium leading-snug">
                {h.title || h.molecules[0] || h.pdb}
              </h3>
              {h.organisms.length > 0 && (
                <p className="mt-1.5 line-clamp-1 text-[0.8rem] italic text-sky">
                  {h.organisms.slice(0, 2).join(', ')}
                </p>
              )}
              <p className="mt-2 text-[0.72rem] text-sand/40">Released {h.released}</p>
            </button>
          </li>
        ))}
      </ul>

      {hits.length > 0 && hits.length < total && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            disabled={state === 'more'}
            onClick={() => run(query, hits.length)}
            className="btn-ghost disabled:opacity-60"
          >
            {state === 'more' ? 'Loading…' : 'Load more'}
          </button>
        </div>
      )}

      {open && <Detail hit={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

function Detail({ hit, onClose }: { hit: Hit; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-ink/75 backdrop-blur-sm motion-safe:animate-[fade_.2s_ease-out]"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${hit.pdb}: ${hit.title}`}
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-2xl border border-line bg-ink-2 p-5 shadow-card motion-safe:animate-[rise_.28s_ease-out] sm:rounded-2xl sm:p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <span className="font-mono text-[0.8rem] font-semibold text-clay">{hit.pdb}</span>
            <h2 className="h3 mt-1">{hit.title || hit.pdb}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line-2 text-sand/70 transition-colors hover:bg-hover hover:text-sand"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="mt-4">
          <StructureViewer pdb={hit.pdb} height={360} />
        </div>

        <dl className="mt-4 grid gap-x-6 gap-y-2 text-[0.86rem] sm:grid-cols-2">
          {hit.organisms.length > 0 && (
            <div>
              <dt className="text-[0.72rem] uppercase tracking-wider text-sand/45">Organism</dt>
              <dd className="italic text-sand/85">{hit.organisms.join(', ')}</dd>
            </div>
          )}
          <div>
            <dt className="text-[0.72rem] uppercase tracking-wider text-sand/45">Method</dt>
            <dd className="text-sand/85">
              {hit.method}
              {hit.resolution ? ` · ${hit.resolution} Å` : ''}
            </dd>
          </div>
          {hit.molecules.length > 0 && (
            <div className="sm:col-span-2">
              <dt className="text-[0.72rem] uppercase tracking-wider text-sand/45">Molecules</dt>
              <dd className="text-sand/85">{hit.molecules.join(' · ')}</dd>
            </div>
          )}
          <div>
            <dt className="text-[0.72rem] uppercase tracking-wider text-sand/45">Released</dt>
            <dd className="text-sand/85">{hit.released}</dd>
          </div>
        </dl>

        <p className="mt-5">
          <a
            className="link text-[0.88rem]"
            href={`https://www.rcsb.org/structure/${hit.pdb}`}
            target="_blank"
            rel="noreferrer noopener"
          >
            Open {hit.pdb} at RCSB PDB
          </a>
        </p>
      </div>
    </div>
  );
}
