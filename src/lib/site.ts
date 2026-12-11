import { profile } from '../data/profile';

/** Resolved at build time: true only when the resume PDF exists in `public/`. */
export const resumeUrl: string | null = __RESUME_AVAILABLE__ ? profile.resumePath : null;

export const emailHref = profile.email ? `mailto:${profile.email}` : null;

export interface ContactLink {
  id: 'email' | 'github' | 'linkedin' | 'resume';
  label: string;
  value: string;
  href: string;
  external: boolean;
}

function handleFromUrl(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}

/** Only configured links are returned, so nothing broken is ever rendered. */
export function getContactLinks(): ContactLink[] {
  const links: ContactLink[] = [];
  if (profile.email && emailHref)
    links.push({ id: 'email', label: 'Email', value: profile.email, href: emailHref, external: false });
  if (profile.githubUrl)
    links.push({ id: 'github', label: 'GitHub', value: handleFromUrl(profile.githubUrl), href: profile.githubUrl, external: true });
  if (profile.linkedinUrl)
    links.push({ id: 'linkedin', label: 'LinkedIn', value: handleFromUrl(profile.linkedinUrl), href: profile.linkedinUrl, external: true });
  if (resumeUrl)
    links.push({ id: 'resume', label: 'Resume', value: 'Download PDF', href: resumeUrl, external: false });
  return links;
}
