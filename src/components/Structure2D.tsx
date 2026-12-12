'use client';

import { useCallback, useEffect, useRef } from 'react';

export type TraceChain = { id: string; xyz: number[] };

/**
 * Backbone trace straight from PDB text, for structures with no pre-built trace file —
 * anything opened from the live library rather than the curated collection.
 */
export function traceFromPdb(text: string): TraceChain[] {
  const chains = new Map<string, number[]>();
  for (const line of text.split('\n')) {
    if (line.startsWith('ENDMDL')) break;
    if (!line.startsWith('ATOM')) continue;
    if (line.slice(12, 16).trim() !== 'CA') continue;
    const alt = line[16];
    if (alt !== ' ' && alt !== 'A') continue;
    const id = line[21];
    let xyz = chains.get(id);
    if (!xyz) { xyz = []; chains.set(id, xyz); }
    xyz.push(
      parseFloat(line.slice(30, 38)),
      parseFloat(line.slice(38, 46)),
      parseFloat(line.slice(46, 54)),
    );
  }
  return [...chains].filter(([, xyz]) => xyz.length >= 6).map(([id, xyz]) => ({ id, xyz }));
}

const PALETTE = ['#e08e34', '#2f93b8', '#34b185', '#9a6bd0', '#d4556a', '#7b8794'];

/**
 * A flat rendering of the backbone: one point per residue, projected onto the page and
 * coloured by chain, with nearer segments drawn heavier and over further ones.
 *
 * It draws from a small pre-computed trace file served alongside the site, not from the full
 * structure, so it is quick, needs no WebGL, and works where outside requests are blocked.
 */
export default function Structure2D({
  chains,
  height,
  chain,
}: {
  chains: TraceChain[];
  height: number;
  chain: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const view = useRef({ yaw: 0.5, pitch: 0.25, zoom: 1, cx: 0, cy: 0, cz: 0, span: 1 });
  const drag = useRef<{ x: number; y: number } | null>(null);

  const fit = useCallback(() => {
    const pts = chains.flatMap((c) => c.xyz);
    const n = pts.length / 3;
    if (!n) return;
    const v = view.current;
    let sx = 0, sy = 0, sz = 0;
    for (let i = 0; i < pts.length; i += 3) { sx += pts[i]; sy += pts[i + 1]; sz += pts[i + 2]; }
    v.cx = sx / n; v.cy = sy / n; v.cz = sz / n;
    let s2 = 0;
    for (let i = 0; i < pts.length; i += 3)
      s2 += (pts[i] - v.cx) ** 2 + (pts[i + 1] - v.cy) ** 2 + (pts[i + 2] - v.cz) ** 2;
    v.span = 2.2 * Math.sqrt(s2 / n);
    v.zoom = 1;
    v.yaw = 0.5;
    v.pitch = 0.25;
  }, [chains]);

  const draw = useCallback(() => {
    const el = canvas.current;
    if (!el) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = el.clientWidth;
    const h = el.clientHeight;
    if (!w || !h) return;
    if (el.width !== w * dpr || el.height !== h * dpr) { el.width = w * dpr; el.height = h * dpr; }
    const ctx = el.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const v = view.current;
    const scale = (Math.min(w, h) / (v.span || 1)) * v.zoom;
    const cy = Math.cos(v.yaw), sy = Math.sin(v.yaw);
    const cp = Math.cos(v.pitch), sp = Math.sin(v.pitch);

    type Seg = { x1: number; y1: number; x2: number; y2: number; z: number; c: number };
    const segs: Seg[] = [];
    let zMin = Infinity, zMax = -Infinity;

    chains.forEach((ch, ci) => {
      if (chain !== 'all' && ch.id !== chain) return;
      const n = ch.xyz.length / 3;
      let px = 0, py = 0, pz = 0;
      for (let i = 0; i < n; i++) {
        const x0 = ch.xyz[i * 3] - v.cx;
        const y0 = ch.xyz[i * 3 + 1] - v.cy;
        const z0 = ch.xyz[i * 3 + 2] - v.cz;
        const x1 = x0 * cy + z0 * sy;
        const z1 = -x0 * sy + z0 * cy;
        const y1 = y0 * cp - z1 * sp;
        const z2 = y0 * sp + z1 * cp;
        const X = w / 2 + x1 * scale;
        const Y = h / 2 + y1 * scale;
        if (i > 0 && Math.hypot(X - px, Y - py) < scale * 9) {
          const z = (pz + z2) / 2;
          if (z < zMin) zMin = z;
          if (z > zMax) zMax = z;
          segs.push({ x1: px, y1: py, x2: X, y2: Y, z, c: ci });
        }
        px = X; py = Y; pz = z2;
      }
    });

    segs.sort((a, b) => a.z - b.z);
    const range = zMax - zMin || 1;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const s of segs) {
      const d = (s.z - zMin) / range;
      ctx.globalAlpha = 0.35 + 0.65 * d;
      ctx.lineWidth = 1.4 + 3.2 * d;
      ctx.strokeStyle = PALETTE[s.c % PALETTE.length];
      ctx.beginPath();
      ctx.moveTo(s.x1, s.y1);
      ctx.lineTo(s.x2, s.y2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }, [chains, chain]);

  useEffect(() => { fit(); draw(); }, [fit, draw]);

  useEffect(() => {
    const ro = new ResizeObserver(draw);
    if (canvas.current) ro.observe(canvas.current);
    return () => ro.disconnect();
  }, [draw]);

  return (
    <canvas
      ref={canvas}
      style={{ height, touchAction: 'none' }}
      className="w-full cursor-grab active:cursor-grabbing"
      role="img"
      aria-label="Flat backbone diagram of the structure. Drag to turn it, scroll to zoom."
      onDoubleClick={() => { fit(); draw(); }}
      onPointerDown={(e) => {
        drag.current = { x: e.clientX, y: e.clientY };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!drag.current) return;
        const v = view.current;
        v.yaw += (e.clientX - drag.current.x) * 0.01;
        v.pitch = Math.max(-1.4, Math.min(1.4, v.pitch + (e.clientY - drag.current.y) * 0.01));
        drag.current = { x: e.clientX, y: e.clientY };
        draw();
      }}
      onPointerUp={() => { drag.current = null; }}
      onPointerCancel={() => { drag.current = null; }}
      onWheel={(e) => {
        view.current.zoom = Math.max(0.3, Math.min(6, view.current.zoom * (e.deltaY > 0 ? 0.9 : 1.1)));
        draw();
      }}
    />
  );
}
