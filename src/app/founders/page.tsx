import type { Metadata } from 'next';
import { PageHeader, Reveal, StatusBadge, Note } from '@/components/ui';
import { asset } from '@/lib/paths';
import { FOUNDERS } from '@/data/founders';

export const metadata: Metadata = {
  title: 'Our Founders',
  description: 'The two co-founders of Protein Design For Africa.',
};

function Portrait({ name }: { name: string }) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('');
  return (
    <div
      className="grid aspect-[4/5] w-full place-items-center rounded-xl border border-dashed border-line-2 bg-card"
      role="img"
      aria-label={`Photograph placeholder for ${name}`}
    >
      <div className="text-center">
        <span className="text-4xl font-semibold tracking-tight text-sand/25">{initials}</span>
        <span className="mt-2 block text-[10px] uppercase tracking-[0.16em] text-sand/35">
          Photograph to be supplied
        </span>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Our founders"
        title="The two people who started PDFA"
        lede="Both profiles carry equal weight. The biographies below are drafts built only from what each founder has stated about himself — no qualifications, awards or publications have been added."
      />

      <section className="wrap py-12 sm:py-16">
        <Note>
          Photographs are in place. The biographies are still drafts: nothing here was invented,
          but every line needs each founder&rsquo;s sign-off before this page is published.
        </Note>

        <div className="mt-10 grid gap-12 lg:grid-cols-2">
          {FOUNDERS.map((f, i) => (
            <Reveal as="article" key={f.slug} delay={i * 0.08}>
              <div className="grid gap-6 sm:grid-cols-[180px_1fr] lg:grid-cols-1 xl:grid-cols-[180px_1fr]">
                <div>
                  {f.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={asset(f.photo)}
                      alt={`${f.name}, ${f.title}`}
                      className="aspect-[4/5] w-full rounded-xl object-cover object-top ring-1 ring-line"
                    />
                  ) : (
                    <Portrait name={f.name} />
                  )}
                </div>
                <div>
                  <h2 className="h2">{f.name}</h2>
                  <p className="mt-1 text-sm font-medium text-clay">{f.title}</p>
                  <div className="mt-3">
                    <StatusBadge status={f.bioStatus} />
                  </div>

                  <div className="mt-4 space-y-3">
                    {f.bio.map((para, j) => (
                      <p key={j} className="prose-body">
                        {para}
                      </p>
                    ))}
                  </div>

                  <h3 className="eyebrow mt-6">Scientific interests</h3>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {f.interests.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-line-2 px-2.5 py-1 text-xs text-sand/70"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>

                  <h3 className="eyebrow mt-6">Contributions to PDFA</h3>
                  <ul className="mt-2 space-y-2">
                    {f.contributions.map((c) => (
                      <li key={c} className="prose-body flex gap-2.5">
                        <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-clay" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>

                  {f.linkedin && (
                    <p className="mt-6">
                      <a
                        className="btn-ghost !py-2 !text-[13px]"
                        href={f.linkedin}
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        LinkedIn profile
                      </a>
                    </p>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
