import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { projects } from '../../data/projects';
import { SectionHeading } from '../ui/SectionHeading';
import { ProjectCard } from '../projects/ProjectCard';
import { Reveal } from '../ui/Reveal';

export function FeaturedProjects() {
  const featured = projects.filter((p) => p.kind === 'featured');
  const [lead, ...others] = featured;
  const labs = projects.filter((p) => p.kind === 'lab');

  return (
    <section id="projects" aria-labelledby="projects-title" tabIndex={-1} className="scroll-mt-20 py-24 focus:outline-none sm:py-32">
      <div className="container-page">
        <SectionHeading
          index="01"
          label="Selected work"
          id="projects-title"
          title="Featured projects."
          description="Cloud platforms, AI-powered applications and deployment work — each with a case study covering the architecture, decisions and challenges."
          action={
            <Link to="/projects" className="btn btn-secondary btn-sm group">
              All projects
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          }
        />

        <div className="flex flex-col gap-5">
          {lead && (
            <Reveal>
              <ProjectCard project={lead} variant="feature" />
            </Reveal>
          )}
          <div className="grid gap-5 md:grid-cols-2">
            {others.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80} className="flex">
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
          {labs.map((p) => (
            <Reveal key={p.slug}>
              <ProjectCard project={p} variant="feature" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
