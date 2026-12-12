// Organisation-level facts. Values marked SUPPLIED came from PDFA directly.
// Values marked MISSING are deliberately absent — do not fill them with placeholder text.

export const ORG = {
  name: 'Protein Design For Africa',
  short: 'PDFA',
  motto: 'Solving Africa’s problems, one protein at a time.',
  // SUPPLIED by Mcgregory, 11 Dec 2026.
  email: 'proteindesignforafrica@gmail.com',
  // MISSING: PDFA has no organisation LinkedIn page URL on file. Founder profiles below are
  // personal pages, not the organisation page. Leave null until the official page URL is given.
  linkedin: null as string | null,
  // No custom domain on purpose: the site runs on a free hosting subdomain at no cost.
  domain: null as string | null,
  summary:
    'PDFA is a student-led computational protein design initiative based in Nigeria, founded by two undergraduates at the University of Benin. It designs protein binders against targets relevant to health in Africa, and works with experimental partners to test those designs in the laboratory.',
};

export type Status = 'verified' | 'supplied' | 'awaiting-approval' | 'missing';

export const STATUS_LABEL: Record<Status, string> = {
  verified: 'Verified against a public source',
  supplied: 'Supplied by PDFA, not independently verifiable',
  'awaiting-approval': 'Draft — awaiting PDFA approval',
  missing: 'Missing — not published',
};
