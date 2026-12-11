import type { Profile } from './types.ts';

/**
 * Personal details. Leave unknown values as `null` — the UI hides them.
 * Never put placeholder text here; anything non-null is rendered on the live site.
 */
export const profile: Profile = {
  name: 'Neel Khatri',
  initials: 'NK',
  title: 'Cloud & DevOps Engineer | AWS | AI/ML',
  tagline:
    'Cloud & DevOps engineering portfolio of Neel Khatri — AWS, CI/CD, containers, infrastructure automation and AI/ML applications.',
  introduction:
    'I build and deploy cloud-native applications, explore scalable infrastructure, and automate software delivery workflows. I enjoy working at the intersection of cloud computing, DevOps, and AI/ML.',
  location: null,

  // EDIT: add your public contact details. Links stay hidden while these are null.
  email: null,
  githubUrl: 'https://github.com/NeelKhatri12345',
  linkedinUrl: null,

  // EDIT: drop your PDF at public/resume/Neel-Khatri-Resume.pdf (or change this path).
  // The Resume buttons appear automatically once the file exists at build time.
  resumePath: '/resume/Neel-Khatri-Resume.pdf',

  siteUrl: 'https://neelkhatri.com',
  openToWork: false,

  hero: {
    eyebrow: ['Cloud Computing', 'DevOps', 'AI/ML'],
    headline: ['Building Cloud-Native Systems.', 'Automating Infrastructure.', 'Exploring AI.'],
    summary:
      "I'm Neel Khatri, a Computer Science Engineering student focused on Cloud, DevOps and AI/ML. I build applications, work with AWS infrastructure, and explore automation and scalable engineering solutions.",
  },

  about: {
    heading: 'A little about me.',
    paragraphs: [
      "I'm a Computer Science Engineering student specializing in AI & ML, with a strong interest in cloud infrastructure, DevOps, and building practical software systems.",
      'My work involves developing applications, deploying services using Docker and AWS, exploring infrastructure automation, and developing AI-powered solutions.',
      'I enjoy understanding how systems work behind the scenes, solving deployment challenges, and continuously improving my engineering skills.',
    ],
    highlights: [
      {
        title: 'Cloud Infrastructure',
        description: 'Designing and working with AWS services — compute, storage, networking and IAM.',
      },
      {
        title: 'Application Deployment',
        description: 'Packaging services with Docker and running them on AWS.',
      },
      {
        title: 'DevOps Automation',
        description: 'CI/CD pipelines with GitHub Actions, image builds and security scanning.',
      },
      {
        title: 'AI/ML Applications',
        description: 'Applying machine learning and document processing inside real applications.',
      },
    ],
  },

  contact: {
    heading: "Let's build something meaningful.",
    text: "I'm always interested in discussing cloud engineering, DevOps, AI/ML, and interesting technical opportunities.",
  },
};
