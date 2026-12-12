import type { Status } from './org';

export type Category =
  | 'research'
  | 'technology'
  | 'academic'
  | 'competition'
  | 'government'
  | 'sponsor';

export const CATEGORY_META: { id: Category; label: string; blurb: string }[] = [
  { id: 'research', label: 'Research & experimental collaborators', blurb: 'Groups that run experiments on PDFA designs or share a research project with PDFA.' },
  { id: 'sponsor', label: 'Sponsors & supporters', blurb: 'Those who have funded or underwritten PDFA work.' },
  { id: 'technology', label: 'Computational technology providers', blurb: 'Platforms and models PDFA runs its design work on.' },
  { id: 'government', label: 'Government & public health', blurb: 'Public health bodies PDFA works with on disease targets.' },
  { id: 'academic', label: 'Academic & scientific organisations', blurb: 'Scientific societies PDFA has worked with.' },
  { id: 'competition', label: 'Competition & programme organisers', blurb: 'Organisers of competitions and programmes PDFA has taken part in.' },
];

export type Collaborator = {
  name: string;
  category: Category;
  website: string | null;
  relationship: string;
  contribution: string;
  project: string;
  status: Status;
  note?: string;
};

// LOGOS: none are displayed. No written permission or published brand-usage policy is on file
// for any third-party mark, and PDFA should not take that risk on its own site. Each entry
// renders as a typographic card instead. Logos can be added the moment permission exists.

export const COLLABORATORS: Collaborator[] = [
  {
    name: 'STEAMulater',
    category: 'research',
    website: 'https://steamulater.com/pdfa',
    relationship: 'Experimental collaborator; sponsored PDFA’s wet-lab validation',
    contribution:
      'Took three PDFA RBX-1 designs into the laboratory after the competition and published the measured results, describing the work as “Steamulater × Protein Design for Africa (PDFA)”. The wet-lab validation was sponsored by Tamuka Chidyausiku, Ph.D., through STEAMulater.',
    project: 'RBX-1 binder design and validation',
    status: 'verified',
  },
  {
    name: 'Ministry of Health, Edo State, Nigeria',
    category: 'government',
    website: null,
    relationship: 'Public health collaborator',
    contribution:
      'Working with PDFA on Lassa fever, the viral haemorrhagic fever endemic to Edo State and the wider West African region. The computational design work is under way; wet-lab validation awaits funding.',
    project: 'Lassa fever binder design',
    status: 'supplied',
  },
  {
    name: 'AI Proteins',
    category: 'research',
    website: 'https://www.aiproteins.bio',
    relationship: 'Scientific collaborator and adviser (through Chris Bahl, Ph.D.)',
    contribution:
      'A Boston-area company designing de novo miniprotein therapeutics with AI. Its founder and chief executive advises PDFA.',
    project: 'Scientific guidance',
    status: 'supplied',
  },
  {
    name: 'Minimal Bio',
    category: 'research',
    website: null,
    relationship: 'Research collaborator (through Michael Minson)',
    contribution:
      'Contributing to the RBX-1 crystallisation project, including a second confirmed RBX-1 binder being crystallised alongside PDFA’s, and construct design.',
    project: 'RBX-1 binder crystallisation',
    status: 'supplied',
  },
  {
    name: 'The Protein Society',
    category: 'academic',
    website: 'https://www.proteinsociety.org',
    relationship: 'Webinar host, in partnership with PDFA',
    contribution:
      'Hosted the 42nd webinar in its series, “Introduction to Protein Design for Africa”, in partnership with PDFA. The recording is public.',
    project: 'Introduction to Protein Design for Africa webinar',
    status: 'verified',
  },
  {
    name: 'Adaptyv Bio',
    category: 'competition',
    website: 'https://www.adaptyvbio.com',
    relationship: 'Competition organiser and experimental testing foundry',
    contribution:
      'Co-ran the GEM × Adaptyv Bio RBX-1 Binder Design Competition that PDFA entered, and the Adaptyv Foundry performed the binding measurements on PDFA designs. Also co-runs the Anthropic × Adaptyv Bio 2026 Protein Design Competition.',
    project: 'RBX-1 competition; Anthropic × Adaptyv Bio 2026 competition',
    status: 'verified',
  },
  {
    name: 'Anthropic',
    category: 'sponsor',
    website: 'https://www.anthropic.com',
    relationship: 'Competition co-organiser; provider of Track 2 resources',
    contribution:
      'Co-runs the Anthropic × Adaptyv Bio 2026 Protein Design Competition. PDFA was selected for Track 2, which provided model access and compute for the design campaigns.',
    project: 'Anthropic × Adaptyv Bio 2026 competition',
    status: 'supplied',
  },
  {
    name: 'Boltz',
    category: 'sponsor',
    website: 'https://boltz.bio',
    relationship: 'Compute sponsor',
    contribution:
      'Awarded PDFA 5,000 US dollars in credit towards structure and binding prediction, used in PDFA’s design and screening pipelines.',
    project: 'Binder design and screening',
    status: 'supplied',
  },
  {
    name: 'Vecura',
    category: 'technology',
    website: null,
    relationship: 'Research platform provider',
    contribution:
      'Granted both PDFA co-founders 6,000,000 tokens each for research use on its platform.',
    project: 'Binder design campaigns',
    status: 'supplied',
  },
  {
    name: 'Tamarind Bio',
    category: 'technology',
    website: 'https://www.tamarind.bio',
    relationship: 'Computational platform provider (academic access)',
    contribution:
      'Granted both PDFA co-founders Academic Free Tier access — 30 jobs per month with a four-hour runtime cap — used to run PDFA design and prediction jobs.',
    project: 'Binder design campaigns',
    status: 'supplied',
  },
];

export type Person = {
  name: string;
  role: string;
  org: string;
  bio: string;
  credit: string;
  status: Status;
  note?: string;
};

// PHOTOGRAPHS: none. These are real people and their pictures are not PDFA's to publish.
// Each card shows initials. Add a portrait only with that person's permission.

export const PEOPLE: Person[] = [
  {
    name: 'Tamuka M. Chidyausiku, Ph.D.',
    role: 'Scientific mentor; sponsor of PDFA’s wet-lab validation',
    org: 'STEAMulater',
    bio: 'Born and raised in Zimbabwe, Tamuka Chidyausiku completed his Masters and Ph.D. in Biochemistry at the University of Washington, where he was part of the de novo protein design effort at the Institute for Protein Design. He works in industry drug discovery as a principal scientist, and runs STEAMulater, through which he mentors and backs students across the STEM and arts space.',
    credit:
      'Sponsored PDFA’s RBX-1 wet-lab validation through STEAMulater, and leads the effort to determine the binder’s crystal structure.',
    status: 'verified',
    note: 'PDFA records him as a principal scientist at Merck; a published ABRCMS profile gives Novartis Institutes for BioMedical Research. Confirm which is current before naming an employer on this page.',
  },
  {
    name: 'Chris Bahl, Ph.D.',
    role: 'Scientific adviser',
    org: 'AI Proteins',
    bio: 'Chris Bahl is the founder and chief executive of AI Proteins, which he started in 2021 after leaving academia with his laboratory. He was previously a founding faculty member at the Institute for Protein Innovation in Boston, with appointments at Boston Children’s Hospital and Harvard Medical School, and he pioneered the computational design of synthetic miniproteins from scratch.',
    credit: 'Advises PDFA on protein design.',
    status: 'verified',
  },
  {
    name: 'Sergi Rodà Llordés, Ph.D.',
    role: 'Scientific adviser',
    org: 'Nostrum Biodiscovery',
    bio: 'Sergi Rodà holds a Ph.D. in Theoretical Chemistry and Computational Modelling and works as a computational protein engineer at Nostrum Biodiscovery in Barcelona, where he leads protein engineering. His published work covers computational enzyme design and structure-based modelling in protein engineering.',
    credit: 'Advises PDFA on computational protein engineering.',
    status: 'supplied',
    note: 'Built from public profiles for a computational protein engineer named Sergi Rodà at Nostrum Biodiscovery. The full surname “Llordés” did not appear in those sources, so confirm this is the same person before publishing.',
  },
  {
    name: 'Michael Minson',
    role: 'Research collaborator',
    org: 'Minimal Bio',
    bio: 'Michael Minson entered the GEM × Adaptyv Bio RBX-1 competition independently, and his design was among the binders confirmed experimentally. He contributes cloning and construct design to the RBX-1 crystallisation project.',
    credit:
      'Contributing a second confirmed RBX-1 binder to be crystallised alongside PDFA’s, and construct design for the project.',
    status: 'supplied',
    note: 'No public source for Minimal Bio was found. This is as PDFA described it; confirm the wording with him before publishing.',
  },
];

// Software PDFA runs. Using an open model is not a relationship with the group that built it,
// so these are listed separately from collaborators.
export const TOOLS_USED = [
  { name: 'Boltz-2 / BoltzGen', what: 'Structure and binding prediction', url: 'https://github.com/jwohlwend/boltz' },
  { name: 'BindCraft', what: 'Binder design', url: 'https://github.com/martinpacesa/BindCraft' },
  { name: 'ProteinMPNN', what: 'Sequence design', url: 'https://github.com/dauparas/ProteinMPNN' },
  { name: 'RFdiffusion / RFD4-Proteina', what: 'Backbone generation', url: 'https://github.com/RosettaCommons/RFdiffusion' },
  { name: 'ipSAE', what: 'Interface scoring', url: 'https://github.com/DunbrackLab/IPSAE' },
];
