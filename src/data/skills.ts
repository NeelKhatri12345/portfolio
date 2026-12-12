import type { SkillGroup } from './types';

/** `icon` keys map to the registry in src/components/icons/TechIcon.tsx. */
export const skillGroups: SkillGroup[] = [
  {
    title: 'Cloud Computing',
    description: 'AWS services for compute, storage, networking, identity and observability.',
    skills: [
      { name: 'AWS', icon: 'aws' },
      { name: 'EC2', icon: 'ec2' },
      { name: 'S3', icon: 's3' },
      { name: 'IAM', icon: 'iam' },
      { name: 'VPC', icon: 'vpc' },
      { name: 'RDS', icon: 'rds' },
      { name: 'Lambda', icon: 'lambda' },
      { name: 'ECR', icon: 'ecr' },
      { name: 'CloudWatch', icon: 'cloudwatch' },
      { name: 'Cost Explorer', icon: 'costexplorer' },
    ],
  },
  {
    title: 'DevOps',
    description: 'Containers and automated delivery pipelines.',
    skills: [
      { name: 'Docker', icon: 'docker' },
      { name: 'Docker Compose', icon: 'docker' },
      { name: 'GitHub Actions', icon: 'githubactions' },
      { name: 'CI/CD', icon: 'cicd' },
    ],
  },
  {
    title: 'Infrastructure as Code',
    description: 'Declarative, reproducible cloud infrastructure.',
    skills: [{ name: 'Terraform', icon: 'terraform' }],
  },
  {
    title: 'Programming',
    description: 'Primary languages.',
    skills: [
      { name: 'Python', icon: 'python' },
      { name: 'Java', icon: 'java' },
    ],
  },
  {
    title: 'Backend Development',
    description: 'APIs and services.',
    skills: [
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'REST APIs', icon: 'api' },
    ],
  },
  {
    title: 'Frontend',
    description: 'Interfaces and dashboards.',
    skills: [
      { name: 'React', icon: 'react' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
    ],
  },
  {
    title: 'Databases',
    description: 'Relational and in-memory data stores.',
    skills: [
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'Redis', icon: 'redis' },
    ],
  },
];
