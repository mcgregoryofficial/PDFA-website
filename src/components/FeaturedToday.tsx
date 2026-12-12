'use client';

import Link from '@/components/SiteLink';
import { useEffect, useState } from 'react';
import ProteinDetail from './ProteinDetail';
import { PROTEINS } from '@/data/proteins';
import { featuredIndexForDay, lagosDate, lagosDayIndex, nextRotationAt, TZ } from '@/lib/rotation';

/**
 * The featured protein is computed in the browser from the Africa/Lagos calendar date, not
 * from build time. A statically generated page therefore still rotates at Lagos midnight
 * without being rebuilt, and every visitor worldwide sees the same protein on a given
 * Lagos day. It does not change on refresh.
 */
export default function FeaturedToday({ initialIndex }: { initialIndex: number }) {
  const [index, setIndex] = useState(initialIndex);
  const [date, setDate] = useState<string | null>(null);
  const [countdown, setCountdown] = useState<string>('');

  useEffect(() => {
    const sync = () => {
      setIndex(featuredIndexForDay(lagosDayIndex()));
      setDate(lagosDate());
    };
    sync();
    const tick = setInterval(() => {
      sync();
      const ms = nextRotationAt() - Date.now();
      const h = Math.floor(ms / 3_600_000);
      const m = Math.floor((ms % 3_600_000) / 60_000);
      setCountdown(h > 0 ? `${h}h ${m}m` : `${m}m`);
    }, 1000 * 30);
    const ms = nextRotationAt() - Date.now();
    const h = Math.floor(ms / 3_600_000);
    const m = Math.floor((ms % 3_600_000) / 60_000);
    setCountdown(h > 0 ? `${h}h ${m}m` : `${m}m`);
    return () => clearInterval(tick);
  }, []);

  const p = PROTEINS[index];

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-sand/55">
          {date ? (
            <>
              Featured for <strong className="font-medium text-sand">{date}</strong> ({TZ})
              {countdown && <span className="text-sand/40"> · changes in {countdown}</span>}
            </>
          ) : (
            <>Featured today ({TZ})</>
          )}
        </p>
        <div className="flex gap-2">
          <Link href={`/protein-of-the-day/${p.pdb}`} className="btn-ghost !py-2 !text-[13px]">
            Shareable page
          </Link>
          <Link href="/protein-of-the-day/archive" className="btn-ghost !py-2 !text-[13px]">
            Browse all {PROTEINS.length}
          </Link>
        </div>
      </div>
      <ProteinDetail p={p} />
    </div>
  );
}
