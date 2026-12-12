import type { Metadata } from 'next';
import Library from './Library';
import { PageHeader } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Structure Library',
  description:
    'Search every experimentally determined structure in the Protein Data Bank and view any of them in 3D or 2D.',
};

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Structure library"
        title="Every structure in the Protein Data Bank"
        lede="Search the whole archive — not a fixed list — and open any entry in 3D or 2D without leaving the page. Results come live from the RCSB PDB."
      />
      <section className="wrap py-8 sm:py-10">
        <Library />
      </section>
    </>
  );
}
