import { ArrowUpRight, Briefcase } from 'lucide-react';
import { experience } from '../../data/experience';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';

export function Experience() {
  if (!experience.length) return null;

  return (
    <section aria-labelledby="experience-title" className="border-t border-line py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading index="03" label="Experience" id="experience-title" title="Where I've worked." />

        <ol className="relative">
          {experience.map((item, i) => {
            const period = [item.period, item.year].filter(Boolean).join(', ');
            return (
              <Reveal as="li" key={`${item.company}-${i}`} delay={i * 80} className="grid gap-4 md:grid-cols-12 md:gap-10">
                <div className="flex items-center gap-3 md:col-span-3 md:block md:pt-7">
                  <p className="font-mono text-[12.5px] text-fg-muted">{period}</p>
                  <p className="font-mono text-[11px] tracking-wide text-fg-subtle uppercase md:mt-1.5">{item.type}</p>
                </div>

                <div className="card relative overflow-hidden p-6 sm:p-7 md:col-span-9">
                  <div aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-accent via-accent/30 to-transparent" />
                  <div className="flex items-start gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-line-strong bg-ink-800 text-[17px] font-semibold text-fg">
                      {item.company.charAt(0)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[19px] font-semibold tracking-[-0.015em] text-fg">
                        {item.url ? (
                          <a href={item.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-accent-soft">
                            {item.company}
                            <ArrowUpRight size={15} aria-hidden="true" />
                          </a>
                        ) : (
                          item.company
                        )}
                      </h3>
                      <p className="mt-1 flex flex-wrap items-center gap-x-2 text-[14px] text-fg-muted">
                        <Briefcase size={13} className="text-fg-subtle" aria-hidden="true" />
                        {item.role ?? item.type}
                        {item.location && <span className="text-fg-subtle">· {item.location}</span>}
                      </p>
                    </div>
                  </div>

                  {item.responsibilities.length > 0 && (
                    <ul className="mt-6 space-y-2.5 text-[14.5px] leading-relaxed text-fg-muted">
                      {item.responsibilities.map((r) => (
                        <li key={r} className="flex gap-3">
                          <span className="mt-[9px] size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.technologies.length > 0 && (
                    <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
                      {item.technologies.map((t) => (
                        <li key={t} className="tag">
                          {t}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
