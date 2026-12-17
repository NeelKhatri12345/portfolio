import type { ArchitectureDiagramData, DiagramNode } from '../../data/types';

function NodeBox({ node }: { node: DiagramNode }) {
  const tone = node.tone ?? 'default';
  const styles = {
    default: 'border-line-strong bg-ink-850',
    accent: 'border-accent/45 bg-accent/[0.07] shadow-[0_0_0_3px_rgb(79_140_255/0.05)]',
    muted: 'border-dashed border-line-strong bg-transparent',
  }[tone];

  return (
    <div className={`rounded-[var(--radius-md)] border px-3.5 py-3 ${styles}`}>
      <p className="text-[13.5px] leading-snug font-medium text-fg">{node.label}</p>
      {node.detail && <p className="mt-1 font-mono text-[11px] leading-snug text-fg-subtle">{node.detail}</p>}
    </div>
  );
}

function Connector() {
  return (
    <div aria-hidden="true" className="flex shrink-0 items-center justify-center py-1.5 lg:w-7 lg:py-0">
      <svg viewBox="0 0 12 28" className="h-7 w-3 lg:hidden" fill="none">
        <path d="M6 0 V24" className="stroke-line-strong" />
        <path d="M6 0 V24" className="flow-line stroke-accent" />
        <path d="M2 21 L6 26 L10 21" className="stroke-accent" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <svg viewBox="0 0 28 12" className="hidden h-3 w-7 lg:block" fill="none">
        <path d="M0 6 H24" className="stroke-line-strong" />
        <path d="M0 6 H24" className="flow-line stroke-accent" />
        <path d="M21 2 L26 6 L21 10" className="stroke-accent" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

/**
 * Data-driven architecture diagram. Stages flow left → right on large screens
 * and top → bottom on small screens; all text stays real, selectable HTML.
 */
export function ArchitectureDiagram({ diagram }: { diagram: ArchitectureDiagramData }) {
  return (
    <figure className="card relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(var(--grid-dot)_1px,transparent_1px)] [background-size:18px_18px]" />
      <div className="relative p-5 sm:p-7">
        <ol className="flex flex-col lg:flex-row lg:items-stretch" aria-label={diagram.title}>
          {diagram.stages.map((stage, i) => (
            <li key={stage.label} className="flex flex-col lg:min-w-0 lg:flex-1 lg:flex-row">
              {i > 0 && <Connector />}
              <div className="flex min-w-0 flex-1 flex-col">
                <p className="mb-3 flex gap-2 font-mono text-[10.5px] leading-[1.45] tracking-[0.12em] text-fg-subtle uppercase lg:min-h-[3em]">
                  <span className="text-accent">{String(i + 1).padStart(2, '0')}</span>
                  <span>{stage.label}</span>
                </p>
                <div className="flex flex-1 flex-col justify-center gap-2.5">
                  {stage.nodes.map((node) => (
                    <NodeBox key={node.label} node={node} />
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>

        {diagram.foundation && (
          <div className="mt-7 border-t border-dashed border-line-strong pt-5">
            <p className="mb-3 font-mono text-[10.5px] tracking-[0.12em] text-fg-subtle uppercase">{diagram.foundation.label}</p>
            <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
              {diagram.foundation.nodes.map((node) => (
                <li key={node.label}>
                  <NodeBox node={node} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      {diagram.caption && (
        <figcaption className="relative border-t border-line px-5 py-3 font-mono text-[11.5px] text-fg-subtle sm:px-7">{diagram.caption}</figcaption>
      )}
    </figure>
  );
}
