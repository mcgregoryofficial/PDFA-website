import type { Metadata } from 'next';
import Link from '@/components/SiteLink';
import { notFound } from 'next/navigation';
import ProteinDetail from '@/components/ProteinDetail';
import { PageHeader } from '@/components/ui';
import { PROTEINS } from '@/data/proteins';

type Params = { params: { pdb: string } };

export function generateStaticParams() {
  return PROTEINS.map((p) => ({ pdb: p.pdb }));
}

function find(id: string) {
  return PROTEINS.find((p) => p.pdb.toLowerCase() === id.toLowerCase());
}

export function generateMetadata({ params }: Params): Metadata {
  const p = find(params.pdb);
  if (!p) return { title: 'Protein not found' };
  return {
    title: `${p.name} (PDB ${p.pdb})`,
    description: `${p.disease}. ${p.function}`,
    openGraph: { title: `${p.name} — PDB ${p.pdb}`, description: p.function },
  };
}

export default function Page({ params }: Params) {
  const p = find(params.pdb);
  if (!p) notFound();

  return (
    <>
      <PageHeader eyebrow={p.disease} title={p.name} />
      <section className="wrap py-10 sm:py-12">
        <ProteinDetail p={p} />
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/protein-of-the-day" className="btn-ghost">
            Today&rsquo;s protein
          </Link>
          <Link href="/protein-of-the-day/archive" className="btn-ghost">
            Back to the archive
          </Link>
        </div>
      </section>
    </>
  );
}
