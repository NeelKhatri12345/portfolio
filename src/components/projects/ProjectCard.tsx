import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import type { Project } from '../../data/types';
import { categoryLabels, projectRepos } from '../../data/projects';
import { GitHubIcon } from '../icons/BrandIcons';

type Variant = 'feature' | 'standard';

interface ProjectCardProps {
  project: Project;
  /** `feature` spans the full row and adds a list of key capabilities. */
  variant?: Variant;
  headingLevel?: 'h3' | 'h4';
}

function Meta({ project }: { project: Project }) {
  const items = [project.categories.map((c) => categoryLabels[c]).join(' · '), project.year, project.status].filter(Boolean);
  if (!items.length) return null;
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] tracking-wide text-fg-subtle uppercase">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-2">
          {i > 0 && <span className="size-[3px] rounded-full bg-fg-subtle/60" aria-hidden="true" />}
          {item}
        </span>
      ))}
    </p>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {tags.map((t) => (
        <li key={t} className="tag">
          {t}
        </li>
      ))}
    </ul>
  );
}

function Actions({ project }: { project: Project }) {
  const caseStudyUrl = project.caseStudy ? `/projects/${project.slug}` : null;
  const repos = projectRepos(project);
  if (!caseStudyUrl && !repos.length) return null;
  return (
    <div className="relative z-10 flex flex-wrap items-center gap-2">
      {caseStudyUrl && (
        <Link to={caseStudyUrl} className="btn btn-secondary btn-sm group/btn" aria-label={`View case study: ${project.shortTitle}`}>
          View Case Study
          <ArrowRight size={14} className="transition-transform duration-300 group-hover/btn:translate-x-0.5" aria-hidden="true" />
        </Link>
      )}
      {repos.length > 0 && (
        <div className="flex flex-wrap items-center gap-1">
          {repos.map((repo) => (
            <a
              key={repo.url}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm border border-transparent text-fg-muted hover:border-line hover:bg-overlay/[0.04] hover:text-fg"
              aria-label={`${repo.label ? `${project.shortTitle} ${repo.label.toLowerCase()}` : `View ${project.shortTitle}`} on GitHub (opens in a new tab)`}
            >
              <GitHubIcon size={14} />
              {repo.label ?? 'View on GitHub'}
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

/** Makes the whole card clickable via the title link without nesting interactive elements. */
function TitleLink({ project, children }: { project: Project; children: ReactNode }) {
  if (!project.caseStudy) return <>{children}</>;
  return (
    <Link to={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:z-0 after:content-[''] focus-visible:outline-none">
      {children}
    </Link>
  );
}

export function ProjectCard({ project, variant = 'standard', headingLevel = 'h3' }: ProjectCardProps) {
  const Heading = headingLevel;
  const clickable = Boolean(project.caseStudy);
  const isFeature = variant === 'feature';
  const points = project.highlights ?? project.caseStudy?.built.slice(0, 5) ?? [];

  return (
    <article
      className={`card group relative flex w-full flex-col overflow-hidden ${
        clickable ? 'card-interactive has-[a:focus-visible]:border-accent/60' : ''
      } ${isFeature ? 'lg:grid lg:grid-cols-12' : ''}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className={`flex flex-1 flex-col gap-5 p-6 sm:p-7 ${isFeature ? 'lg:col-span-7 lg:p-9' : ''}`}>
        <Meta project={project} />
        <div>
          <Heading className={`font-semibold tracking-[-0.025em] text-fg ${isFeature ? 'text-[26px] sm:text-[30px]' : 'text-[22px]'}`}>
            <TitleLink project={project}>{project.shortTitle}</TitleLink>
          </Heading>
          <p className="mt-1.5 text-[14.5px] text-fg-subtle">{project.tagline}</p>
        </div>
        <p className="text-[14.5px] leading-[1.7] text-fg-muted">{project.description}</p>
        <div className="mt-auto flex flex-col gap-5 pt-1">
          <Tags tags={project.tags} />
          <Actions project={project} />
        </div>
      </div>

      {isFeature && points.length > 0 && (
        <div className="border-t border-line bg-overlay/[0.012] p-6 sm:p-7 lg:col-span-5 lg:border-t-0 lg:border-l lg:p-9">
          <p className="eyebrow">{project.caseStudy ? 'Key capabilities' : 'Highlights'}</p>
          <ul className="mt-5 grid gap-3">
            {points.map((point) => (
              <li key={point} className="flex gap-3 text-[14px] leading-relaxed text-fg-muted">
                <Check size={15} className="mt-[3px] shrink-0 text-accent" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}
