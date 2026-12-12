import type { Metadata } from 'next';
import { PageHeader, Reveal, StatusBadge } from '@/components/ui';
import { PUBLICATIONS } from '@/data/projects';

export const metadata: Metadata = {
  title: 'Publications & Resources',
  description: 'PDFA outputs, talks and datasets, plus open resources for learning protein design.',
};

const RESOURCES = [
  { h: 'RCSB Protein Data Bank', b: 'The archive every structure on this site comes from.', u: 'https://www.rcsb.org' },
  { h: 'AlphaFold Protein Structure Database', b: 'Predicted structures for proteins with no experimental model.', u: 'https://alphafold.ebi.ac.uk' },
  { h: 'UniProt', b: 'Sequence and functional annotation for every protein referenced here.', u: 'https://www.uniprot.org' },
  { h: 'Europe PMC', b: 'Open literature search, including preprints.', u: 'https://europepmc.org' },
  { h: 'Rosetta Commons education', b: 'Tutorials and course material in computational protein design.', u: 'https://rosettacommons.org' },
  { h: 'Institute for Protein Design', b: 'Lectures and background on de novo design.', u: 'https://www.ipd.uw.edu/learn' },
];

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Publications & resources"
        title="Outputs, and where to learn this"
        lede="PDFA has no peer-reviewed papers yet. What exists is listed honestly: a recorded webinar, an accepted conference abstract, and a published experimental dataset."
      />

      <section className="wrap py-12 sm:py-16">
        <h2 className="h2">PDFA outputs</h2>
        <ul className="mt-6 space-y-4">
          {PUBLICATIONS.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.05}>
              <div className="card">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-line-2 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-sand/60">
                    {p.kind}
                  </span>
                  <span className="text-xs text-sand/45">{p.year}</span>
                  <StatusBadge status={p.status} />
                </div>
                <h3 className="h3 mt-2.5">{p.title}</h3>
                <p className="prose-body mt-1.5">{p.venue}</p>
                {p.url ? (
                  <p className="mt-3">
                    <a className="link text-[13px]" href={p.url} target="_blank" rel="noreferrer noopener">
                      Open
                    </a>
                  </p>
                ) : (
                  <p className="mt-3 text-[12px] text-sand/40">{p.note || 'No public link yet.'}</p>
                )}
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="border-t border-line bg-ink-2">
        <div className="wrap py-12 sm:py-16">
          <h2 className="h2">Open resources</h2>
          <p className="prose-body mt-2 max-w-3xl">
            Everything PDFA uses is freely available. If you want to start learning protein design
            from anywhere, these are the places to begin.
          </p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {RESOURCES.map((r) => (
              <li key={r.h} className="card">
                <a className="font-medium text-sand hover:text-sky" href={r.u} target="_blank" rel="noreferrer noopener">
                  {r.h}
                </a>
                <p className="prose-body mt-1.5 text-[13px]">{r.b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
