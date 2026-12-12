import type { Metadata } from 'next';
import Link from '@/components/SiteLink';
import { PageHeader, Reveal } from '@/components/ui';
import { TOOLS_USED } from '@/data/collaborators';

export const metadata: Metadata = {
  title: 'Research & Innovation',
  description:
    'How PDFA designs protein binders: backbone generation, sequence design, structure prediction, counter-screening, and experimental validation.',
};

const STAGES = [
  {
    n: '01',
    h: 'Choose and prepare the target',
    b: 'Structures come from the PDB or from predicted models. Disordered regions are truncated where they would dominate the design problem, and an epitope is chosen from conservation, known drug contacts and surface accessibility rather than by eye.',
  },
  {
    n: '02',
    h: 'Generate backbones',
    b: 'Generative models produce candidate three-dimensional shapes complementary to the chosen epitope. Thousands are generated; almost all are discarded.',
  },
  {
    n: '03',
    h: 'Design sequences',
    b: 'Inverse-folding models assign an amino acid sequence to each surviving backbone — the sequence most likely to fold into that shape and present the intended interface.',
  },
  {
    n: '04',
    h: 'Predict and counter-screen',
    b: 'Each design is folded back computationally against the target, and against the states it must not bind: a wild-type variant, an unliganded target, or the same target at a different pH. A design that binds everything is useless.',
  },
  {
    n: '05',
    h: 'Rank with an independent metric',
    b: 'Interface scores from a second, independent method are used alongside the first, and predictions are replicated across several draws. A single confident prediction is not treated as evidence.',
  },
  {
    n: '06',
    h: 'Measure it',
    b: 'Selected designs are expressed and tested by collaborators — bio-layer interferometry for affinity, and ultimately crystallography to see whether the design binds the way the model said it would.',
  },
];

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Research & innovation"
        title="From a target structure to a measured binding constant"
        lede="PDFA works computationally and then hands designs to experimental collaborators. The part that matters is the handover: a design only counts once someone has measured it."
      />

      <section className="wrap py-12 sm:py-16">
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {STAGES.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 0.05}>
              <div className="card h-full">
                <span className="font-mono text-xs text-sky">{s.n}</span>
                <h2 className="h3 mt-2">{s.h}</h2>
                <p className="prose-body mt-2">{s.b}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="border-t border-line bg-ink-2">
        <div className="wrap py-12 sm:py-16">
          <Reveal>
            <h2 className="h2">Does it work?</h2>
            <p className="prose-body mt-3 max-w-3xl">
              A design only counts once someone has measured it. What PDFA has measured so far,
              and what it does not claim, is set out on the{' '}
              <Link className="link" href="/impact">
                impact page
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <section className="wrap py-12 sm:py-16">
        <Reveal>
          <h2 className="h2">Software and models we use</h2>
          <p className="prose-body mt-2 max-w-3xl">
            These are open or publicly available tools that PDFA runs. Using a tool is not a
            partnership with the group that built it, so they are listed here rather than on the{' '}
            <Link className="link" href="/collaborations">
              collaborations page
            </Link>
            .
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS_USED.map((t) => (
              <li key={t.name} className="card">
                <a className="font-medium text-sand hover:text-sky" href={t.url} target="_blank" rel="noreferrer noopener">
                  {t.name}
                </a>
                <p className="prose-body mt-1 text-[13px]">{t.what}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </>
  );
}
