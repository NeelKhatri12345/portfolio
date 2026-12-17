import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowRight, ArrowUpRight, Award, FileDown, FileText, GraduationCap, Mail, MapPin } from 'lucide-react';
import { GitHubIcon, LinkedInIcon, Monogram } from '../icons/BrandIcons';
import { profile } from '../../data/profile';
import { education } from '../../data/education';
import { certifications } from '../../data/certifications';
import { getContactLinks, resumeUrl, type ContactLink } from '../../lib/site';
import { useSectionNavigation } from '../../hooks/useSectionNavigation';

const contactIcons: Record<ContactLink['id'], ReactNode> = {
  email: <Mail size={15} strokeWidth={1.7} />,
  github: <GitHubIcon size={15} />,
  linkedin: <LinkedInIcon size={15} />,
  resume: <FileDown size={15} strokeWidth={1.7} />,
};

function ProfileAvatar() {
  return (
    <div className="relative shrink-0">
      <div
        aria-hidden="true"
        className="absolute -inset-3 rounded-[22px] bg-[radial-gradient(closest-side,rgb(79_140_255/0.22),transparent)]"
      />
      <Monogram size={84} className="relative size-[68px] sm:size-[84px]" />
    </div>
  );
}

/** The homepage profile: identity, introduction and connect links in one section ("About" points here). */
export function ProfileIntro() {
  const goToSection = useSectionNavigation();
  const degree = education.find((e) => e.current);
  const titleParts = profile.title.split('|').map((s) => s.trim());
  const links = getContactLinks();
  const sortedCerts = [...certifications].sort((a, b) => Number(b.featured) - Number(a.featured));

  return (
    <section id="top" aria-labelledby="profile-name" className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="bg-grid mask-fade-b absolute inset-0" />
        <div className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(79_140_255/0.12),transparent)]" />
      </div>

      <div id="about" tabIndex={-1} className="container-page grid gap-14 focus:outline-none lg:grid-cols-12 lg:items-start lg:gap-x-10 lg:gap-y-14">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-5 sm:gap-6 animate-fade-up">
            <ProfileAvatar />
            <div className="min-w-0">
              <h1 id="profile-name" className="text-[clamp(2.25rem,1.5rem+2.6vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-fg">
                {profile.name}
              </h1>
              <p className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[15px] font-medium text-fg-muted sm:text-[16.5px]">
                {titleParts.map((part, i) => (
                  <span key={part} className="flex items-center gap-2.5">
                    {i > 0 && <span className="h-3.5 w-px bg-accent/60" aria-hidden="true" />}
                    {part}
                  </span>
                ))}
              </p>
            </div>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-fg-muted animate-fade-up [animation-delay:80ms]">
            <li className="flex items-center gap-2">
              <GraduationCap size={16} strokeWidth={1.7} className="text-accent-soft" aria-hidden="true" />
              {profile.academic}
            </li>
            {profile.location && (
              <li className="flex items-center gap-2">
                <MapPin size={15} strokeWidth={1.7} className="text-accent-soft" aria-hidden="true" />
                {profile.location}
              </li>
            )}
          </ul>

          <div className="mt-7 max-w-[620px] space-y-4 text-[15.5px] leading-[1.7] text-fg-muted animate-fade-up [animation-delay:160ms] sm:text-[16px]">
            {profile.about.map((p, i) => (
              <p key={p} className={i === 0 ? 'text-[16.5px] text-fg/85 sm:text-[17px]' : undefined}>
                {p}
              </p>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3 animate-fade-up [animation-delay:240ms]">
            <Link to="/projects" className="btn btn-primary group">
              View Projects
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            {resumeUrl && (
              <>
                <Link to="/resume" className="btn btn-secondary">
                  <FileText size={16} aria-hidden="true" />
                  View Resume
                </Link>
                <a href={resumeUrl} download={resumeUrl.split('/').pop()} className="btn btn-secondary">
                  <FileDown size={16} aria-hidden="true" />
                  Download Resume
                </a>
              </>
            )}
            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                goToSection('contact');
              }}
              className="btn btn-secondary"
            >
              Get in Touch
            </a>
          </div>
        </div>

        <aside aria-label="Profile summary" className="lg:col-span-5 animate-fade-up [animation-delay:200ms]">
          <dl className="card divide-y divide-line overflow-hidden">
            <div className="p-5 sm:p-6">
              <dt className="eyebrow">Focus</dt>
              <dd className="mt-3 flex flex-wrap gap-1.5">
                {['Cloud Computing', 'DevOps', 'AWS', 'AI/ML'].map((f) => (
                  <span key={f} className="tag text-[12px] text-fg">
                    {f}
                  </span>
                ))}
              </dd>
            </div>

            {degree && (
              <div className="p-5 sm:p-6">
                <dt className="eyebrow">Education</dt>
                <dd className="mt-3 flex items-end justify-between gap-4">
                  <span className="min-w-0">
                    <span className="block text-[14.5px] font-medium text-fg">{degree.institution}</span>
                    <span className="mt-0.5 block text-[13px] leading-relaxed text-fg-muted">B.Tech · {profile.academic}</span>
                  </span>
                  {degree.score && (
                    <span className="shrink-0 text-right">
                      <span className="text-gradient-accent block text-[24px] leading-none font-semibold tracking-[-0.03em] tabular-nums">
                        {degree.score.value}
                      </span>
                      <span className="mt-1 block font-mono text-[10.5px] tracking-wider text-fg-subtle uppercase">CGPA</span>
                    </span>
                  )}
                </dd>
              </div>
            )}

            {links.length > 0 && (
              <div id="connect">
                <dt className="eyebrow px-5 pt-5 sm:px-6 sm:pt-6">Connect</dt>
                <dd>
                  <ul className="px-2 pt-2 pb-3 sm:px-3 sm:pb-4">
                    {links.map((link) => (
                      <li key={link.id}>
                        <a
                          href={link.href}
                          className="group flex items-center gap-3 rounded-[var(--radius-sm)] px-3 py-2.5 transition-colors hover:bg-overlay/[0.03]"
                          {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                          {...(link.id === 'resume' ? { download: '' } : {})}
                          aria-label={`${link.label}: ${link.value}${link.external ? ' (opens in a new tab)' : ''}`}
                        >
                          <span className="flex size-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-line bg-overlay/[0.02] text-fg-muted transition-colors group-hover:border-accent/40 group-hover:text-accent-soft">
                            {contactIcons[link.id]}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-[13.5px] font-medium text-fg">{link.label}</span>
                            <span className="block truncate font-mono text-[11.5px] text-fg-subtle transition-colors group-hover:text-fg-muted">
                              {link.value}
                            </span>
                          </span>
                          <ArrowUpRight
                            size={15}
                            className="shrink-0 text-fg-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}
          </dl>
        </aside>

        {sortedCerts.length > 0 && (
          <div className="flex flex-col gap-4 border-t border-line pt-6 animate-fade-up [animation-delay:280ms] lg:col-span-12 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-3.5 md:items-center">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[#ff9900]/30 bg-[#ff9900]/[0.08] text-[#ffb547] light:text-[#b45309]">
                <Award size={17} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <p className="flex flex-col gap-1.5 text-[14px] font-medium text-fg md:flex-row md:flex-wrap md:items-center md:gap-x-3">
                {sortedCerts.map((c, i) => (
                  <span key={c.code} className="flex items-center gap-3">
                    {i > 0 && <span className="hidden h-3.5 w-px bg-line-strong md:block" aria-hidden="true" />}
                    {c.verifyUrl ? (
                      <a
                        href={c.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline"
                        aria-label={`${c.name} — verify on Credly (opens in a new tab)`}
                      >
                        {c.name}
                      </a>
                    ) : (
                      c.name
                    )}
                  </span>
                ))}
              </p>
            </div>
            <Link
              to="/certifications"
              className="group flex shrink-0 items-center gap-1.5 pl-[50px] text-[13px] text-fg-muted transition-colors hover:text-fg lg:pl-0"
            >
              View certifications
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
