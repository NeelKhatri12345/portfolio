import type { ReactNode } from 'react';
import { Link, useParams } from 'react-router';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Info } from 'lucide-react';
import { caseStudies, categoryLabels, getProject, projectRepos } from '../data/projects';
import type { CaseStudy, Project } from '../data/types';
import { projectMeta } from '../lib/seo';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useActiveSection } from '../hooks/useActiveSection';
import { ArchitectureDiagram } from '../components/diagrams/ArchitectureDiagram';
import { GitHubIcon } from '../components/icons/BrandIcons';
import { Reveal } from '../components/ui/Reveal';
import NotFound from './NotFound';

interface TocItem {
  id: string;
  label: string;
}

function tocFor(project: Project, cs: CaseStudy): TocItem[] {
  return [
    { id: 'overview', label: 'Overview' },
    { id: 'problem', label: 'Problem' },
    { id: 'built', label: 'What I built' },
    { id: 'architecture', label: 'Architecture' },
    ...(cs.sections ?? []).map((s) => ({ id: s.id, label: s.title })),
    { id: 'stack', label: 'Technology stack' },
    cs.features.length ? { id: 'features', label: 'Key features' } : null,
    cs.challenges.length ? { id: 'challenges', label: 'Engineering challenges' } : null,
    cs.decisions.length ? { id: 'decisions', label: 'Technical decisions' } : null,
    cs.deployment.length ? { id: 'deployment', label: 'Deployment' } : null,
    projectRepos(project).length ? { id: 'source', label: 'Source code' } : null,
  ].filter((x): x is TocItem => Boolean(x));
}

function CaseSection({ id, index, title, children }: { id: string; index: number; title: string; children: ReactNode }) {
  return (
    <Reveal
      as="section"
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-24 border-t border-line pt-10 pb-14 first:border-t-0 first:pt-0"
    >
      <p className="font-mono text-[11px] tracking-[0.16em] text-accent">{String(index).padStart(2, '0')}</p>
      <h2 id={`${id}-title`} className="mt-2 text-[24px] font-semibold tracking-[-0.025em] text-fg sm:text-[28px]">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </Reveal>
  );
}

function BlockGrid({ items }: { items: { title: string; description: string }[] }) {
  return (
    <ul className="grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.title} className="bg-ink-900 p-5 sm:p-6">
          <h3 className="text-[15px] font-semibold text-fg">{item.title}</h3>
          <p className="mt-2 text-[14px] leading-relaxed text-fg-muted">{item.description}</p>
        </li>
      ))}
    </ul>
  );
}

function StepList({ items }: { items: { title: string; description: string }[] }) {
  return (
    <ol className="space-y-3">
      {items.map((item, i) => (
        <li key={item.title} className="card flex gap-5 p-5 sm:p-6">
          <span className="font-mono text-[12px] text-fg-faint">{String(i + 1).padStart(2, '0')}</span>
          <div>
            <h3 className="text-[15.5px] font-semibold text-fg">{item.title}</h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-fg-muted">{item.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  if (!project?.caseStudy) return <NotFound />;
  return <CaseStudyView key={project.slug} project={project} cs={project.caseStudy} />;
}

function CaseStudyView({ project, cs }: { project: Project; cs: CaseStudy }) {
  const meta = projectMeta(project.slug)!;
  useDocumentMeta(meta);

  const toc = tocFor(project, cs);
  const active = useActiveSection(toc.map((t) => t.id));
  const idx = caseStudies.findIndex((p) => p.slug === project.slug);
  const prev = caseStudies[(idx - 1 + caseStudies.length) % caseStudies.length];
  const next = caseStudies[(idx + 1) % caseStudies.length];
  const metaItems = [project.categories.map((c) => categoryLabels[c]).join(' · '), project.year, project.status].filter(Boolean);
  const repos = projectRepos(project);
  let n = 0;

  return (
    <article>
      {/* Header */}
      <header className="relative isolate overflow-hidden border-b border-line pt-28 pb-14 sm:pt-32 sm:pb-20">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="bg-grid mask-fade-b absolute inset-0" />
          <div className="absolute -top-40 right-0 h-[480px] w-[720px] rounded-full bg-[radial-gradient(closest-side,rgb(79_140_255/0.12),transparent)]" />
        </div>
        <div className="container-page">
          <nav aria-label="Breadcrumb" className="animate-fade-up">
            <ol className="flex items-center gap-2 font-mono text-[12px] text-fg-subtle">
              <li>
                <Link to="/" className="transition-colors hover:text-fg">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to="/projects" className="transition-colors hover:text-fg">
                  Projects
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-fg-muted">
                {project.shortTitle}
              </li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7 animate-fade-up [animation-delay:80ms]">
              {metaItems.length > 0 && <p className="eyebrow">{metaItems.join(' · ')}</p>}
              <h1 className="mt-4 text-[clamp(2.4rem,1.6rem+3vw,3.75rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-fg">
                {project.shortTitle}
              </h1>
              <p className="mt-3 text-[18px] tracking-[-0.01em] text-fg-muted sm:text-[20px]">{project.tagline}</p>
              <p className="mt-6 max-w-2xl text-[15.5px] leading-[1.75] text-fg-muted">{project.description}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {repos.map((repo, i) => (
                  <a
                    key={repo.url}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn ${i === 0 ? 'btn-primary' : 'btn-secondary'}`}
                    aria-label={`${repo.label ?? 'View on GitHub'} — GitHub (opens in a new tab)`}
                  >
                    <GitHubIcon size={16} />
                    {repo.label ?? 'View on GitHub'}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ))}
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                    Live site
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
                <a href="#architecture" className="btn btn-secondary">
                  Architecture
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
            <aside aria-label="Project summary" className="lg:col-span-4 lg:col-start-9 lg:self-end animate-fade-up [animation-delay:160ms]">
              <dl className="card divide-y divide-line overflow-hidden text-[14px]">
                {project.categories.length > 0 && (
                  <div className="flex items-baseline justify-between gap-4 px-5 py-4">
                    <dt className="font-mono text-[11px] tracking-wider text-fg-subtle uppercase">Category</dt>
                    <dd className="text-right text-fg">{project.categories.map((c) => categoryLabels[c]).join(' · ')}</dd>
                  </div>
                )}
                {project.year && (
                  <div className="flex items-baseline justify-between gap-4 px-5 py-4">
                    <dt className="font-mono text-[11px] tracking-wider text-fg-subtle uppercase">Year</dt>
                    <dd className="text-fg tabular-nums">{project.year}</dd>
                  </div>
                )}
                {repos.map((repo) => (
                  <div key={repo.url} className="flex items-baseline justify-between gap-4 px-5 py-4">
                    <dt className="shrink-0 font-mono text-[11px] tracking-wider text-fg-subtle uppercase">{repo.label ? repo.label.replace(' Code', '') : 'Repository'}</dt>
                    <dd className="min-w-0">
                      <a href={repo.url} target="_blank" rel="noopener noreferrer" className="link-underline block truncate text-fg">
                        {repos.length > 1 ? repo.url.replace(/^https:\/\/github\.com\/[^/]+\//, '') : repo.url.replace('https://github.com/', '')}
                      </a>
                    </dd>
                  </div>
                ))}
                <div className="px-5 py-4">
                  <dt className="font-mono text-[11px] tracking-wider text-fg-subtle uppercase">Key technologies</dt>
                  <dd className="mt-3 flex flex-wrap gap-1.5">
                    {project.tags.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="container-page grid gap-10 py-16 sm:py-20 xl:grid-cols-12">
        <aside className="hidden xl:col-span-3 xl:block">
          <nav aria-label="On this page" className="sticky top-24">
            <p className="eyebrow mb-4">On this page</p>
            <ol className="space-y-0.5 border-l border-line">
              {toc.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? 'location' : undefined}
                      className={`-ml-px block border-l py-1.5 pl-4 text-[13.5px] transition-colors ${
                        isActive ? 'border-accent text-fg' : 'border-transparent text-fg-subtle hover:text-fg-muted'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>
        </aside>

        <div className="min-w-0 xl:col-span-9">
          <CaseSection id="overview" index={++n} title="Overview">
            <p className="max-w-3xl text-[16px] leading-[1.8] text-fg-muted">{cs.overview}</p>
          </CaseSection>

          <CaseSection id="problem" index={++n} title="Problem statement">
            <p className="max-w-3xl text-[16px] leading-[1.8] text-fg-muted">{cs.problem}</p>
          </CaseSection>

          <CaseSection id="built" index={++n} title="What I built">
            <ul className="grid max-w-3xl gap-3">
              {cs.built.map((b) => (
                <li key={b} className="flex gap-3 text-[15px] leading-relaxed text-fg-muted">
                  <Check size={16} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
          </CaseSection>

          <CaseSection id="architecture" index={++n} title="Architecture">
            <ArchitectureDiagram diagram={cs.diagram} />
          </CaseSection>

          {cs.sections?.map((section) => (
            <CaseSection key={section.id} id={section.id} index={++n} title={section.title}>
              {section.intro && <p className="mb-6 max-w-3xl text-[15.5px] leading-[1.75] text-fg-muted">{section.intro}</p>}
              {section.layout === 'grid' ? <BlockGrid items={section.items} /> : <StepList items={section.items} />}
            </CaseSection>
          ))}

          <CaseSection id="stack" index={++n} title="Technology stack">
            <dl className="card divide-y divide-line overflow-hidden">
              {cs.stack.map((group) => (
                <div key={group.group} className="grid gap-3 px-5 py-4 sm:grid-cols-4 sm:px-6">
                  <dt className="font-mono text-[11.5px] tracking-wider text-fg-subtle uppercase sm:pt-1">{group.group}</dt>
                  <dd className="flex flex-wrap gap-1.5 sm:col-span-3">
                    {group.items.map((item) => (
                      <span key={item} className="tag text-[12px] text-fg">
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </CaseSection>

          {cs.features.length > 0 && (
            <CaseSection id="features" index={++n} title="Key features">
              <BlockGrid items={cs.features} />
            </CaseSection>
          )}

          {cs.challenges.length > 0 && (
            <CaseSection id="challenges" index={++n} title="Engineering challenges">
              <StepList items={cs.challenges} />
            </CaseSection>
          )}

          {cs.decisions.length > 0 && (
            <CaseSection id="decisions" index={++n} title="Technical decisions">
              <BlockGrid items={cs.decisions} />
            </CaseSection>
          )}

          {cs.deployment.length > 0 && (
            <CaseSection id="deployment" index={++n} title="Deployment">
              <ul className="grid max-w-3xl gap-3">
                {cs.deployment.map((d) => (
                  <li key={d} className="flex gap-3 text-[15px] leading-relaxed text-fg-muted">
                    <span className="mt-[10px] size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {d}
                  </li>
                ))}
              </ul>
              {cs.scopeNote && (
                <div className="mt-8 flex max-w-3xl gap-3 rounded-[var(--radius-md)] border border-line-strong bg-overlay/[0.02] p-4 sm:p-5">
                  <Info size={16} className="mt-0.5 shrink-0 text-accent-soft" aria-hidden="true" />
                  <p className="text-[14px] leading-relaxed text-fg-muted">
                    <span className="font-medium text-fg">Current scope. </span>
                    {cs.scopeNote}
                  </p>
                </div>
              )}
            </CaseSection>
          )}

          {repos.length > 0 && (
            <CaseSection id="source" index={++n} title="Source code">
              <ul className={`grid grid-cols-1 gap-3 ${repos.length > 1 ? 'md:grid-cols-2' : 'max-w-xl'}`}>
                {repos.map((repo) => (
                  <li key={repo.url}>
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card card-interactive group flex items-center gap-4 p-5"
                    >
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-line bg-overlay/[0.02] text-fg">
                        <GitHubIcon size={20} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15px] font-medium text-fg">{repo.label ?? 'GitHub repository'}</span>
                        <span className="block truncate font-mono text-[12px] text-fg-subtle">{repo.url.replace('https://', '')}</span>
                      </span>
                      <ArrowUpRight
                        size={16}
                        className="shrink-0 text-fg-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </CaseSection>
          )}
        </div>
      </div>

      {/* Project navigation */}
      <nav aria-label="More case studies" className="border-t border-line">
        <div className="container-page grid gap-4 py-12 sm:grid-cols-3 sm:items-center">
          <Link to={`/projects/${prev.slug}`} className="group flex flex-col gap-1 rounded-[var(--radius-md)] p-3 -m-3 transition-colors hover:bg-overlay/[0.02]">
            <span className="flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-fg-subtle uppercase">
              <ArrowLeft size={13} aria-hidden="true" className="transition-transform group-hover:-translate-x-0.5" /> Previous
            </span>
            <span className="text-[16px] font-medium text-fg">{prev.shortTitle}</span>
          </Link>
          <div className="order-last flex justify-center sm:order-none">
            <Link to="/projects" className="btn btn-secondary btn-sm">
              All projects
            </Link>
          </div>
          <Link
            to={`/projects/${next.slug}`}
            className="group flex flex-col items-end gap-1 rounded-[var(--radius-md)] p-3 -m-3 text-right transition-colors hover:bg-overlay/[0.02]"
          >
            <span className="flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-fg-subtle uppercase">
              Next <ArrowRight size={13} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
            </span>
            <span className="text-[16px] font-medium text-fg">{next.shortTitle}</span>
          </Link>
        </div>
      </nav>
    </article>
  );
}
