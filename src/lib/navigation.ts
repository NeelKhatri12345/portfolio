export interface NavItem {
  label: string;
  /** Homepage section id. */
  section: string;
  /** Route used instead of the section when not on the homepage. */
  route?: string;
}

export const navItems: NavItem[] = [
  { label: 'Home', section: 'top' },
  { label: 'Projects', section: 'projects', route: '/projects' },
  { label: 'About', section: 'about' },
  { label: 'Experience', section: 'experience' },
  { label: 'Contact', section: 'contact' },
];

/** Section groups observed for the active nav state, in page order. */
export const observedSections = ['top', 'projects', 'about', 'experience', 'contact'];
