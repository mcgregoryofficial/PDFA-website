import type { Metadata } from 'next';
import Link from '@/components/SiteLink';
import FeaturedToday from '@/components/FeaturedToday';
import { PageHeader } from '@/components/ui';
import { PROTEINS } from '@/data/proteins';
import { featuredIndexForDay, lagosDayIndex } from '@/lib/rotation';

export const metadata: Metadata = {
  title: 'Protein of the Day',
  description:
    'A new disease-associated protein structure every day, drawn from diseases that affect African populations. Interactive 3D, real PDB structures, full references.',
};

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Protein of the day"
        title="One structure a day, from the diseases that shape African health"
        lede={`A curated library of ${PROTEINS.length} experimentally determined structures. One is featured each day on the Africa/Lagos calendar, and the same protein is shown to everyone for the whole of that day.`}
      />

      <section className="wrap py-10 sm:py-14">
        <FeaturedToday initialIndex={featuredIndexForDay(lagosDayIndex())} />
      </section>

      <section className="border-t border-line bg-ink-2">
        <div className="wrap py-12">
          <h2 className="h2">How this collection is built</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {[
              {
                h: 'Real structures only',
                b: 'Every entry is a real PDB identifier whose deposited title, organism, method, resolution and citation were read directly from the RCSB PDB API. No structure or accession here is invented. Entries that did not match on checking were removed rather than relabelled.',
              },
              {
                h: 'Disease-associated, Africa-relevant',
                b: 'The scope is proteins from diseases affecting African populations: infectious diseases, neglected tropical diseases, and inherited blood disorders with a high regional burden. No agricultural or environmental proteins.',
              },
              {
                h: 'Endemic vs global burden',
                b: 'Each entry is labelled to distinguish pathogens endemic to Africa from diseases that carry a heavy African burden but occur worldwide. The two are not the same claim and are not presented as such.',
              },
            ].map((c) => (
              <div key={c.h} className="card">
                <h3 className="h3">{c.h}</h3>
                <p className="prose-body mt-2">{c.b}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-sand/55">
            <Link className="link" href="/protein-of-the-day/archive">
              Browse the full archive
            </Link>{' '}
            to search, filter by disease, or pick one at random.
          </p>
        </div>
      </section>
    </>
  );
}
