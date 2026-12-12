import type { Metadata } from 'next';
import { PageHeader, Reveal, StatusBadge, Note } from '@/components/ui';
import { CATEGORY_META, COLLABORATORS, PEOPLE } from '@/data/collaborators';

export const metadata: Metadata = {
  title: 'Collaborations & Supporters',
  description:
    'The people and organisations PDFA works with, each described by the relationship that actually exists.',
};

function initials(name: string) {
  return name
    .replace(/,.*$/, '')
    .split(' ')
    .filter((w) => /^[A-Za-z]/.test(w))
    .map((w) => w[0])
    .slice(0, 2)
    .join('');
}

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Collaborations & supporters"
        title="Who we work with, and what they did"
        lede="PDFA is a student team. Almost everything it has achieved rests on someone else lending time, instruments or compute. This page names them and says exactly what each one contributed."
      />

      <section className="wrap py-12 sm:py-16">
        <h2 className="h2">People</h2>
        <p className="prose-body mt-1.5 max-w-3xl">
          Mentors, advisers and collaborators who have given PDFA their time.
        </p>
        <ul className="mt-6 grid gap-5 md:grid-cols-2">
          {PEOPLE.map((p) => (
            <Reveal as="li" key={p.name}>
              <div className="card h-full">
                <div className="flex items-start gap-4">
                  <span
                    aria-hidden
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-clay/12 text-[0.95rem] font-semibold text-clay"
                  >
                    {initials(p.name)}
                  </span>
                  <div className="min-w-0">
                    <h3 className="h3">{p.name}</h3>
                    <p className="mt-0.5 text-[0.82rem] text-sky">
                      {p.role} · {p.org}
                    </p>
                  </div>
                </div>
                <p className="prose-body mt-3">{p.bio}</p>
                <p className="mt-3 border-l-2 border-clay/50 pl-3 text-[0.9rem] leading-relaxed text-sand/85">
                  <span className="font-semibold text-clay">Credit. </span>
                  {p.credit}
                </p>
                {p.note && <Note>{p.note}</Note>}
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="border-t border-line bg-ink-2">
        <div className="wrap py-12 sm:py-16">
          <h2 className="h2">Organisations</h2>
          <Note>
            No third-party logo is shown on this site. There is no written permission on file for
            any of these marks, and that is not a risk PDFA should take on its own pages. Send a
            permission email or a brand-usage policy for any organisation and its logo goes in.
          </Note>

          <div className="mt-10 space-y-12">
            {CATEGORY_META.map((cat) => {
              const items = COLLABORATORS.filter((c) => c.category === cat.id);
              if (items.length === 0) return null;
              return (
                <Reveal as="section" key={cat.id}>
                  <h3 className="h3">{cat.label}</h3>
                  <p className="prose-body mt-1.5">{cat.blurb}</p>
                  <ul className="mt-5 grid gap-5 md:grid-cols-2">
                    {items.map((c) => (
                      <li key={c.name} className="card">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <h4 className="text-[1.05rem] font-semibold tracking-tight">{c.name}</h4>
                          <StatusBadge status={c.status} />
                        </div>
                        <p className="mt-2 text-[0.78rem] font-medium uppercase tracking-wider text-sky">
                          {c.relationship}
                        </p>
                        <p className="prose-body mt-2.5">{c.contribution}</p>
                        <dl className="mt-4 space-y-1.5 text-[0.85rem]">
                          <div className="flex gap-2">
                            <dt className="text-sand/45">Project:</dt>
                            <dd className="text-sand/75">{c.project}</dd>
                          </div>
                          <div className="flex gap-2">
                            <dt className="text-sand/45">Website:</dt>
                            <dd>
                              {c.website ? (
                                <a className="link" href={c.website} target="_blank" rel="noreferrer noopener">
                                  {c.website.replace(/^https?:\/\//, '')}
                                </a>
                              ) : (
                                <span className="text-sand/45">not on file</span>
                              )}
                            </dd>
                          </div>
                        </dl>
                        {c.note && <Note>{c.note}</Note>}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="wrap py-12 sm:py-16">
        <Reveal>
          <h2 className="h2">Acknowledgements</h2>
          <p className="prose-body mt-3 max-w-3xl">
            PDFA’s RBX-1 binder was measured in a laboratory because Tamuka Chidyausiku, Ph.D.
            paid for it through STEAMulater, and because the Adaptyv Foundry ran the assay. The
            crystallisation effort exists because he leads it and because Michael Minson brought a
            second binder and his construct work to it. The design campaigns ran on compute given
            by Anthropic, Boltz, Vecura and Tamarind Bio rather than bought. The Lassa fever work
            is possible because the Ministry of Health, Edo State opened the door to it. The
            webinar reached an audience because The Protein Society carried it.
          </p>
          <p className="prose-body mt-3 max-w-3xl">
            None of that was owed to a student team in Benin City. It was given.
          </p>
        </Reveal>
      </section>
    </>
  );
}
