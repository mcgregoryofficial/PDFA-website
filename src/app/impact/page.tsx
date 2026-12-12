import type { Metadata } from 'next';
import Link from '@/components/SiteLink';
import { PageHeader, Reveal, Note } from '@/components/ui';
import { PROTEINS } from '@/data/proteins';

export const metadata: Metadata = {
  title: 'Our Impact',
  description: 'What PDFA has measurably achieved so far, stated without exaggeration.',
};

export default function Page() {
  const diseases = new Set(PROTEINS.map((p) => p.disease)).size;

  const FIGURES = [
    {
      n: '185 nM',
      l: 'Measured affinity',
      b: 'A PDFA-designed binder against RBX1, confirmed across three bio-layer interferometry replicates in a collaboration with STEAMulater.',
    },
    {
      n: '5th of 10',
      l: 'Competition ranking',
      b: 'Its rank by dissociation constant among all confirmed binders found across 322 entries to the GEM × Adaptyv Bio RBX1 competition.',
    },
    {
      n: 'Webinar 42',
      l: 'Taught in partnership with The Protein Society',
      b: '“Introduction to Protein Design for Africa”, delivered with The Protein Society and publicly recorded.',
    },
    {
      n: `${PROTEINS.length}`,
      l: 'Structures curated',
      b: `A verified reference library spanning ${diseases} disease areas relevant to African health, free for anyone to use.`,
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Our impact"
        title="What has been achieved so far"
        lede="PDFA is young, and this page is deliberately short. Everything below is something that happened and can be checked."
      />

      <section className="wrap py-12 sm:py-16">
        <ul className="grid gap-5 sm:grid-cols-2">
          {FIGURES.map((f, i) => (
            <Reveal as="li" key={f.n} delay={i * 0.05}>
              <div className="card h-full">
                <p className="text-3xl font-semibold tracking-tight text-clay">{f.n}</p>
                <p className="mt-1 text-sm font-medium text-sand">{f.l}</p>
                <p className="prose-body mt-2">{f.b}</p>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal>
          <div className="mt-12 max-w-3xl">
            <h2 className="h2">What this does not claim</h2>
            <p className="prose-body mt-3">
              PDFA has designed one protein that was confirmed to bind its target in a laboratory
              assay. That is a real result and a hard one to get. It is not a drug, not a therapy,
              and not evidence of clinical benefit. No PDFA design has entered an animal study or a
              clinical trial, and this site will not describe any design as a treatment unless and
              until there is evidence for it.
            </p>
            <Note>
              Impact figures relating to training reach, number of students taught, or webinar
              attendance are not published here, because no attendance or participation numbers are
              on file. Supply them and they can be added with a source.
            </Note>
            <p className="prose-body mt-6">
              The longer-term goal is set out under{' '}
              <Link className="link" href="/research">
                research and innovation
              </Link>
              : pointing a proven design-and-validate loop at diseases that carry a high burden
              across the continent.
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
