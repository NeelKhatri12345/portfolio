import type { Certification } from './types';

/** Dates are kept exactly as written in the certification records. */
export const certifications: Certification[] = [
  {
    name: 'AWS Certified Solutions Architect – Associate',
    code: 'SAA-C03',
    level: 'Associate',
    issuer: 'Amazon Web Services Training and Certification',
    issued: '9/7/2026',
    expires: '9/7/2029',
    verifyUrl: 'https://www.credly.com/badges/ddf639eb-f378-4ec4-bcc6-c8cb7b56ae1f/public_url',
    badge: {
      src: '/badges/aws-solutions-architect-associate.png',
      alt: 'AWS Certified Solutions Architect – Associate badge',
    },
    featured: true,
  },
  {
    name: 'AWS Certified Cloud Practitioner',
    code: 'CLF-C02',
    level: 'Foundational',
    issuer: 'Amazon Web Services Training and Certification',
    issued: '4/2/2026',
    expires: '9/7/2029',
    verifyUrl: 'https://www.credly.com/badges/6a40dda1-3a5f-436c-b846-4d0c96dafb94/public_url',
    badge: {
      src: '/badges/aws-cloud-practitioner.png',
      alt: 'AWS Certified Cloud Practitioner badge',
    },
    featured: false,
  },
];
