import { exploring } from '../../data/exploring';
import { SectionHeading } from '../ui/SectionHeading';
import { TechIcon } from '../icons/TechIcon';
import { Reveal } from '../ui/Reveal';

export function Exploring() {
  if (!exploring.length) return null;

  return (
    <section id="exploring" aria-labelledby="exploring-title" className="scroll-mt-20 border-t border-line py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          index="04"
          label="Learning"
          id="exploring-title"
          title="Currently Exploring"
          description="Areas I'm actively learning and practicing right now — a direction of growth rather than a list of professional experience."
        />
        <ul className="grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {exploring.map((item, i) => (
            <Reveal as="li" key={item.title} delay={(i % 3) * 60} className="group flex gap-4 bg-ink-900 p-6 transition-colors hover:bg-ink-850">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-dashed border-line-strong text-fg-subtle transition-colors group-hover:border-accent/50 group-hover:text-accent-soft">
                <TechIcon name={item.icon} size={16} />
              </span>
              <div>
                <h3 className="text-[15px] font-medium text-fg">{item.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-fg-muted">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
