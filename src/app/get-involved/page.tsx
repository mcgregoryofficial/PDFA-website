import type { Metadata } from 'next';
import Link from '@/components/SiteLink';
import { PageHeader, Reveal } from '@/components/ui';
import { ORG } from '@/data/org';

export const metadata: Metadata = {
  title: 'Get Involved',
  description:
    'Ways to work with PDFA: experimental collaboration, mentorship, compute and platform access, or joining as a student.',
};

const WAYS = [
  {
    h: 'Collaborate experimentally',
    b: 'PDFA can design and rank binders but cannot express, purify or measure them. If your group runs BLI, SPR, crystallography or cryo-EM and would test a design, that is the single most useful thing anyone can offer.',
    cta: 'Propose a collaboration',
  },
  {
    h: 'Mentor',
    b: 'Guidance on target selection, interpreting negative results, experimental design and scientific writing. Short, regular contact is worth more than a one-off talk.',
    cta: 'Offer mentorship',
  },
  {
    h: 'Provide tools or compute',
    b: 'Academic access to design platforms, GPU time, or model credits. PDFA runs on free academic tiers, which is the main practical limit on how many designs can be tested per month.',
    cta: 'Offer access',
  },
  {
    h: 'Join as a student',
    b: 'PDFA is student-led and open to students across Africa who want to learn computational protein design. No prior coding experience is assumed.',
    cta: 'Ask about joining',
  },
];

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Get involved"
        title="What would actually help"
        lede="PDFA is small and deliberately specific about what it needs. These four things move the work forward."
      />

      <section className="wrap py-12 sm:py-16">
        <ul className="grid gap-5 md:grid-cols-2">
          {WAYS.map((w, i) => (
            <Reveal as="li" key={w.h} delay={i * 0.05}>
              <div className="card flex h-full flex-col">
                <h2 className="h3">{w.h}</h2>
                <p className="prose-body mt-2 flex-1">{w.b}</p>
                <p className="mt-5">
                  <Link href={`/contact?topic=${encodeURIComponent(w.h)}`} className="btn-ghost !py-2 !text-[13px]">
                    {w.cta}
                  </Link>
                </p>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal>
          <div className="mt-12 rounded-2xl border border-line bg-gradient-to-br from-sky/10 to-transparent p-8 sm:p-10">
            <h2 className="h2">Prefer to just email?</h2>
            <p className="lede mt-2">
              Write to{' '}
              <a className="link" href={`mailto:${ORG.email}`}>
                {ORG.email}
              </a>
              . Say which of the four above applies and what you would need from PDFA to make it
              work.
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
