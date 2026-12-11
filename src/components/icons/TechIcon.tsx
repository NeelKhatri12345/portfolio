import type { ComponentType } from 'react';
import {
  Activity,
  Boxes,
  Braces,
  BrainCircuit,
  Cloud,
  Database,
  FileScan,
  FileText,
  GitBranch,
  HardDrive,
  KeyRound,
  Layers,
  Network,
  ReceiptText,
  Server,
  ShieldCheck,
  Sparkles,
  SquareFunction,
  Workflow,
  type LucideProps,
} from 'lucide-react';
import {
  siCss,
  siDocker,
  siFastapi,
  siGithubactions,
  siHtml5,
  siKubernetes,
  siMysql,
  siOpenjdk,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siTailwindcss,
  siTerraform,
  siTrivy,
  siTypescript,
} from 'simple-icons';

type SimpleIcon = { path: string; title: string };

/**
 * Technology icons. Brand marks come from Simple Icons; services without a
 * freely usable mark (e.g. individual AWS services) use neutral Lucide glyphs.
 */
const registry: Record<string, SimpleIcon | ComponentType<LucideProps>> = {
  aws: Cloud,
  ec2: Server,
  s3: HardDrive,
  iam: ShieldCheck,
  vpc: Network,
  rds: Database,
  lambda: SquareFunction,
  ecr: Boxes,
  cloudwatch: Activity,
  costexplorer: ReceiptText,
  docker: siDocker,
  githubactions: siGithubactions,
  cicd: Workflow,
  terraform: siTerraform,
  kubernetes: siKubernetes,
  python: siPython,
  java: siOpenjdk,
  fastapi: siFastapi,
  api: Braces,
  react: siReact,
  typescript: siTypescript,
  html: siHtml5,
  css: siCss,
  tailwind: siTailwindcss,
  postgresql: siPostgresql,
  mysql: siMysql,
  redis: siRedis,
  trivy: siTrivy,
  gitleaks: KeyRound,
  ml: BrainCircuit,
  docling: FileScan,
  document: FileText,
  architecture: Layers,
  mlops: GitBranch,
  ai: Sparkles,
};

export function TechIcon({ name, size = 16, className }: { name: string; size?: number; className?: string }) {
  const icon = registry[name] ?? Layers;
  if ('path' in icon) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" className={className}>
        <path d={icon.path} />
      </svg>
    );
  }
  const Lucide = icon;
  return <Lucide size={size} strokeWidth={1.6} aria-hidden="true" className={className} />;
}
