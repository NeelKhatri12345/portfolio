import { useMemo } from 'react';
import { useSearchParams } from 'react-router';
import { projects, categoryLabels } from '../data/projects';
import type { Project, ProjectCategory } from '../data/types';
import { projectsMeta } from '../lib/seo';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { ProjectCard } from '../components/projects/ProjectCard';
import { Reveal } from '../components/ui/Reveal';

type Filter = 'all' | ProjectCategory;

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  ...(Object.keys(categoryLabels) as ProjectCategory[]).map((id) => ({ id, label: categoryLabels[id] })),
];

const groups: { id: string; title: string; description: string; kind: Project['kind'] }[] = [
  {
    id: 'featured',
    title: 'Featured projects',
    description: 'In-depth builds with full case studies.',
    kind: 'featured',
  },
  {
    id: 'labs',
    title: 'DevOps & cloud engineering',
    description: 'Pipeline, container and deployment practice.',
    kind: 'lab',
  },
];

function isFilter(value: string | null): value is Filter {
  return filters.some((f) => f.id === value);
}

export default function Projects() {
  useDocumentMeta(projectsMeta);
  const [params, setParams] = useSearchParams();
  const raw = params.get('filter');
  const filter: Filter = isFilter(raw) ? raw : 'all';

  const visible = useMemo(() => (filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))), [filter]);
  const counts = useMemo(
    () => Object.fromEntries(filters.map((f) => [f.id, f.id === 'all' ? projects.length : projects.filter((p) => p.categories.includes(f.id as ProjectCategory)).length])),
    [],
  );

  const setFilter = (id: Filter) => {
    setParams(id === 'all' ? {} : { filter: id }, { replace: true });
  };

  return (
    <>
      <header className="relative isolate overflow-hidden border-b border-line pt-32 pb-14 sm:pt-40 sm:pb-16">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="bg-grid mask-fade-b absolute inset-0" />
          <div className="absolute -top-48 left-1/3 h-[460px] w-[760px] rounded-full bg-[radial-gradient(closest-side,rgb(79_140_255/0.12),transparent)]" />
        </div>
        <div className="container-page">
          <p className="eyebrow flex items-center gap-2.5 animate-fade-up">
            <span className="h-px w-6 bg-accent" aria-hidden="true" />
            Projects
          </p>
          <h1 className="mt-5 max-w-3xl text-[clamp(2.4rem,1.6rem+3vw,3.75rem)] leading-[1.03] font-semibold tracking-[-0.045em] text-fg animate-fade-up [animation-delay:80ms]">
            Things I've built and deployed.
          </h1>
          <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-fg-muted animate-fade-up [animation-delay:160ms]">
            Cloud platforms, AI-powered applications and deployment pipelines — each with a write-up of how it works and why it was built that way.
          </p>

          <div role="group" aria-label="Filter projects by category" className="mt-10 flex flex-wrap gap-2 animate-fade-up [animation-delay:240ms]">
            {filters.map((f) => {
              const active = f.id === filter;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f.id)}
                  className={`flex h-9 items-center gap-2 rounded-full border px-4 text-[13.5px] transition-colors ${
                    active ? 'border-fg bg-fg text-ink-950' : 'border-line-strong text-fg-muted hover:border-line-hover hover:text-fg'
                  }`}
                >
                  {f.label}
                  <span className={`font-mono text-[11px] ${active ? 'text-ink-950/60' : 'text-fg-subtle'}`}>{counts[f.id]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <div className="container-page py-16 sm:py-20" aria-live="polite">
        {visible.length === 0 && <p className="py-20 text-center text-fg-subtle">No projects in this category yet.</p>}

        {groups.map((group) => {
          // Wide projects lead their group; a card that is alone in its group also fills the row.
          const items = visible.filter((p) => p.kind === group.kind).sort((a, b) => Number(Boolean(b.wide)) - Number(Boolean(a.wide)));
          if (!items.length) return null;
          const isFeature = (p: Project) => Boolean(p.wide) || items.length === 1;
          const regular = items.filter((p) => !isFeature(p));
          // An unpaired last regular card stretches across the row but keeps the standard card layout.
          const lastUnpaired = regular.length % 2 === 1 ? regular[regular.length - 1] : null;
          return (
            <section key={group.id} aria-labelledby={`group-${group.id}`} className="mb-20 last:mb-0">
              <div className="mb-8 flex flex-col gap-1 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between">
                <h2 id={`group-${group.id}`} className="text-[22px] font-semibold tracking-[-0.02em] text-fg">
                  {group.title}
                </h2>
                <p className="text-[14px] text-fg-subtle">{group.description}</p>
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                {items.map((p, i) => {
                  const feature = isFeature(p);
                  return (
                    <Reveal key={`${filter}-${p.slug}`} delay={(i % 2) * 70} className={`flex ${feature || p === lastUnpaired ? 'md:col-span-2' : ''}`}>
                      <ProjectCard project={p} variant={feature ? 'feature' : 'standard'} />
                    </Reveal>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
