import { GraduationCap } from 'lucide-react';
import { education } from '../../data/education';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';

export function Education() {
  if (!education.length) return null;

  return (
    <section id="education" aria-labelledby="education-title" tabIndex={-1} className="border-t border-line py-24 focus:outline-none sm:py-32">
      <div className="container-page">
        <SectionHeading index="02" label="Education" id="education-title" title="Academic background." />

        <ol className="grid gap-5 lg:grid-cols-12">
          {education.map((item, i) => {
            const primary = item.current;
            return (
              <Reveal as="li" key={item.institution} delay={i * 80} className={primary ? 'lg:col-span-7' : 'lg:col-span-5'}>
                <article className="card flex h-full flex-col p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <p className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-fg-subtle uppercase">
                      <GraduationCap size={14} className={primary ? 'text-accent' : ''} aria-hidden="true" />
                      {item.level}
                    </p>
                    {item.current && (
                      <span className="flex items-center gap-1.5 rounded-full border border-line-strong px-2.5 py-0.5 text-[11.5px] text-fg-muted">
                        <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                        Currently pursuing
                      </span>
                    )}
                    {item.period && <span className="font-mono text-[12px] text-fg-subtle">{item.period}</span>}
                  </div>

                  <h3 className={`mt-6 font-semibold tracking-[-0.02em] text-fg ${primary ? 'text-[23px]' : 'text-[19px]'}`}>{item.institution}</h3>
                  <p className="mt-2 text-[14.5px] text-fg">{item.qualification}</p>
                  <p className="mt-1 text-[14px] leading-relaxed text-fg-muted">{item.specialization}</p>

                  {item.score && (
                    <div className="mt-auto pt-8">
                      <div className="flex items-end justify-between gap-4 border-t border-line pt-5">
                        <p className="font-mono text-[11px] tracking-wider text-fg-subtle uppercase">{item.score.label}</p>
                        <p className="flex items-baseline gap-1.5">
                          <span className={`font-semibold tracking-[-0.03em] tabular-nums ${primary ? 'text-gradient-accent text-[40px] leading-none' : 'text-[30px] leading-none text-fg'}`}>
                            {item.score.value}
                          </span>
                          {item.score.caption && <span className="text-[13px] text-fg-subtle">{item.score.caption}</span>}
                        </p>
                      </div>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
