import Link from '@/components/SiteLink';
import { Reveal } from '@/components/ui';
import HeroProtein from '@/components/HeroProtein';
import { ORG } from '@/data/org';
import { PROTEINS } from '@/data/proteins';
import { PROJECTS } from '@/data/projects';
import { proteinForDay } from '@/lib/rotation';

export default function Home() {
  const today = proteinForDay();
  const diseases = new Set(PROTEINS.map((p) => p.disease)).size;

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_70%_0%,rgba(84,198,232,0.14),transparent_70%),radial-gradient(50%_60%_at_15%_30%,rgba(217,131,36,0.12),transparent_70%)]"
        />
        <div className="wrap relative grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <Reveal>
            <p className="eyebrow">Student-led · Benin City, Nigeria</p>
            <p className="mt-4 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-[1.05rem] font-medium tracking-tight sm:text-[1.2rem]">
              {['Protein', 'Design', 'For', 'Africa'].map((w, i) => (
                <span key={w} className="inline-flex items-baseline">
                  <span className="text-clay">{w[0]}</span>
                  <span className="text-sand/75">{w.slice(1)}</span>
                  {i < 3 && <span aria-hidden className="ml-2.5 text-sand/25">·</span>}
                </span>
              ))}
            </p>
            <h1 className="h1 mt-3">
              Designing proteins for the diseases that matter most in Africa.
            </h1>
            <p className="lede mt-5 max-w-xl">{ORG.summary}</p>
            <p className="mt-5 max-w-xl text-lg italic text-clay">{ORG.motto}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/protein-of-the-day" className="btn-primary">
                Today&rsquo;s protein
              </Link>
              <Link href="/library" className="btn-ghost">
                Search the PDB
              </Link>
            </div>
          </Reveal>

          <div className="relative order-first lg:order-none">
            <HeroProtein pdb={today.pdb} height={400} />
            <p className="mt-1 text-center text-[0.72rem] uppercase tracking-[0.14em] text-sand/40">
              {today.name} · PDB {today.pdb}
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-ink-2">
        <div className="wrap grid gap-6 py-10 sm:grid-cols-3">
          {[
            { n: '185 nM', l: 'Measured affinity of a PDFA-designed RBX1 binder, confirmed by BLI across three replicates' },
            { n: '5th of 10', l: 'Its rank by KD among all confirmed binders from 322 competition entries' },
            { n: `${PROTEINS.length}`, l: `Curated structures across ${diseases} disease areas, plus live search of the whole Protein Data Bank` },
          ].map((s, i) => (
            <Reveal key={s.n} delay={i * 0.06}>
              <p className="text-3xl font-semibold tracking-tight text-clay sm:text-4xl">{s.n}</p>
              <p className="prose-body mt-2">{s.l}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap py-14 sm:py-20">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Protein of the day</p>
              <h2 className="h2 mt-2">{today.name}</h2>
            </div>
            <Link href="/protein-of-the-day" className="btn-ghost">
              View in 3D
            </Link>
          </div>
          <div className="card mt-6">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full border border-sky/40 bg-sky/10 px-2.5 py-0.5 text-sky">
                {today.disease}
              </span>
              <span className="font-mono text-sand/50">PDB {today.pdb}</span>
              {today.resolution && <span className="text-sand/50">{today.resolution} Å</span>}
            </div>
            <p className="prose-body mt-3">{today.function}</p>
            <p className="prose-body mt-3 border-l-2 border-clay/50 pl-3">{today.africa}</p>
          </div>
        </Reveal>
      </section>

      <section className="border-t border-line bg-ink-2">
        <div className="wrap py-14 sm:py-20">
          <Reveal>
            <p className="eyebrow">What we work on</p>
            <h2 className="h2 mt-2">Research projects</h2>
          </Reveal>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {PROJECTS.slice(0, 4).map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 0.05}>
                <Link href={`/projects#${p.slug}`} className="card block h-full">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="h3">{p.title}</h3>
                    <span className="shrink-0 rounded-full border border-line-2 px-2 py-0.5 text-[10px] uppercase tracking-wider text-sand/55">
                      {p.state}
                    </span>
                  </div>
                  <p className="prose-body mt-2.5 line-clamp-4">{p.summary}</p>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap py-14 sm:py-20">
        <Reveal>
          <div className="rounded-2xl border border-line bg-gradient-to-br from-clay/15 to-transparent p-8 sm:p-12">
            <h2 className="h2 max-w-2xl">Work with us</h2>
            <p className="lede mt-3 max-w-2xl">
              PDFA is looking for experimental collaborators, mentors, and students in Africa who
              want to learn computational protein design.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/get-involved" className="btn-primary">
                Get involved
              </Link>
              <Link href="/contact" className="btn-ghost">
                Contact us
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
