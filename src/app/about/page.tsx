import type { Metadata } from 'next';
import Link from '@/components/SiteLink';
import { PageHeader, Reveal } from '@/components/ui';
import { ORG } from '@/data/org';

export const metadata: Metadata = {
  title: 'About PDFA',
  description:
    'Protein Design For Africa is a student-led computational protein design initiative based in Benin City, Nigeria.',
};

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A student-led protein design initiative, built in Nigeria"
        lede="Protein Design For Africa — two undergraduates at the University of Benin, designing protein binders against the diseases that carry the heaviest burden on this continent."
      />

      <section className="wrap grid gap-10 py-12 lg:grid-cols-[1.4fr_1fr] sm:py-16">
        <Reveal>
          <div className="space-y-5">
            <p className="prose-body">
              Computational protein design has reached the point where a small team with modest
              compute can produce a molecule that binds a chosen target. What it still takes to
              turn that into something useful is access: to tools, to experimental testing, and to
              people who have done it before. PDFA exists to build that access from inside Africa
              rather than waiting for it to arrive.
            </p>
            <h2 className="h2 pt-4">What we do</h2>
            <ul className="space-y-3">
              {[
                ['Design.', 'We generate and rank candidate binders computationally, using open models and academic platform access.'],
                ['Validate.', 'We work with experimental collaborators to test designs in the laboratory, because a prediction that is never measured proves nothing.'],
                ['Teach.', 'We run webinars and sessions that introduce protein design to students across the continent.'],
              ].map(([h, b]) => (
                <li key={h} className="prose-body">
                  <strong className="text-sand">{h}</strong> {b}
                </li>
              ))}
            </ul>
            <h2 className="h2 pt-4">Where we are going</h2>
            <p className="prose-body">
              The RBX1 work proved the loop end to end: design, selection, experimental measurement,
              and now a push towards a crystal structure. PDFA&rsquo;s aim is to point that same loop at
              protein targets from diseases that carry a high burden in Africa — the subject of the{' '}
              <Link className="link" href="/protein-of-the-day">
                Protein of the Day
              </Link>{' '}
              library being assembled on this site.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <aside className="card">
            <h2 className="eyebrow">At a glance</h2>
            <dl className="mt-4 space-y-3 text-sm">
              {[
                ['Founded by', 'Two undergraduates at the University of Benin'],
                ['Based in', 'Benin City, Edo State, Nigeria'],
                ['Focus', 'De novo protein binder design and experimental validation'],
                ['Contact', ORG.email],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs uppercase tracking-wider text-sand/45">{k}</dt>
                  <dd className="mt-0.5 text-sand/85 break-words">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 border-t border-line pt-4 text-[12px] leading-relaxed text-sand/50">
              PDFA&rsquo;s legal registration status is not stated on this site, because it has not
              been confirmed. No claim of registered charitable or corporate status is made
              anywhere here.
            </p>
          </aside>
        </Reveal>
      </section>
    </>
  );
}
