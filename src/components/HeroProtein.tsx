'use client';

import { useEffect, useRef, useState } from 'react';
import { asset } from '@/lib/paths';

type Chain = { id: string; xyz: number[] };

/**
 * A slowly rotating protein backbone for the home page.
 *
 * It draws the same pre-computed trace the 2D viewer uses — about 20 KB — on a plain canvas,
 * so it needs no WebGL, no 3D library and no outside request. It stops when it scrolls out of
 * view, when the tab is hidden, and for anyone who prefers reduced motion.
 */
export default function HeroProtein({ pdb, height = 420 }: { pdb: string; height?: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const chains = useRef<Chain[]>([]);
  const frame = useRef(0);
  const yaw = useRef(0.6);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let dead = false;
    fetch(asset(`/traces/${pdb}.json`))
      .then((r) => r.json())
      .then((d: { chains: Chain[] }) => {
        if (dead) return;
        chains.current = d.chains;
        setReady(true);
      })
      .catch(() => {});
    return () => {
      dead = true;
    };
  }, [pdb]);

  useEffect(() => {
    if (!ready) return;
    const el = canvas.current;
    if (!el) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pts = chains.current.flatMap((c) => c.xyz);
    const n = pts.length / 3;
    if (!n) return;

    let cx = 0, cy = 0, cz = 0;
    for (let i = 0; i < pts.length; i += 3) { cx += pts[i]; cy += pts[i + 1]; cz += pts[i + 2]; }
    cx /= n; cy /= n; cz /= n;
    let s2 = 0;
    for (let i = 0; i < pts.length; i += 3)
      s2 += (pts[i] - cx) ** 2 + (pts[i + 1] - cy) ** 2 + (pts[i + 2] - cz) ** 2;
    const span = 2.35 * Math.sqrt(s2 / n);

    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.05 });
    io.observe(el);

    const accent = () =>
      getComputedStyle(document.documentElement).getPropertyValue('--clay').trim() || '224 138 52';
    const second = () =>
      getComputedStyle(document.documentElement).getPropertyValue('--sky').trim() || '47 147 184';

    const render = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (el.width !== w * dpr || el.height !== h * dpr) { el.width = w * dpr; el.height = h * dpr; }
      const ctx = el.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const scale = (Math.min(w, h) / span) * 0.92;
      const cyw = Math.cos(yaw.current), syw = Math.sin(yaw.current);
      const pitch = 0.22;
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      const A = accent(), B = second();

      type Seg = { x1: number; y1: number; x2: number; y2: number; z: number; c: number };
      const segs: Seg[] = [];
      let zMin = Infinity, zMax = -Infinity;

      chains.current.forEach((ch, ci) => {
        const m = ch.xyz.length / 3;
        let px = 0, py = 0, pz = 0;
        for (let i = 0; i < m; i++) {
          const x0 = ch.xyz[i * 3] - cx, y0 = ch.xyz[i * 3 + 1] - cy, z0 = ch.xyz[i * 3 + 2] - cz;
          const x1 = x0 * cyw + z0 * syw;
          const z1 = -x0 * syw + z0 * cyw;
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
        ctx.globalAlpha = 0.18 + 0.72 * d;
        ctx.lineWidth = 1.2 + 3.6 * d;
        ctx.strokeStyle = `rgb(${s.c % 2 === 0 ? A : B})`;
        ctx.beginPath();
        ctx.moveTo(s.x1, s.y1);
        ctx.lineTo(s.x2, s.y2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const tick = () => {
      if (visible && !document.hidden && !reduce) {
        yaw.current += 0.0035;
        render();
      }
      frame.current = requestAnimationFrame(tick);
    };
    render();
    frame.current = requestAnimationFrame(tick);

    const ro = new ResizeObserver(render);
    ro.observe(el);
    return () => {
      cancelAnimationFrame(frame.current);
      io.disconnect();
      ro.disconnect();
    };
  }, [ready]);

  return (
    <canvas
      ref={canvas}
      style={{ height }}
      className="w-full"
      role="img"
      aria-label="A slowly rotating diagram of a protein backbone"
    />
  );
}
