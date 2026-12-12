import type { Status } from './org';

export type Milestone = {
  date: string; // display string
  iso: string | null; // null when the exact date is not established
  title: string;
  body: string;
  state: 'completed' | 'ongoing';
  status: Status;
  sources: { label: string; url: string }[];
  note?: string;
};

// Every milestone below is either (a) verified against a public page, with the link given, or
// (b) supplied by PDFA and labelled as such. Items that could not be substantiated are listed
// in UNVERIFIED_CLAIMS at the bottom and are NOT rendered as history.

export const TIMELINE: Milestone[] = [
  {
    date: '1 February 2026',
    iso: '2026-02-01',
    title: 'Protein Design For Africa founded',
    body: 'Two undergraduates at the University of Benin started PDFA to design protein binders against disease targets that matter in Africa, and to make computational protein design reachable from inside the continent.',
    state: 'completed',
    status: 'supplied',
    sources: [],
  },
  {
    date: '26 March 2026',
    iso: '2026-03-26',
    title: 'GEM × Adaptyv Bio RBX1 Binder Design Competition — submission deadline',
    body: 'PDFA entered the RBX1 binder design competition, which drew 322 entries in total. PDFA applied BindCraft and BoltzGen to an RBX1 target truncated to remove its intrinsically disordered region.',
    state: 'completed',
    status: 'verified',
    sources: [{ label: 'STEAMulater — RBX1 results page', url: 'https://steamulater.com/pdfa' }],
  },
  {
    date: 'June 2026',
    iso: '2026-06-04',
    title: 'Protein Society webinar: Introduction to Protein Design for Africa',
    body: 'PDFA partnered with The Protein Society to deliver the 42nd webinar in its series, an introduction to protein design aimed at an African audience. The recording is public.',
    state: 'completed',
    status: 'verified',
    sources: [
      { label: 'The Protein Society — webinar listing', url: 'https://ps.memberclicks.net/webinars' },
      { label: 'Recording (YouTube)', url: 'https://youtu.be/M2Lh4licbi4' },
    ],
    note: 'The listing gives this as webinar 42. Confirm the exact date against the recording before publication.',
  },
  {
    date: 'June 2026',
    iso: '2026-06-03',
    title: 'Experimental validation: a PDFA design confirmed as a binder at 185 nM',
    body: 'In a post-competition collaboration with STEAMulater — the wet-lab validation sponsored by Tamuka Chidyausiku, Ph.D. through STEAMulater — three PDFA designs were tested by bio-layer interferometry at the Adaptyv Foundry (experiment SUL-001-002). One, PDFA_Cterm_s252595_mpnn10, bound RBX1 with a mean KD of 185 nM across three replicates (144, 126 and 286 nM). It ranks 5th by KD among the 10 confirmed binders found across the 322 competition entries.',
    state: 'completed',
    status: 'verified',
    sources: [{ label: 'STEAMulater — RBX1 results page', url: 'https://steamulater.com/pdfa' }],
    note: 'The STEAMulater page records that competitor KD values were measured by SPR while this value was measured by BLI, so the ranking compares across two methods.',
  },
  {
    date: '2026',
    iso: null,
    title: 'Selected for Track 2, Anthropic × Adaptyv Bio 2026 Protein Design Competition',
    body: 'PDFA was selected for Track 2, a resource track providing model access and compute. The competition ran five challenges in conditional binder design, and PDFA entered as a team, submitting up to twenty designs per challenge.',
    state: 'ongoing',
    status: 'supplied',
    sources: [],
  },
  {
    date: 'November 2026',
    iso: '2026-11-04',
    title: 'RBX-1 Binders Crystallisation Project opened',
    body: 'A collaboration began to take the RBX-1 binder from computational design to an experimentally determined complex structure for deposition in the PDB, alongside a second binder from another group.',
    state: 'ongoing',
    status: 'supplied',
    sources: [],
  },
  {
    date: 'November 2026',
    iso: '2026-11-08',
    title: 'Tamarind Bio academic access granted',
    body: 'Tamarind Bio granted both co-founders access to its Academic Free Tier — 30 jobs per month with a four-hour runtime cap per job — supporting PDFA’s design campaigns.',
    state: 'ongoing',
    status: 'supplied',
    sources: [],
  },
  {
    date: '2026',
    iso: null,
    title: 'Lassa fever work with the Ministry of Health, Edo State',
    body: 'PDFA began designing binders against Lassa virus targets in collaboration with the Ministry of Health, Edo State, Nigeria. Lassa fever is endemic to Edo State, which reports among the highest confirmed case counts in Nigeria. The computational work is under way; wet-lab validation awaits funding.',
    state: 'ongoing',
    status: 'supplied',
    sources: [],
  },
];

// NOT PUBLISHED. These appear in the original brief but could not be substantiated from any
// source available here. Each needs either evidence or a decision from PDFA before it is added.
export const UNVERIFIED_CLAIMS: { claim: string; problem: string }[] = [
  {
    claim: 'Neurosnap relationship',
    problem: 'No evidence of any relationship between PDFA and Neurosnap was found.',
  },
  {
    claim: 'CAC registration status',
    problem:
      'PDFA was unregistered as of late 2026. The site does not describe PDFA as a registered non-profit or company. Confirm current status before any such wording is used.',
  },
];
