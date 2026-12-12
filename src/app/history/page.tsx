import type { Metadata } from 'next';
import { PageHeader, Reveal, StatusBadge, Note } from '@/components/ui';
import { TIMELINE, UNVERIFIED_CLAIMS } from '@/data/timeline';

export const metadata: Metadata = {
  title: 'Our History',
  description:
    'A documented timeline of PDFA, with the source for each milestone and a clear separation between completed work and work in progress.',
};

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Our history"
        title="What has actually happened, with the receipts"
        lede="Each milestone below is either verified against a public source, with the link given, or supplied by PDFA and labelled as such. Nothing has been dated retrospectively to fill a gap."
      />

      <section className="wrap py-12 sm:py-16">
        <ol className="relative space-y-8 border-l border-line pl-6 sm:pl-8">
          {TIMELINE.map((m, i) => (
            <Reveal as="li" key={m.title} delay={i * 0.04}>
              <span
                aria-hidden
                className={`absolute -left-[5px] mt-2 h-2.5 w-2.5 rounded-full ${
                  m.state === 'ongoing' ? 'bg-sky' : 'bg-clay'
                }`}
              />
              <div className="flex flex-wrap items-center gap-2">
                <time className="text-xs font-semibold uppercase tracking-wider text-sand/50">
                  {m.date}
                </time>
                <span className="rounded-full border border-line-2 px-2 py-0.5 text-[10px] uppercase tracking-wider text-sand/55">
                  {m.state === 'ongoing' ? 'Ongoing' : 'Completed'}
                </span>
                <StatusBadge status={m.status} />
              </div>
              <h2 className="h3 mt-2">{m.title}</h2>
              <p className="prose-body mt-2 max-w-3xl">{m.body}</p>
              {m.note && <Note>{m.note}</Note>}
              {m.sources.length > 0 && (
                <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13px]">
                  {m.sources.map((s) => (
                    <a key={s.url} className="link" href={s.url} target="_blank" rel="noreferrer noopener">
                      {s.label}
                    </a>
                  ))}
                </p>
              )}
              {m.sources.length === 0 && m.status === 'supplied' && (
                <p className="mt-3 text-[12px] text-sand/40">
                  No public source available. Add one here if a link, email or certificate exists.
                </p>
              )}
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="border-t border-line bg-ink-2">
        <div className="wrap py-12">
          <h2 className="h2">Not published, and why</h2>
          <p className="prose-body mt-2 max-w-3xl">
            The following were proposed for this timeline but could not be substantiated. They are
            listed here, rather than written into the history, so that PDFA can supply evidence or
            decide to drop them.
          </p>
          <ul className="mt-6 space-y-4">
            {UNVERIFIED_CLAIMS.map((u) => (
              <li key={u.claim} className="card">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="h3">{u.claim}</h3>
                  <StatusBadge status="missing" />
                </div>
                <p className="prose-body mt-2">{u.problem}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
