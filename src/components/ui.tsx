'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import type { Status } from '@/data/org';

export function Reveal({
  children,
  delay = 0,
  as = 'div',
}: {
  children: ReactNode;
  delay?: number;
  as?: 'div' | 'section' | 'li' | 'article';
}) {
  const reduce = useReducedMotion();
  const M = motion[as];
  return (
    <M
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  );
}

const TONE: Record<Status, string> = {
  verified: 'border-leaf/45 bg-leaf/10 text-leaf',
  supplied: 'border-sky/45 bg-sky/10 text-sky',
  'awaiting-approval': 'border-clay/50 bg-clay/10 text-clay',
  missing: 'border-line-2 bg-hover text-sand/55',
};

const SHORT: Record<Status, string> = {
  verified: 'Verified',
  supplied: 'Supplied by PDFA',
  'awaiting-approval': 'Awaiting approval',
  missing: 'Missing',
};

export function StatusBadge({ status, title }: { status: Status; title?: string }) {
  return (
    <span
      title={title}
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${TONE[status]}`}
    >
      {SHORT[status]}
    </span>
  );
}

export function PageHeader({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
}) {
  return (
    <header className="border-b border-line bg-gradient-to-b from-ink-2 to-ink">
      <div className="wrap py-12 sm:py-16">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="h1 mt-3 max-w-3xl">{title}</h1>
          {lede && <p className="lede mt-4 max-w-2xl">{lede}</p>}
        </Reveal>
      </div>
    </header>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return (
    <p className="mt-3 rounded-lg border-l-2 border-clay/60 bg-clay/5 px-3.5 py-2.5 text-[13px] leading-relaxed text-sand/70">
      {children}
    </p>
  );
}
