# Running PDFA's website at no cost

Everything this site needs is free. Nothing here requires a card, a subscription or a trial.

| Piece | What is used | Cost |
|---|---|---|
| Hosting | Vercel Hobby plan | Free |
| Web address | The free `*.vercel.app` subdomain Vercel gives you | Free |
| Email | PDFA's existing Gmail address | Free |
| Contact form | Opens the visitor's own mail app — no mail service involved | Free |
| Protein structures | RCSB PDB, public data, fetched directly | Free |
| 2D backbone diagrams | Pre-computed and shipped with the site | Free |
| Fonts and code | System fonts; open-source libraries | Free |

## What was deliberately left out

**A custom domain.** `proteindesignforafrica.org` or similar would cost roughly $10–15 a year,
and `.bio` renews at $53–120 a year. None is registered. The free Vercel subdomain works for
sharing, reviewing and applications. If PDFA ever wants a custom domain, Vercel can point one at
this site without changing any code.

**A transactional mail service.** Services like Resend need a domain you own and have verified,
which means paying for a domain first. The contact form avoids this entirely: it composes the
message and hands it to the visitor's own mail app, or lets them copy it. The server-side
version still sits unused in `src/app/api/contact/route.ts` if it is ever wanted.

**A database and admin dashboard.** Free tiers exist, but all content currently lives in six
typed files under `src/data/`. For a two-person organisation, editing those is faster than
maintaining a CMS, and it keeps the site fully static.

## Free things worth asking for

These cost nothing but a request, and each would strengthen the site:

- **Logo permission** from STEAMulater, Adaptyv Bio and The Protein Society, so their marks can
  appear in the collaborations grid.
- **Webinar attendance numbers** from The Protein Society, so the Impact page can carry a real
  reach figure instead of none.
- **A PDFA organisation page on LinkedIn**, so the footer links to the organisation rather than
  to two personal profiles.
