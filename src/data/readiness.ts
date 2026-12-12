import type { Status } from './org';

export type Readiness = {
  area: string;
  item: string;
  status: Status | 'ready';
  detail: string;
  blocking: boolean; // true => resolve before the site is shown publicly
};

export const READINESS: Readiness[] = [
  // Branding
  { area: 'Branding', item: 'PDFA logo', status: 'ready', blocking: false, detail: 'In place in the header and footer, used exactly as supplied — not redesigned, recoloured, cropped or distorted. It sits on a white tile because the artwork has a light background. A transparent PNG would sit better in dark mode.' },
  { area: 'Branding', item: 'Motto', status: 'awaiting-approval', blocking: true, detail: 'Published as “Solving Africa’s problems, one protein at a time.” An earlier PDFA repository gave it as “Building A Better Africa, One Protein At A Time.” Confirm which is current.' },
  { area: 'Branding', item: 'Colour and type system', status: 'ready', blocking: false, detail: 'Light and dark themes, light by default, built around the ochre and deep teal in the logo.' },

  // Founders
  { area: 'Founders', item: 'Photographs', status: 'ready', blocking: false, detail: 'Both supplied and in place.' },
  { area: 'Founders', item: 'Biographies', status: 'awaiting-approval', blocking: true, detail: 'Deliberately minimal, built only from what each founder has stated about himself. No qualification, award or publication has been invented. Each needs his own sign-off.' },
  { area: 'Founders', item: 'LinkedIn profiles', status: 'supplied', blocking: false, detail: 'Both in place, tracking parameters stripped.' },

  // History
  { area: 'History', item: 'Founding date', status: 'supplied', blocking: false, detail: '1 February 2026, as supplied by PDFA. The timeline now has an origin point.' },
  { area: 'History', item: 'Protein Society webinar', status: 'verified', blocking: false, detail: 'Verified against The Protein Society’s own webinar listing, with a public recording. Confirm the exact date against the recording.' },
  { area: 'History', item: 'RBX-1 result (185 nM)', status: 'verified', blocking: false, detail: 'Verified in detail against the STEAMulater results page: replicate values, ranking, experiment ID and dates.' },
  { area: 'History', item: 'Lassa fever collaboration', status: 'supplied', blocking: true, detail: 'Stated as a collaboration with the Ministry of Health, Edo State. Before this is public, confirm the Ministry is content to be named and that “collaboration” is the word they would use. Naming a government body without its agreement is the kind of claim that costs credibility.' },
  { area: 'History', item: 'Anthropic × Adaptyv Track 2', status: 'supplied', blocking: false, detail: 'Five challenges, PDFA entering as a team. No individual is credited with the whole competition.' },

  // People and credits
  { area: 'People & credits', item: 'Tamuka Chidyausiku, Ph.D. — employer', status: 'awaiting-approval', blocking: true, detail: 'PDFA records him at Merck; a published ABRCMS profile gives Novartis Institutes for BioMedical Research. One of the two is out of date. The page currently names no employer. Confirm before adding one.' },
  { area: 'People & credits', item: 'Chris Bahl, Ph.D. — biography', status: 'verified', blocking: false, detail: 'Built from public company and conference sources.' },
  { area: 'People & credits', item: 'Sergi Rodà Llordés, Ph.D. — identity', status: 'awaiting-approval', blocking: true, detail: 'Built from public profiles for a computational protein engineer named Sergi Rodà at Nostrum Biodiscovery. The surname “Llordés” did not appear in those sources, so this may be a different person. Confirm before publishing.' },
  { area: 'People & credits', item: 'Michael Minson / Minimal Bio', status: 'awaiting-approval', blocking: true, detail: 'No public source for Minimal Bio was found. The entry says only what PDFA described. Confirm the wording with him.' },
  { area: 'People & credits', item: 'Consent to be named', status: 'supplied', blocking: false, detail: 'PDFA confirms consent has been obtained from all collaborators, advisers and supporters named on this site (12 Dec 2026). Keep a written record of it.' },
  { area: 'People & credits', item: 'Portraits of collaborators', status: 'missing', blocking: false, detail: 'None used. Other people’s photographs are not PDFA’s to publish. Initials are shown instead; add a portrait only with permission.' },
  { area: 'People & credits', item: 'Third-party logos', status: 'missing', blocking: false, detail: 'None displayed yet. PDFA has consent to name each organisation, which is not the same as a licence to reproduce its trademark. Send the logo files each organisation supplies and they go straight in.' },

  // Scientific content
  { area: 'Scientific content', item: '37 Protein of the Day entries', status: 'verified', blocking: false, detail: 'Every PDB identifier was checked against the RCSB PDB API. Title, organism, gene, method, resolution, release date, UniProt accessions and primary citation are reproduced as returned. Candidates that did not match were dropped, not relabelled.' },
  { area: 'Scientific content', item: 'Editorial text per protein', status: 'awaiting-approval', blocking: true, detail: 'The function and African-relevance paragraphs are editorial. A scientist should read them before launch.' },
  { area: 'Scientific content', item: 'Collection scope', status: 'ready', blocking: false, detail: 'The curated 37 are all tied to diseases affecting African populations and drive the daily rotation. The Structure Library searches the entire Protein Data Bank live, so the site is not limited to those 37.' },

  // Technical
  { area: 'Technical', item: '3D and 2D structure viewer', status: 'ready', blocking: false, detail: '3D via 3Dmol.js with cartoon, surface, stick and sphere, chain selection, spin and full screen. 2D is a backbone diagram that needs no WebGL — drawn from a small bundled trace for the curated set, or derived from the coordinates for anything opened from the library.' },
  { area: 'Technical', item: 'Structure Library', status: 'ready', blocking: false, detail: 'Live full-text search of every experimentally determined PDB entry, straight from the browser against the RCSB search and data services. Nothing is re-hosted and every result links back to rcsb.org.' },
  { area: 'Technical', item: 'Daily rotation (Africa/Lagos)', status: 'ready', blocking: false, detail: 'Computed in the browser from the Lagos date, so it rotates at Lagos midnight without a rebuild and never repeats two days running.' },
  { area: 'Technical', item: 'Hosting cost', status: 'ready', blocking: false, detail: 'Free throughout. Vercel’s free tier, a free vercel.app address, no domain purchase, no paid service anywhere in the stack.' },
  { area: 'Technical', item: 'Contact form delivery', status: 'ready', blocking: false, detail: 'The form opens a pre-filled email to PDFA’s address, which costs nothing and needs no account. A server-side sender can replace it later if PDFA ever wants one.' },
  { area: 'Technical', item: 'Search engine indexing', status: 'ready', blocking: false, detail: 'Switched off site-wide while this is a preview. Turn it on only when PDFA authorises a public launch.' },
  { area: 'Technical', item: 'Admin dashboard', status: 'missing', blocking: false, detail: 'Not built, by agreement. Content lives in six plain data files, which two people can edit faster than they could use a CMS.' },
];
