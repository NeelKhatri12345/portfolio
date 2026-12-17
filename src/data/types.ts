/**
 * Shared content types. Every field that may be unknown is nullable —
 * components hide anything that is `null`, empty, or an empty array.
 */

export interface Profile {
  name: string;
  initials: string;
  /** Professional identity shown under the name. */
  title: string;
  /** Academic identity shown under the title. */
  academic: string;
  /** Short one-line positioning used in meta descriptions. */
  tagline: string;
  /** One- or two-sentence summary, used in structured data (Person JSON-LD). */
  introduction: string;
  /** "About me" paragraphs shown in the homepage profile section. Keep each one short. */
  about: string[];
  location: string | null;
  email: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  /**
   * Path of the resume inside `public/` (e.g. "/resume/Neel_Khatri_Resume.pdf").
   * The Resume links and the /resume viewer only activate if this file exists at build time.
   */
  resumePath: string | null;
  siteUrl: string;
  contact: {
    heading: string;
    text: string;
  };
}

export type ProjectCategory = 'cloud-devops' | 'ai-ml' | 'full-stack';

export type ProjectKind = 'featured' | 'lab';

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

export interface RepoLink {
  /** Button / row label, e.g. "Infrastructure Code". */
  label: string;
  url: string;
}

export interface Project {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  kind: ProjectKind;
  /** Shows the project as the full-width card (with its key capabilities) at the top of its group. */
  wide?: boolean;
  categories: ProjectCategory[];
  /** Only set when verified. */
  status: string | null;
  /** Only set when verified. */
  year: number | null;
  repoUrl: string | null;
  /** Use instead of `repoUrl` when a project spans several labelled repositories. */
  repos?: RepoLink[];
  liveUrl: string | null;
  /** Short list of the most representative technologies for cards. */
  tags: string[];
  /** Extra one-line points shown on cards that have no case study. */
  highlights?: string[];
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
  /** Project-specific sections rendered after the architecture diagram. */
  sections?: CaseStudySection[];
  /** Clarifies scope honestly — things that are intentionally not claimed. */
  scopeNote?: string;
}

export interface CaseStudySection {
  id: string;
  title: string;
  intro?: string;
  /** `grid` for parallel items, `steps` for an ordered sequence. */
  layout: 'grid' | 'steps';
  items: TextBlock[];
}

export interface SkillGroup {
  title: string;
  description: string;
  skills: { name: string; icon: string }[];
}

export interface Certification {
  name: string;
  code: string;
  level: string;
  issuer: string;
  /** Date strings are displayed exactly as written in the certification records. */
  issued: string;
  expires: string | null;
  /** Public verification URL (e.g. Credly). The "Verify Credential" button is hidden when null. */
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
