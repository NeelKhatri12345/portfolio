/**
 * Shared content types. Every field that may be unknown is nullable —
 * components hide anything that is `null`, empty, or an empty array.
 */

export interface Profile {
  name: string;
  initials: string;
  title: string;
  /** Short one-line positioning used in meta descriptions. */
  tagline: string;
  introduction: string;
  location: string | null;
  email: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  /**
   * Path of the resume inside `public/` (e.g. "/resume/Neel-Khatri-Resume.pdf").
   * The Resume button only renders if this file exists at build time.
   */
  resumePath: string | null;
  siteUrl: string;
  /** Shows an "Open to work" indicator in the hero when true. */
  openToWork: boolean;
  hero: {
    eyebrow: string[];
    headline: string[];
    summary: string;
  };
  about: {
    heading: string;
    paragraphs: string[];
    highlights: { title: string; description: string }[];
  };
  contact: {
    heading: string;
    text: string;
  };
}

export type ProjectCategory = 'cloud-devops' | 'ai-ml' | 'full-stack';

export type ProjectKind = 'featured' | 'lab' | 'personal' | 'experiment';

export type CoverKey = 'cloudnova' | 'wealthwise' | 'cloudnotes' | 'cicd' | 'generic';

export interface TextBlock {
  title: string;
  description: string;
}

export interface StackGroup {
  group: string;
  items: string[];
}

export type DiagramTone = 'default' | 'accent' | 'muted';

export interface DiagramNode {
  label: string;
  detail?: string;
  tone?: DiagramTone;
}

export interface DiagramStage {
  label: string;
  nodes: DiagramNode[];
}

export interface ArchitectureDiagramData {
  title: string;
  caption?: string;
  stages: DiagramStage[];
  /** Optional supporting layer rendered beneath the main flow (e.g. API + database). */
  foundation?: { label: string; nodes: DiagramNode[] };
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  kind: ProjectKind;
  categories: ProjectCategory[];
  /** Only set when verified. */
  status: string | null;
  /** Only set when verified. */
  year: number | null;
  repoUrl: string | null;
  liveUrl: string | null;
  cover: CoverKey;
  /** Short list of the most representative technologies for cards. */
  tags: string[];
  /** Extra one-line points shown on cards that have no case study. */
  highlights?: string[];
  /** Optional note displayed on the card (e.g. "Team project"). */
  note?: string;
  caseStudy?: CaseStudy;
}

export interface CaseStudy {
  overview: string;
  problem: string;
  built: string[];
  stack: StackGroup[];
  features: TextBlock[];
  challenges: TextBlock[];
  decisions: TextBlock[];
  deployment: string[];
  diagram: ArchitectureDiagramData;
  /** Clarifies scope honestly — things that are intentionally not claimed. */
  scopeNote?: string;
  screenshots?: ProjectScreenshot[];
}

export interface SkillGroup {
  title: string;
  description: string;
  skills: { name: string; icon: string; learning?: boolean }[];
}

export interface ExperienceItem {
  company: string;
  type: string;
  /** CONFIRM: exact role title. Hidden when null. */
  role: string | null;
  /** Display string exactly as provided. */
  period: string;
  /** CONFIRM: year of the internship. Hidden when null. */
  year: number | null;
  location: string | null;
  /** CONFIRM: responsibilities. Hidden when empty. */
  responsibilities: string[];
  technologies: string[];
  url: string | null;
}

export interface Certification {
  name: string;
  code: string;
  level: string;
  issuer: string;
  /** Date strings are displayed exactly as written in the certification records. */
  issued: string;
  expires: string | null;
  credentialId: string;
  /** Verification URL (e.g. Credly). The "Verify Credential" link is hidden when null. */
  verifyUrl: string | null;
  badge: { src: string; alt: string };
  featured: boolean;
}

export interface EducationItem {
  level: string;
  institution: string;
  qualification: string;
  specialization: string;
  score: { label: string; value: string; caption?: string } | null;
  /** Hidden when null — graduation years are not assumed. */
  period: string | null;
  current: boolean;
}

export interface ExploringItem {
  title: string;
  description: string;
  icon: string;
}
