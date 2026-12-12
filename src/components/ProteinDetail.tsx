import StructureViewer from './StructureViewer';
import type { Protein } from '@/data/proteins';

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5 border-b border-line py-2.5 sm:flex-row sm:gap-4">
      <dt className="shrink-0 text-xs uppercase tracking-wider text-sand/45 sm:w-44 sm:pt-0.5">
        {label}
      </dt>
      <dd className="text-[14px] leading-relaxed text-sand/85">{children}</dd>
    </div>
  );
}

export default function ProteinDetail({ p }: { p: Protein }) {
  const c = p.citation;
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
      <div>
        <StructureViewer pdb={p.pdb} />
      </div>

      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-sky/40 bg-sky/10 px-2.5 py-0.5 text-xs text-sky">
            {p.disease}
          </span>
          <span
            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
              p.scope === 'endemic'
                ? 'border-leaf/45 bg-leaf/10 text-leaf'
                : 'border-clay/45 bg-clay/10 text-clay'
            }`}
            title={
              p.scope === 'endemic'
                ? 'From a pathogen or condition endemic to Africa'
                : 'High burden in Africa, but also occurs globally'
            }
          >
            {p.scope === 'endemic' ? 'Endemic to Africa' : 'Global, high African burden'}
          </span>
        </div>

        <h2 className="h2 mt-3">{p.name}</h2>

        <p className="prose-body mt-4">{p.function}</p>
        <p className="mt-4 border-l-2 border-clay/60 pl-3.5 text-[14px] leading-relaxed text-sand/85">
          <span className="font-semibold text-clay">Relevance to African health. </span>
          {p.africa}
        </p>

        <h3 className="eyebrow mt-8">Structural record</h3>
        <dl className="mt-2">
          <Row label="PDB entry">
            <a
              className="link font-mono"
              href={`https://www.rcsb.org/structure/${p.pdb}`}
              target="_blank"
              rel="noreferrer noopener"
            >
              {p.pdb}
            </a>
          </Row>
          <Row label="Deposited title">{p.title}</Row>
          <Row label="Organism">
            <em>{p.organisms.join(', ') || 'Not stated'}</em>
          </Row>
          {p.genes.length > 0 && <Row label="Gene">{p.genes.join(', ')}</Row>}
          <Row label="Molecules">{p.entities.filter(Boolean).join(' · ')}</Row>
          <Row label="Method">
            {p.method}
            {p.resolution ? ` · ${p.resolution} Å resolution` : ''}
          </Row>
          <Row label="Released">{p.released}</Row>
          {p.uniprot.length > 0 && (
            <Row label="UniProt">
              {p.uniprot.map((u, i) => (
                <span key={u}>
                  {i > 0 && ', '}
                  <a
                    className="link font-mono"
                    href={`https://www.uniprot.org/uniprotkb/${u}`}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    {u}
                  </a>
                </span>
              ))}
            </Row>
          )}
        </dl>

        {c.title && (
          <>
            <h3 className="eyebrow mt-8">Primary citation</h3>
            <p className="prose-body mt-2">
              {c.title}
              {c.journal ? ` ${c.journal}` : ''}
              {c.year ? ` (${c.year})` : ''}
              {c.doi && (
                <>
                  {' '}
                  <a
                    className="link"
                    href={`https://doi.org/${c.doi}`}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    doi:{c.doi}
                  </a>
                </>
              )}
              {c.pubmed && (
                <>
                  {' · '}
                  <a
                    className="link"
                    href={`https://pubmed.ncbi.nlm.nih.gov/${c.pubmed}/`}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    PubMed {c.pubmed}
                  </a>
                </>
              )}
            </p>
          </>
        )}

        <p className="mt-6 text-[11px] leading-relaxed text-sand/40">
          Structural fields on this page are reproduced from the RCSB PDB entry as deposited.
          The description and relevance notes are written by PDFA.
        </p>
      </div>
    </div>
  );
}
