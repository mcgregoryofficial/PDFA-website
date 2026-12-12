import type { Metadata } from 'next';
import { PageHeader, Reveal, StatusBadge } from '@/components/ui';
import { PROJECTS } from '@/data/projects';

export const metadata: Metadata = {
  title: 'Research Projects',
  description: 'PDFA research projects: completed, ongoing and planned.',
};

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Research projects"
        title="The portfolio"
        lede="Completed work is separated from work in progress. Where a project has no result yet, none is claimed."
      />

      <section className="wrap space-y-8 py-12 sm:py-16">
        {PROJECTS.map((p, i) => (
          <Reveal as="article" key={p.slug} delay={i * 0.05}>
            <div id={p.slug} className="card scroll-mt-24">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                    p.state === 'Completed'
                      ? 'border-leaf/45 bg-leaf/10 text-leaf'
                      : p.state === 'Ongoing'
                        ? 'border-sky/45 bg-sky/10 text-sky'
                        : 'border-line-2 bg-hover text-sand/55'
                  }`}
                >
                  {p.state}
                </span>
                <StatusBadge status={p.status} />
              </div>

              <h2 className="h2 mt-3">{p.title}</h2>
              <p className="mt-1.5 text-[13px] text-sand/50">
                <span className="uppercase tracking-wider">Target:</span> {p.target}
              </p>
              <p className="prose-body mt-4 max-w-3xl">{p.summary}</p>

              {p.methods.length > 0 && (
                <>
                  <h3 className="eyebrow mt-5">Methods</h3>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {p.methods.map((m) => (
                      <li key={m} className="rounded-full border border-line-2 px-2.5 py-1 text-xs text-sand/70">
                        {m}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {p.outcome ? (
                <>
                  <h3 className="eyebrow mt-5">Outcome</h3>
                  <p className="prose-body mt-2 max-w-3xl border-l-2 border-leaf/50 pl-3.5">{p.outcome}</p>
                </>
              ) : (
                <p className="mt-5 text-[13px] text-sand/45">
                  No experimental result yet. This project is {p.state.toLowerCase()}.
                </p>
              )}

              {p.sources.length > 0 && (
                <p className="mt-4 flex flex-wrap gap-4 text-[13px]">
                  {p.sources.map((s) => (
                    <a key={s.url} className="link" href={s.url} target="_blank" rel="noreferrer noopener">
                      {s.label}
                    </a>
                  ))}
                </p>
              )}
            </div>
          </Reveal>
        ))}
      </section>
    </>
  );
}
