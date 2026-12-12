export interface SectionLink {
  label: string;
  /** Homepage section id. */
  section: string;
}

/** Homepage sections listed under the "More" menu, in page order. */
export const moreLinks: SectionLink[] = [
  { label: 'About', section: 'about' },
  { label: 'Skills', section: 'skills' },
  { label: 'Education', section: 'education' },
  { label: 'Currently Exploring', section: 'exploring' },
  { label: 'Contact', section: 'contact' },
];

/**
 * Sections observed for the active nav state, in page order. "about" lives inside
 * the top profile section, so it is covered by "top" (Home).
 */
export const observedSections = ['top', ...moreLinks.map((l) => l.section).filter((s) => s !== 'about')];
