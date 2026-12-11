import type { ExperienceItem } from './types';

/**
 * Fields marked CONFIRM are intentionally empty until verified.
 * Empty / null fields are hidden on the website.
 */
export const experience: ExperienceItem[] = [
  {
    company: 'Axisray',
    type: 'Internship',
    role: null, // CONFIRM: e.g. your exact internship title
    period: '1 June – 18 July',
    year: null, // CONFIRM: internship year
    location: null, // CONFIRM
    responsibilities: [], // CONFIRM: add what you actually worked on
    technologies: [], // CONFIRM
    url: null, // CONFIRM: company website
  },
];
