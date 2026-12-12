'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Structure2D, { traceFromPdb, type TraceChain } from './Structure2D';
import { asset } from '@/lib/paths';

type Style = 'cartoon' | 'surface' | 'stick' | 'sphere';
type Mode = '3d' | '2d';

const STYLES: { id: Style; label: string }[] = [
  { id: 'cartoon', label: 'Cartoon' },
  { id: 'surface', label: 'Surface' },
  { id: 'stick', label: 'Stick' },
  { id: 'sphere', label: 'Sphere' },
];

const SRC = 'https://cdnjs.cloudflare.com/ajax/libs/3Dmol/2.4.2/3Dmol-min.js';

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    $3Dmol?: any;
  }
}

let loader: Promise<void> | null = null;
function load3Dmol(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.$3Dmol) return Promise.resolve();
  if (loader) return loader;
  loader = new Promise<void>((resolve, reject) => {
    const s = document.createElement('script');
    s.src = SRC;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('The 3D viewer library could not be loaded.'));
    document.head.appendChild(s);
  });
  return loader;
}

function hasWebGL(): boolean {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

const Seg = ({
  options,
  value,
  onChange,
  disabled,
}: {
  options: { id: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
}) => (
  <div className="inline-flex rounded-full border border-line-2 p-[3px]">
    {options.map((o) => (
      <button
        key={o.id}
        type="button"
        disabled={disabled}
        onClick={() => onChange(o.id)}
        aria-pressed={value === o.id}
        className={`rounded-full px-3 py-[0.3rem] text-[0.78rem] transition-colors disabled:opacity-40 ${
          value === o.id ? 'bg-sky text-ink' : 'text-sand/65 hover:text-sand'
        }`}
      >
        {o.label}
      </button>
    ))}
  </div>
);

export default function StructureViewer({ pdb, height = 440 }: { pdb: string; height?: number }) {
  const host = useRef<HTMLDivElement>(null);
  const wrapper = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const viewer = useRef<any>(null);

  const [mode, setMode] = useState<Mode>('3d');
  const [style, setStyle] = useState<Style>('cartoon');
  const [chain, setChain] = useState('all');
  const [chains, setChains] = useState<string[]>([]);
  const [trace, setTrace] = useState<TraceChain[]>([]);
  const [text, setText] = useState<string | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [message, setMessage] = useState('');
  const [note, setNote] = useState('');
  const [spin, setSpin] = useState(false);
  const [full, setFull] = useState(false);

  // The backbone trace ships with the site, so the 2D view is ready immediately and keeps
  // working where outside requests are blocked. The full structure, needed only for 3D, is
  // fetched from the PDB when the 3D view is actually opened.
  useEffect(() => {
    let dead = false;
    setState('loading');
    setTrace([]);
    setText(null);
    setChain('all');
    setNote('');
    setMode(hasWebGL() ? '3d' : '2d');
    if (!hasWebGL()) setNote('This browser has no WebGL, so only the 2D view is available.');

    fetch(asset(`/traces/${pdb}.json`))
      .then((r) => {
        if (!r.ok) throw new Error(`No backbone trace for ${pdb}.`);
        return r.json();
      })
      .then((d: { chains: TraceChain[] }) => {
        if (dead) return;
        setTrace(d.chains);
        setChains(d.chains.map((c) => c.id).sort());
        setState('ready');
      })
      .catch(() => {
        // No pre-built trace: this structure came from the live library. Derive the backbone
        // from the full coordinates instead.
        if (dead) return;
        return fetch(`https://files.rcsb.org/download/${pdb}.pdb`)
          .then((r) => {
            if (!r.ok) throw new Error(`The PDB server returned ${r.status} for ${pdb}.`);
            return r.text();
          })
          .then((t) => {
            if (dead) return;
            const chains = traceFromPdb(t);
            if (chains.length === 0) throw new Error(`No protein backbone found in ${pdb}.`);
            setText(t);
            setTrace(chains);
            setChains(chains.map((c) => c.id).sort());
            setState('ready');
          })
          .catch((e) => {
            if (dead) return;
            setMessage(e instanceof Error ? e.message : 'The structure could not be loaded.');
            setState('error');
          });
      });
    return () => {
      dead = true;
    };
  }, [pdb]);

  // Full coordinates, fetched the first time the 3D view is opened.
  useEffect(() => {
    if (mode !== '3d' || text || state !== 'ready') return;
    let dead = false;
    fetch(`https://files.rcsb.org/download/${pdb}.pdb`)
      .then((r) => {
        if (!r.ok) throw new Error(`The PDB server returned ${r.status} for ${pdb}.`);
        return r.text();
      })
      .then((t) => !dead && setText(t))
      .catch(() => {
        if (dead) return;
        setMode('2d');
        setNote('The full structure could not be fetched from the PDB here, so the 2D view is shown. The 3D view works on a normally hosted site.');
      });
    return () => {
      dead = true;
    };
  }, [mode, text, state, pdb]);

  const paint = useCallback((s: Style, c: string) => {
    const v = viewer.current;
    if (!v) return;
    const sel = c === 'all' ? {} : { chain: c };
    v.setStyle({}, {});
    v.removeAllSurfaces();
    if (c !== 'all') v.setStyle({}, { cartoon: { color: '#44525e', opacity: 0.35 } });
    if (s === 'cartoon') v.setStyle(sel, { cartoon: { colorscheme: 'ssJmol' } });
    else if (s === 'stick') v.setStyle(sel, { stick: { radius: 0.17, colorscheme: 'Jmol' } });
    else if (s === 'sphere') v.setStyle(sel, { sphere: { scale: 0.32, colorscheme: 'Jmol' } });
    else {
      v.setStyle(sel, { cartoon: { color: '#e08e34', opacity: 0.95 } });
      v.addSurface(window.$3Dmol.SurfaceType.VDW, { opacity: 0.78, color: '#60cbeb' }, sel);
    }
    v.render();
  }, []);

  // Build the 3D viewer only while the 3D view is on screen.
  useEffect(() => {
    if (mode !== '3d' || !text || state !== 'ready') return;
    let dead = false;
    load3Dmol()
      .then(() => {
        if (dead || !host.current) return;
        host.current.innerHTML = '';
        const v = window.$3Dmol.createViewer(host.current, { backgroundColor: 'rgba(0,0,0,0)' });
        viewer.current = v;
        v.addModel(text, 'pdb');
        v.zoomTo();
        v.render();
        paint(style, chain);
      })
      .catch((e: unknown) => {
        if (dead) return;
        setMode('2d');
        setNote(e instanceof Error ? `${e.message} Showing the 2D view.` : 'Showing the 2D view.');
      });
    return () => {
      dead = true;
      viewer.current = null;
    };
    // style/chain are applied by the effect below once the viewer exists
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, text, state, paint]);

  useEffect(() => {
    if (mode === '3d' && viewer.current) paint(style, chain);
  }, [mode, style, chain, paint]);

  useEffect(() => {
    if (mode === '3d' && viewer.current) viewer.current.spin(spin ? 'y' : false);
  }, [mode, spin]);

  useEffect(() => {
    const onChange = () => setFull(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  useEffect(() => {
    if (mode === '3d' && viewer.current) {
      const t = setTimeout(() => viewer.current?.resize(), 120);
      return () => clearTimeout(t);
    }
  }, [full, mode]);

  const toggleFull = async () => {
    if (!wrapper.current) return;
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await wrapper.current.requestFullscreen();
    } catch {
      setNote('This browser would not allow full-screen mode.');
    }
  };

  const h = full ? Math.round(window.innerHeight * 0.78) : height;

  return (
    <div ref={wrapper} className="rounded-2xl border border-line bg-card p-3 shadow-card sm:p-4">
      <div className="viewer-frame relative overflow-hidden rounded-xl bg-ink-2">
        {mode === '3d' ? (
          <div ref={host} style={{ height: h }} className="relative w-full" role="img" aria-label={`Three-dimensional structure of PDB entry ${pdb}`} />
        ) : trace.length ? (
          <Structure2D chains={trace} height={h} chain={chain} />
        ) : (
          <div style={{ height: h }} />
        )}

        {state !== 'ready' && (
          <div className="absolute inset-0 grid place-items-center bg-ink-2 px-6 text-center">
            {state === 'loading' ? (
              <p className="text-[0.9rem] text-sand/55">Loading structure {pdb}…</p>
            ) : (
              <div>
                <p className="text-[0.9rem] text-sand/80">{message}</p>
                <a className="link mt-2 inline-block text-[0.9rem]" href={`https://www.rcsb.org/structure/${pdb}`} target="_blank" rel="noreferrer noopener">
                  Open {pdb} at RCSB instead
                </a>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Seg
          options={[
            { id: '3d', label: '3D' },
            { id: '2d', label: '2D' },
          ]}
          value={mode}
          onChange={(v) => setMode(v as Mode)}
          disabled={state !== 'ready'}
        />

        {mode === '3d' && (
          <Seg options={STYLES} value={style} onChange={(v) => setStyle(v as Style)} disabled={state !== 'ready'} />
        )}

        {chains.length > 1 && (
          <label className="flex items-center gap-2 text-[0.78rem] text-sand/60">
            Chain
            <select
              value={chain}
              onChange={(e) => setChain(e.target.value)}
              className="rounded-full border border-line-2 bg-ink px-2.5 py-[0.28rem] text-[0.78rem] text-sand focus:border-sky focus:outline-none"
            >
              <option value="all">All</option>
              {chains.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
        )}

        <div className="ml-auto flex gap-1.5">
          {mode === '3d' && (
            <button
              type="button"
              onClick={() => setSpin((v) => !v)}
              aria-pressed={spin}
              disabled={state !== 'ready'}
              className="rounded-full border border-line-2 px-3 py-[0.3rem] text-[0.78rem] text-sand/65 transition-colors hover:bg-hover hover:text-sand disabled:opacity-40"
            >
              {spin ? 'Stop' : 'Spin'}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              if (mode === '3d') {
                viewer.current?.zoomTo();
                viewer.current?.render();
              } else {
                setChain((c) => c); // 2D resets by re-rendering
                window.dispatchEvent(new Event('resize'));
              }
            }}
            disabled={state !== 'ready'}
            className="rounded-full border border-line-2 px-3 py-[0.3rem] text-[0.78rem] text-sand/65 transition-colors hover:bg-hover hover:text-sand disabled:opacity-40"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={toggleFull}
            className="rounded-full border border-line-2 px-3 py-[0.3rem] text-[0.78rem] text-sand/65 transition-colors hover:bg-hover hover:text-sand"
          >
            {full ? 'Exit full screen' : 'Full screen'}
          </button>
        </div>
      </div>

      <p className="mt-2.5 text-[11px] leading-relaxed text-sand/40">
        {mode === '3d'
          ? 'Drag to rotate · scroll or pinch to zoom · right-click or two-finger drag to pan.'
          : 'A flat backbone diagram, one point per residue, coloured by chain. Drag to turn it · scroll to zoom · double-click to reset.'}{' '}
        {mode === '3d' ? 'Full coordinates from the RCSB PDB.' : 'Drawn from a backbone trace of the PDB entry.'}
        {note && <span className="mt-1 block text-clay">{note}</span>}
      </p>
    </div>
  );
}
