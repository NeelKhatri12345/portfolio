import type { Profile } from './types.ts';

/**
 * Personal details. Leave unknown values as `null` — the UI hides them.
 * Never put placeholder text here; anything non-null is rendered on the live site.
 */
export const profile: Profile = {
  name: 'Neel Khatri',
  initials: 'NK',
  title: 'Cloud & DevOps | AWS | AI/ML',
  academic: 'Computer Science Engineering – AI & ML',
  tagline:
    'Cloud & DevOps engineering portfolio of Neel Khatri — AWS, CI/CD, containers, infrastructure automation and AI/ML applications.',
  introduction:
    "I'm a Computer Science Engineering student focused on Cloud Computing, DevOps and AI/ML. I build and deploy applications, work with AWS infrastructure, and explore automation and scalable software systems.",
  about: [
    "I'm Neel Khatri, a Computer Science Engineering student specializing in AI & ML at Adani University. My primary interests are cloud computing, AWS, DevOps, and building practical AI-powered applications.",
    'I enjoy working across the development and deployment lifecycle, from building backend services and containerizing applications with Docker to exploring AWS infrastructure and automating workflows.',
    "Through projects such as CloudNova, WealthWise AI, and CloudNotes, I've explored AWS resource discovery and cost insights, document processing and financial analytics, and cloud-based application deployment. These projects have helped me understand how software applications and cloud infrastructure work together.",
    "I'm currently expanding my knowledge of Machine Learning, Generative AI, and MLOps while continuing to strengthen my cloud and DevOps skills.",
  ],
  // EDIT: e.g. 'Ahmedabad, India'. Hidden while null.
  location: null,

  email: 'neelkhatri2006@gmail.com',
  githubUrl: 'https://github.com/NeelKhatri12345',
  linkedinUrl: 'https://www.linkedin.com/in/neel-khatri-20b9b2273',

  // EDIT: drop your PDF at public/resume/Neel_Khatri_Resume.pdf (or change this path).
  // The Resume links and the /resume viewer activate automatically once the file exists at build time.
  resumePath: '/resume/Neel_Khatri_Resume.pdf',

  siteUrl: 'https://neelkhatri.com',

  contact: {
    heading: "Let's build something meaningful.",
    text: "I'm always interested in discussing cloud engineering, DevOps, AI/ML, and interesting technical opportunities.",
  },
};
