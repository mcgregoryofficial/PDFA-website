# Protein Design For Africa — website

The public website for PDFA. Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion,
3Dmol.js. Phase 1 of the agreed plan: the full public site and the interactive Protein of the
Day. Supabase and the administrator dashboard are phase 2.

## Run it locally

```bash
npm install
cp .env.example .env.local     # fill in what you have; the site runs without any of it
npm run dev                    # http://localhost:3000
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build for Vercel, including the contact API route |
| `npm start` | Serve the production build |
| `npm run build:preview` | Fully static export to `./out`, for a preview with no server |

`build:preview` does three things beyond `next build`:

1. Moves `src/app/api` to `src/app/_api` for the duration of the build, because a static export
   cannot contain an API route, and moves it straight back.
2. Renames `out/_next` to `out/site-static` and rewrites every `/_next/` reference, because some
   static hosts reserve paths beginning with an underscore.
3. Rewrites root-absolute asset URLs to relative ones and injects a `<base href>` into each
   exported page for its directory depth.

Steps 2 and 3 exist because the preview may be served **under a path prefix** rather than at a
domain root, where `/site-static/...` resolves above the prefix and 404s — which is what happened
the first time this site was previewed. `src/lib/paths.ts` does the same for internal links and
images, and in preview mode `SiteLink` renders plain anchors instead of Next's client router,
whose `pushState` would otherwise rewrite the URL above the prefix. None of this affects the
normal Vercel build. The file is never edited.

## Where the content lives

All content is in typed files under `src/data/`. No database is needed to run the site.

| File | Contents |
|---|---|
| `org.ts` | Name, motto, email, LinkedIn, domain. Values that are not known are `null`, deliberately. |
| `founders.ts` | Both founder profiles. **Drafts — not approved for publication.** |
| `timeline.ts` | History milestones with per-item sources, plus `UNVERIFIED_CLAIMS` for things that could not be substantiated and are therefore not rendered. |
| `collaborators.ts` | Collaboration directory, by category, plus `TOOLS_USED` for software. |
| `projects.ts` | Research projects and publications. |
| `proteins.ts` | **Auto-generated.** 37 verified structures. See below. |
| `readiness.ts` | The pre-publication checklist rendered at `/readiness`. |

### The protein data is generated, not written

Every structural field in `proteins.ts` — deposited title, organism, gene, molecules, method,
resolution, release date, UniProt accessions and the primary citation — was read from the
**RCSB PDB REST API** on 11 December 2026 and is reproduced exactly as returned. Candidate PDB
identifiers that did not match what they were supposed to be were **removed**, not relabelled.
Roughly a third of an initial candidate list failed this check.

The `name`, `disease`, `category`, `scope`, `function` and `africa` fields are editorial text
written for this site, and are marked as awaiting scientific review on `/readiness`.

To add or change entries, edit the curated list in `scripts/fetch-rcsb.py` and re-run it. Do not
hand-edit the structural fields.

## How the daily rotation works

`src/lib/rotation.ts`.

- The featured protein is chosen from the **Africa/Lagos calendar date**, read via
  `Intl.DateTimeFormat` rather than assuming a fixed UTC+1 offset.
- It is computed **in the browser**, so a statically exported build still rotates at Lagos
  midnight without being rebuilt, and every visitor worldwide sees the same protein on a given
  Lagos day.
- It does **not** change on refresh.
- The collection is shuffled once per cycle and walked in order, so all 37 appear before any
  repeat. When a cycle ends the next is reshuffled, and if its first entry would repeat the
  previous cycle's last entry, that entry is swapped away from the front — so the same protein
  never appears on two consecutive days.

## The 3D viewer

`src/components/StructureViewer.tsx`. 3Dmol.js loaded from CDN; coordinates fetched live from
`files.rcsb.org`. Cartoon, surface, stick and sphere representations; chain selection (the
unselected chains stay visible but recede); spin; reset; full screen. If either the library or
the structure fails to load, it says so and offers a direct RCSB link rather than showing an
empty box.

## Deploying to Vercel

1. Push this directory to a GitHub repository.
2. Import it at vercel.com. Framework preset: Next.js. No build-command changes needed.
3. Add the environment variables from `.env.example` in Project → Settings → Environment
   Variables.
4. Deploy. Keep it on the preview URL until PDFA authorises a public launch.

### Before any public launch

- `src/app/layout.tsx` — `robots: { index: false, follow: false }`
- `src/app/robots.ts` — `disallow: '/'`

Both are currently set to keep the site out of search engines. Change them **only** when every
blocking item on `/readiness` is cleared.

## Secrets

`.env.local` is gitignored and must never be committed. `SUPABASE_SERVICE_ROLE_KEY` and
`RESEND_API_KEY` are server-only and must never be prefixed `NEXT_PUBLIC_`.

## What is not built yet

Phase 2, by agreement: Supabase schema, authentication, role-based access, the administrator
dashboard and the audit trail. The data layer was deliberately written as typed modules with a
single shape per entity, so each one maps to a table without reshaping the components.

## Honesty notes baked into this site

- No founder biography contains an invented qualification, award or publication.
- PDFA's own logo is used exactly as supplied: not redesigned, recoloured, cropped or distorted.
  It sits on a white tile because the artwork has a light background and the site is dark.
- No third-party logo is displayed. No permission is on file for any of them.
- No founding date is stated anywhere, because none is known.
- Claims in the brief that could not be substantiated are listed on `/history` as *not
  published*, with the reason, rather than quietly dropped or quietly included.
- `/readiness` is the full checklist of what is supplied, verified, awaiting approval or missing.
