import { skillGroups } from '../../data/skills';
import { SectionHeading } from '../ui/SectionHeading';
import { TechIcon } from '../icons/TechIcon';
import { Reveal } from '../ui/Reveal';

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" tabIndex={-1} className="border-t border-line py-24 focus:outline-none sm:py-32">
      <div className="container-page">
        <SectionHeading
          index="01"
          label="Technical skills"
          id="skills-title"
          title="Tools I work with."
          description="Grouped by area — the technologies I use to build, containerize and deploy my projects."
        />

        <Reveal className="card overflow-hidden">
          <ul className="divide-y divide-line">
            {skillGroups.map((group) => (
              <li key={group.title} className="grid gap-4 px-6 py-6 transition-colors hover:bg-overlay/[0.012] sm:px-8 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-4 lg:col-span-3">
                  <h3 className="text-[15px] font-semibold text-fg">{group.title}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-fg-subtle">{group.description}</p>
                </div>
                <ul className="flex flex-wrap content-start gap-2 md:col-span-8 lg:col-span-9" aria-label={`${group.title} skills`}>
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="group/skill inline-flex h-9 items-center gap-2 rounded-[var(--radius-sm)] border border-line bg-overlay/[0.02] px-3 text-[13.5px] text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
                    >
                      <TechIcon name={skill.icon} size={15} className="text-fg-subtle transition-colors group-hover/skill:text-accent-soft" />
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
