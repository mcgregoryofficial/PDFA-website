import type { Status } from './org';

export type Founder = {
  slug: string;
  name: string;
  title: string;
  photo: string | null; // null => placeholder rendered
  bio: string[];
  bioStatus: Status;
  interests: string[];
  interestsStatus: Status;
  contributions: string[];
  contributionsStatus: Status;
  linkedin: string | null;
  email: string | null;
};

// Deliberately minimal, at PDFA's request: role, institution and field of work, nothing more.
// Nothing here is invented — no degrees, awards, titles or publications have been added.
// Expand these when each founder supplies their own wording.

export const FOUNDERS: Founder[] = [
  {
    slug: 'laurence-jaboro',
    name: 'Laurence Jaboro',
    title: 'Co-founder and President',
    photo: '/founder-laurence-jaboro.jpg',
    bioStatus: 'awaiting-approval',
    bio: [
      'Co-founder and President of Protein Design For Africa. An undergraduate in the Faculty of Physical Sciences at the University of Benin, Benin City, Nigeria, working on computational protein binder design.',
    ],
    interests: ['Computational protein design', 'Protein binder design'],
    interestsStatus: 'awaiting-approval',
    contributions: [
      'Co-founded PDFA.',
      'Leads PDFA’s binder design campaigns.',
    ],
    contributionsStatus: 'awaiting-approval',
    linkedin: 'https://www.linkedin.com/in/laurence-jaboro',
    email: null,
  },
  {
    slug: 'mcgregory-ogbomo',
    name: 'Mcgregory Nosakhare Ogbomo',
    title: 'Co-founder and Vice President',
    photo: '/founder-mcgregory-ogbomo.jpg',
    bioStatus: 'awaiting-approval',
    bio: [
      'Co-founder and Vice President of Protein Design For Africa. An undergraduate studying Industrial Chemistry at the University of Benin, Benin City, Nigeria, working across computational biology, structural bioinformatics and protein binder design.',
    ],
    interests: ['Computational protein design', 'Structural bioinformatics'],
    interestsStatus: 'awaiting-approval',
    contributions: [
      'Co-founded PDFA.',
      'Leads the computational side of PDFA’s design and validation work.',
    ],
    contributionsStatus: 'awaiting-approval',
    linkedin: 'https://www.linkedin.com/in/mcgregoryogbomo',
    email: null,
  },
];
