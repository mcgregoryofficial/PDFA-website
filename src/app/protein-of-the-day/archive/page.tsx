import type { Metadata } from 'next';
import Archive from './Archive';
import { PageHeader } from '@/components/ui';
import { PROTEINS } from '@/data/proteins';

export const metadata: Metadata = {
  title: 'Protein archive',
  description:
    'Search and filter the full Protein of the Day collection by disease, organism or structure.',
};

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Archive"
        title="The full collection"
        lede={`All ${PROTEINS.length} structures in the library. Search by protein, disease, organism, gene or PDB identifier, filter by disease area, or let the site pick one at random.`}
      />
      <section className="wrap py-10 sm:py-12">
        <Archive />
      </section>
    </>
  );
}
