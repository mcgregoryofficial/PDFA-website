import type { Metadata } from 'next';
import { PageHeader, Reveal } from '@/components/ui';
import { READINESS } from '@/data/readiness';

export const metadata: Metadata = {
  title: 'Content readiness',
  description: 'Internal pre-publication checklist.',
  robots: { index: false, follow: false },
};

const TONE: Record<string, string> = {
  ready: 'border-leaf/45 bg-leaf/10 text-leaf',
  verified: 'border-leaf/45 bg-leaf/10 text-leaf',
  supplied: 'border-sky/45 bg-sky/10 text-sky',
  'awaiting-approval': 'border-clay/50 bg-clay/10 text-clay',
  missing: 'border-red-400/45 bg-red-400/10 text-red-300',
};

const LABEL: Record<string, string> = {
  ready: 'Ready for publication',
  verified: 'Verified',
  supplied: 'Supplied',
  'awaiting-approval': 'Awaiting approval',
  missing: 'Missing',
};

export default function Page() {
  const areas = Array.from(new Set(READINESS.map((r) => r.area)));
  const blockers = READINESS.filter((r) => r.blocking && r.status !== 'ready' && r.status !== 'verified');
  const counts = Object.keys(LABEL).map((k) => ({
    k,
    n: READINESS.filter((r) => r.status === k).length,
  }));

  return (
    <>
      <PageHeader
        eyebrow="Internal — not linked from the public site"
        title="Content readiness"
        lede="What is supplied, what is verified, what is waiting on approval and what is missing. Nothing on the site has been filled with invented content to cover a gap."
      />

      <section className="wrap py-10">
        <div className="flex flex-wrap gap-2">
          {counts
            .filter((c) => c.n > 0)
            .map((c) => (
              <span
                key={c.k}
                className={`rounded-full border px-3 py-1 text-xs font-medium ${TONE[c.k]}`}
              >
                {LABEL[c.k]}: {c.n}
              </span>
            ))}
        </div>

        <div className="mt-8 rounded-xl border border-red-400/30 bg-red-400/[0.06] p-5">
          <h2 className="h3 text-red-200">
            {blockers.length} item{blockers.length === 1 ? '' : 's'} block a public launch
          </h2>
          <p className="prose-body mt-2">
            The site must not be treated as ready for public launch until PDFA has approved its
            branding, founder biographies, historical milestones, partner descriptions and
            scientific content.
          </p>
          <ul className="mt-4 space-y-1.5">
            {blockers.map((b) => (
              <li key={b.item} className="text-[14px] text-sand/85">
                <span className="text-sand/45">{b.area} · </span>
                {b.item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 space-y-10">
          {areas.map((area) => (
            <Reveal as="section" key={area}>
              <h2 className="h2">{area}</h2>
              <ul className="mt-4 space-y-3">
                {READINESS.filter((r) => r.area === area).map((r) => (
                  <li key={r.item} className="card">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="h3">{r.item}</h3>
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${TONE[r.status]}`}
                      >
                        {LABEL[r.status]}
                      </span>
                      {r.blocking && r.status !== 'ready' && r.status !== 'verified' && (
                        <span className="rounded-full border border-red-400/40 px-2 py-0.5 text-[10px] uppercase tracking-wider text-red-300">
                          Blocks launch
                        </span>
                      )}
                    </div>
                    <p className="prose-body mt-2">{r.detail}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
