import { BrainCircuit, Cloud, Rocket, Workflow } from 'lucide-react';
import { profile } from '../../data/profile';
import { Reveal } from '../ui/Reveal';
import { Skills } from './Skills';

const highlightIcons = [Cloud, Rocket, Workflow, BrainCircuit];

export function About() {
  const { about } = profile;

  return (
    <div id="about" tabIndex={-1} className="scroll-mt-20 focus:outline-none">
      <section aria-labelledby="about-title" className="relative border-t border-line py-24 sm:py-32">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow flex items-center gap-3">
              <span className="text-accent">02</span>
              <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
              About
            </p>
            <h2 id="about-title" className="mt-4 text-title font-semibold text-fg">
              {about.heading}
            </h2>
            <div className="mt-7 space-y-5 text-[15.5px] leading-[1.75] text-fg-muted">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-12">
            <ul className="grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line sm:grid-cols-2">
              {about.highlights.map((h, i) => {
                const Icon = highlightIcons[i % highlightIcons.length];
                return (
                  <Reveal as="li" key={h.title} delay={i * 70} className="group bg-ink-900 p-6 transition-colors hover:bg-ink-850 sm:p-7">
                    <span className="flex size-9 items-center justify-center rounded-[var(--radius-sm)] border border-line bg-white/[0.02] text-accent-soft transition-colors group-hover:border-accent/40">
                      <Icon size={17} strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-[15px] font-semibold text-fg">{h.title}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-fg-muted">{h.description}</p>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <Skills />
    </div>
  );
}
