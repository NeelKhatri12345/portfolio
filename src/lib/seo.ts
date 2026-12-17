import { profile } from '../data/profile.ts';
import { caseStudies } from '../data/projects.ts';

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
}

const homeTitle = `${profile.name} — Cloud & DevOps Engineer | AWS | AI/ML`;

export const homeMeta: RouteMeta = {
  path: '/',
  title: homeTitle,
  description:
    'Neel Khatri is a Computer Science Engineering (AI & ML) student and AWS Certified Solutions Architect – Associate, interested in Cloud Computing, DevOps and AI/ML.',
};

export const projectsMeta: RouteMeta = {
  path: '/projects',
  title: `Projects — ${profile.name}`,
  description:
    'Cloud, DevOps, AI/ML and full-stack projects by Neel Khatri, including the Multi-Environment AWS Delivery Platform, CloudNova, WealthWise AI, CloudNotes and CI/CD engineering labs.',
};

export const certificationsMeta: RouteMeta = {
  path: '/certifications',
  title: `AWS Certifications | ${profile.name}`,
  description:
    'AWS Certified Solutions Architect – Associate and AWS Certified Cloud Practitioner certifications earned by Neel Khatri.',
};

export const resumeMeta: RouteMeta = {
  path: '/resume',
  title: `Resume — ${profile.name}`,
  description: 'View or download the resume of Neel Khatri, a Computer Science Engineering (AI & ML) student focused on Cloud Computing, AWS, DevOps and AI/ML.',
};

export const notFoundMeta: RouteMeta = {
  path: '/404',
  title: `Page not found — ${profile.name}`,
  description: 'The page you are looking for does not exist.',
};

export function projectMeta(slug: string): RouteMeta | undefined {
  const project = caseStudies.find((p) => p.slug === slug);
  if (!project) return undefined;
  return {
    path: `/projects/${project.slug}`,
    title: `${project.shortTitle} — ${project.tagline} | ${profile.name}`,
    description: project.description,
  };
}

/** Every indexable route; drives prerendered HTML heads and sitemap.xml. */
export function allRouteMeta(): RouteMeta[] {
  return [
    homeMeta,
    projectsMeta,
    certificationsMeta,
    ...caseStudies.map((p) => projectMeta(p.slug)).filter((m): m is RouteMeta => Boolean(m)),
  ];
}

export function absoluteUrl(path: string) {
  return path === '/' ? `${profile.siteUrl}/` : `${profile.siteUrl}${path}`;
}

export const ogImagePath = '/og-image.png';

export function personJsonLd() {
  const sameAs = [profile.githubUrl, profile.linkedinUrl].filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    url: profile.siteUrl,
    jobTitle: 'Cloud & DevOps Engineer',
    description: profile.introduction,
    ...(profile.email ? { email: `mailto:${profile.email}` } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Adani University' },
    knowsAbout: ['Cloud Computing', 'Amazon Web Services', 'DevOps', 'CI/CD', 'Docker', 'Infrastructure Automation', 'Machine Learning', 'MLOps'],
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        name: 'AWS Certified Solutions Architect – Associate',
        credentialCategory: 'certification',
        recognizedBy: { '@type': 'Organization', name: 'Amazon Web Services' },
      },
      {
        '@type': 'EducationalOccupationalCredential',
        name: 'AWS Certified Cloud Practitioner',
        credentialCategory: 'certification',
        recognizedBy: { '@type': 'Organization', name: 'Amazon Web Services' },
      },
    ],
  };
}
