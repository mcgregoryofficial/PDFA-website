import type { Status } from './org';

export type Project = {
  slug: string;
  title: string;
  state: 'Completed' | 'Ongoing' | 'Planned';
  target: string;
  summary: string;
  methods: string[];
  outcome: string | null;
  note?: string;
  status: Status;
  sources: { label: string; url: string }[];
};

export const PROJECTS: Project[] = [
  {
    slug: 'lassa-fever',
    title: 'Lassa fever binder design',
    state: 'Ongoing',
    target: 'Lassa virus protein targets',
    summary:
      'A collaboration with the Ministry of Health, Edo State, Nigeria. Lassa fever is endemic to Edo State, and PDFA is designing binders against Lassa virus targets as its first disease project chosen for its local burden rather than for a competition.',
    methods: ['Target and epitope selection', 'Binder design', 'Structure and binding prediction'],
    outcome: null,
    status: 'supplied',
    sources: [],
    note: 'Computational work is under way. Wet-lab validation awaits funding.',
  },
  {
    slug: 'rbx1-binders',
    title: 'De novo binders against RBX1',
    state: 'Completed',
    target: 'RBX1 (RING-box protein 1), C-terminal RING-H2 domain',
    summary:
      'RBX1 presents a dual structural challenge: a disordered N-terminal region and a structured RING-H2 C-terminal domain. PDFA designed binders against a target truncated to remove the disordered region, entering the GEM × Adaptyv Bio competition alongside 322 total entries.',
    methods: ['BindCraft', 'BoltzGen', 'Boltz-2 structure prediction', 'ProteinMPNN sequence design'],
    outcome:
      'One of three PDFA designs tested, PDFA_Cterm_s252595_mpnn10, was confirmed as a binder with a mean KD of 185 nM across three BLI replicates — 5th by KD among the 10 confirmed binders found across all entries. The wet-lab validation was sponsored by Tamuka Chidyausiku, Ph.D. through STEAMulater.',
    status: 'verified',
    sources: [{ label: 'STEAMulater — RBX1 results', url: 'https://steamulater.com/pdfa' }],
  },
  {
    slug: 'rbx1-crystallisation',
    title: 'RBX-1 binder crystallisation and structure determination',
    state: 'Ongoing',
    target: 'PDFA RBX1 binder in complex with RBX1',
    summary:
      'A collaboration to take the confirmed binder from a computational model to an experimentally determined complex structure, for deposition in the Protein Data Bank. A second binder from another group is being crystallised alongside it. PDFA intends this as a pilot for a reusable computational-to-experimental workflow.',
    methods: ['Construct and truncation design', 'X-ray crystallography (collaborators)', 'Predicted vs experimental structure comparison'],
    outcome: null,
    status: 'supplied',
    sources: [],
  },
  {
    slug: 'conditional-binders',
    title: 'Conditional binders — Anthropic × Adaptyv Bio 2026',
    state: 'Ongoing',
    target: 'Five challenge targets, including EGFR, TNF-α and a KRAS G12D peptide–MHC complex',
    summary:
      'The competition ran five challenges, each built around conditional binding: designs required to bind at one pH and release at another, to cross-react between human and mouse targets, or to tell apart a single mutated residue presented on an MHC molecule. PDFA entered as a team on Track 2 and submitted up to twenty designs per challenge it took on.',
    methods: ['RFD4-Proteina backbone generation', 'BindCraft', 'Boltz-2 counter-screening', 'ipSAE interface scoring', 'PROPKA pKa prediction'],
    outcome: null,
    status: 'supplied',
    sources: [],
  },
  {
    slug: 'african-disease-targets',
    title: 'Binder design for disease targets relevant to Africa',
    state: 'Planned',
    target: 'To be selected',
    summary:
      'PDFA’s stated longer-term aim: applying the design-and-validation workflow proven on RBX1 to protein targets from diseases that carry a high burden in Africa. The Protein of the Day collection on this site is the reference library being built for that work.',
    methods: [],
    outcome: null,
    status: 'supplied',
    sources: [],
  },
];

export type Publication = {
  kind: 'Conference abstract' | 'Webinar' | 'Dataset' | 'Preprint' | 'Article';
  title: string;
  venue: string;
  year: string;
  url: string | null;
  status: Status;
  note?: string;
};

export const PUBLICATIONS: Publication[] = [
  {
    kind: 'Webinar',
    title: 'Introduction to Protein Design for Africa',
    venue: 'The Protein Society Webinar Series, webinar 42, in partnership with PDFA',
    year: '2026',
    url: 'https://youtu.be/M2Lh4licbi4',
    status: 'verified',
  },
  {
    kind: 'Dataset',
    title: 'RBX1 binder experimental results (BLI, Adaptyv Foundry experiment SUL-001-002)',
    venue: 'Published by STEAMulater',
    year: '2026',
    url: 'https://steamulater.com/pdfa',
    status: 'verified',
  },
];
