import type { ExploringItem } from './types';

/** Topics currently being learned. Edit freely — this is not a list of professional experience. */
export const exploring: ExploringItem[] = [
  {
    title: 'Advanced AWS architecture',
    description: 'Multi-account setups, resilient designs and the Well-Architected pillars.',
    icon: 'architecture',
  },
  {
    title: 'Kubernetes',
    description: 'Container orchestration concepts beyond a single Docker host.',
    icon: 'kubernetes',
  },
  {
    title: 'Terraform & Infrastructure as Code',
    description: 'Describing cloud infrastructure declaratively and reproducibly.',
    icon: 'terraform',
  },
  {
    title: 'CI/CD automation',
    description: 'Deeper pipeline design, environments and safer release workflows.',
    icon: 'cicd',
  },
  {
    title: 'MLOps',
    description: 'Taking models from notebooks to versioned, deployable services.',
    icon: 'mlops',
  },
  {
    title: 'Cloud-native AI applications',
    description: 'Building AI features on top of managed cloud services.',
    icon: 'ai',
  },
];
