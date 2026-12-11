import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import type { Project } from '../../data/types';
import { categoryLabels } from '../../data/projects';
import { ProjectCover } from '../covers/ProjectCover';
import { GitHubIcon } from '../icons/BrandIcons';

type Variant = 'feature' | 'standard' | 'compact';

interface ProjectCardProps {
  project: Project;
  variant?: Variant;
  /** Heading level for the card title, to keep the document outline correct. */
  headingLevel?: 'h3' | 'h4';
}

const kindLabels: Record<Project['kind'], string> = {
  featured: 'Featured project',
  lab: 'Engineering labs',
  personal: 'Personal project',
  experiment: 'Learning & experiments',
};

function Meta({ project }: { project: Project }) {
  const items = [project.categories.map((c) => categoryLabels[c]).join(' · ') || kindLabels[project.kind], project.year, project.status, project.note].filter(Boolean);
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] tracking-wide text-fg-subtle uppercase">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-2">
          {i > 0 && <span className="size-[3px] rounded-full bg-fg-faint" aria-hidden="true" />}
          {item}
        </span>
      ))}
    </p>
  );
}

function Tags({ tags, max }: { tags: string[]; max: number }) {
  const shown = tags.slice(0, max);
  const extra = tags.length - shown.length;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {shown.map((t) => (
        <li key={t} className="tag">
          {t}
        </li>
      ))}
      {extra > 0 && <li className="tag text-fg-subtle">+{extra}</li>}
    </ul>
  );
}

function Actions({ project }: { project: Project }) {
  const caseStudyUrl = project.caseStudy ? `/projects/${project.slug}` : null;
  if (!caseStudyUrl && !project.repoUrl) return null;
  return (
    <div className="relative z-10 flex flex-wrap items-center gap-2 pt-1">
      {caseStudyUrl && (
        <Link to={caseStudyUrl} className="btn btn-secondary btn-sm group/btn" aria-label={`View case study: ${project.shortTitle}`}>
          View Case Study
          <ArrowRight size={14} className="transition-transform duration-300 group-hover/btn:translate-x-0.5" aria-hidden="true" />
        </Link>
      )}
      {project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-sm text-fg-muted hover:bg-white/[0.04] hover:text-fg"
          aria-label={`${project.shortTitle} source code on GitHub (opens in a new tab)`}
        >
          <GitHubIcon size={14} />
          Source
          <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

/** Makes the whole card clickable via the title link without nesting interactive elements. */
function TitleLink({ project, children }: { project: Project; children: ReactNode }) {
  if (project.caseStudy) {
    return (
      <Link to={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:z-0 after:content-[''] focus-visible:outline-none">
        {children}
      </Link>
    );
  }
  if (project.repoUrl) {
    return (
      <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 after:z-0 after:content-[''] focus-visible:outline-none">
        {children}
      </a>
    );
  }
  return <>{children}</>;
}

export function ProjectCard({ project, variant = 'standard', headingLevel = 'h3' }: ProjectCardProps) {
  const Heading = headingLevel;
  const clickable = Boolean(project.caseStudy || project.repoUrl);
  const base = `card group relative flex overflow-hidden ${clickable ? 'card-interactive has-[a:focus-visible]:border-accent/60' : ''}`;

  if (variant === 'compact') {
    return (
      <article className={`${base} flex-col gap-4 p-6`}>
        <Meta project={project} />
        <div>
          <Heading className="flex items-start justify-between gap-3 text-[17px] font-semibold tracking-[-0.01em] text-fg">
            <TitleLink project={project}>{project.title}</TitleLink>
            {project.repoUrl && (
              <ArrowUpRight size={16} className="mt-0.5 shrink-0 text-fg-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" aria-hidden="true" />
            )}
          </Heading>
          <p className="mt-2 text-[14px] leading-relaxed text-fg-muted">{project.description}</p>
        </div>
        <div className="mt-auto">
          <Tags tags={project.tags} max={5} />
        </div>
      </article>
    );
  }

  const isFeature = variant === 'feature';

  return (
    <article className={`${base} flex-col ${isFeature ? 'lg:grid lg:grid-cols-12' : ''}`}>
      <div
        className={`relative overflow-hidden border-line ${
          isFeature ? 'aspect-[16/10] border-b lg:col-span-7 lg:aspect-auto lg:min-h-[400px] lg:border-r lg:border-b-0' : 'aspect-[16/10] border-b'
        }`}
      >
        <div className="absolute inset-0 transition-transform duration-700 ease-(--ease-out-soft) group-hover:scale-[1.025]">
          <ProjectCover cover={project.cover} title={project.shortTitle} />
        </div>
      </div>

      <div className={`flex flex-1 flex-col gap-5 ${isFeature ? 'p-7 sm:p-9 lg:col-span-5' : 'p-6 sm:p-7'}`}>
        <Meta project={project} />
        <div>
          <Heading className={`font-semibold tracking-[-0.025em] text-fg ${isFeature ? 'text-[26px] sm:text-[30px]' : 'text-[22px]'}`}>
            <TitleLink project={project}>{project.shortTitle}</TitleLink>
          </Heading>
          <p className="mt-1.5 text-[14px] text-fg-subtle">{project.tagline}</p>
        </div>
        <p className="text-[14.5px] leading-[1.7] text-fg-muted">{project.description}</p>

        {project.highlights && (
          <ul className="grid gap-x-6 gap-y-2 text-[13.5px] text-fg-muted sm:grid-cols-2 lg:grid-cols-1">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-2.5">
                <Check size={14} className="mt-[3px] shrink-0 text-accent" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-col gap-5">
          <Tags tags={project.tags} max={isFeature ? 8 : 6} />
          <Actions project={project} />
        </div>
      </div>
    </article>
  );
}
