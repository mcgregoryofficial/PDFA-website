import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import { PageHeader, Reveal } from '@/components/ui';
import { ORG } from '@/data/org';
import { FOUNDERS } from '@/data/founders';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Protein Design For Africa.',
};

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        lede="Collaboration enquiries, mentorship offers, student questions and press — all to the same place."
      />

      <section className="wrap grid gap-10 py-12 lg:grid-cols-[1.3fr_1fr] sm:py-16">
        <Reveal>
          <ContactForm />
        </Reveal>

        <Reveal delay={0.08}>
          <aside className="space-y-6">
            <div className="card">
              <h2 className="eyebrow">Direct</h2>
              <p className="mt-3 text-[15px]">
                <a className="link break-all" href={`mailto:${ORG.email}`}>
                  {ORG.email}
                </a>
              </p>
              <p className="prose-body mt-2 text-[13px]">
                PDFA is a small student team. Replies are usually quick but not instant.
              </p>
            </div>

            <div className="card">
              <h2 className="eyebrow">Founders on LinkedIn</h2>
              <ul className="mt-3 space-y-2">
                {FOUNDERS.filter((f) => f.linkedin).map((f) => (
                  <li key={f.slug}>
                    <a className="link text-sm" href={f.linkedin!} target="_blank" rel="noreferrer noopener">
                      {f.name}
                    </a>
                    <span className="block text-[12px] text-sand/45">{f.title}</span>
                  </li>
                ))}
              </ul>
              {!ORG.linkedin && (
                <p className="mt-4 border-t border-line pt-3 text-[12px] text-sand/45">
                  PDFA&rsquo;s organisation LinkedIn page will be linked here once its URL is
                  supplied. The profiles above are personal, not the organisation page.
                </p>
              )}
            </div>

            <div className="card">
              <h2 className="eyebrow">Where we are</h2>
              <p className="prose-body mt-3">
                University of Benin, Benin City, Edo State, Nigeria. PDFA works remotely with
                collaborators in several countries.
              </p>
            </div>
          </aside>
        </Reveal>
      </section>
    </>
  );
}
