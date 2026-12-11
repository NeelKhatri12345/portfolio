import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  index?: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  id?: string;
  action?: ReactNode;
}

export function SectionHeading({ index, label, title, description, id, action }: SectionHeadingProps) {
  return (
    <Reveal className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="eyebrow flex items-center gap-3">
          {index && <span className="text-accent">{index}</span>}
          {index && <span className="h-px w-6 bg-line-strong" aria-hidden="true" />}
          <span>{label}</span>
        </p>
        <h2 id={id} className="mt-4 text-title font-semibold text-fg">
          {title}
        </h2>
        {description && <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-fg-muted">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  );
}
