import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, FileDown, Mail } from 'lucide-react';
import { HeroIllustration } from './HeroIllustration';
import { GitHubIcon, LinkedInIcon } from '../icons/BrandIcons';
import { profile } from '../../data/profile';
import { certifications } from '../../data/certifications';
import { emailHref, resumeUrl } from '../../lib/site';
import { useSectionNavigation } from '../../hooks/useSectionNavigation';

/** Keeps hyphenated words (e.g. "Cloud-Native") from breaking across lines. */
function keepHyphenated(text: string) {
  return text.split(/(\S+-\S+)/).map((part, i) =>
    /\S+-\S+/.test(part) ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

export function Hero() {
  const goToSection = useSectionNavigation();
  const { hero } = profile;
  const [lead, ...rest] = hero.headline;
  const last = rest.pop();
  const featuredCert = certifications.find((c) => c.featured) ?? certifications[0];
  const otherCerts = certifications.filter((c) => c !== featuredCert);

  const socials = [
    profile.githubUrl && { label: 'GitHub', href: profile.githubUrl, icon: <GitHubIcon size={16} />, external: true },
    profile.linkedinUrl && { label: 'LinkedIn', href: profile.linkedinUrl, icon: <LinkedInIcon size={16} />, external: true },
    emailHref && { label: 'Email', href: emailHref, icon: <Mail size={16} strokeWidth={1.7} />, external: false },
  ].filter(Boolean) as { label: string; href: string; icon: ReactNode; external: boolean }[];

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 lg:pb-28">
      {/* Ambient background */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="bg-grid mask-fade-b absolute inset-0" />
        <div className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(79_140_255/0.13),transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" />
      </div>

      <div className="container-page grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3 animate-fade-up">
            <p className="eyebrow flex items-center gap-2.5">
              <span className="h-px w-6 bg-accent" aria-hidden="true" />
              {hero.eyebrow.join(' · ')}
            </p>
            {profile.openToWork && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-success/25 bg-success/10 px-2.5 py-0.5 text-[11.5px] text-success">
                <span className="size-1.5 rounded-full bg-success animate-pulse-dot" aria-hidden="true" />
                Open to work
              </span>
            )}
          </div>

          <h1
            id="hero-title"
            className="mt-7 text-[clamp(2.45rem,1.35rem+3.2vw,3.85rem)] leading-[1.04] font-semibold tracking-[-0.045em] text-fg animate-fade-up [animation-delay:80ms]"
          >
            {keepHyphenated(lead)} <span className="text-fg/75">{keepHyphenated(rest.join(' '))}</span>
            {last && <span className="text-gradient-accent block pb-1">{last}</span>}
          </h1>

          <p className="mt-7 max-w-[560px] text-[16.5px] leading-[1.7] text-fg-muted animate-fade-up [animation-delay:160ms]">
            {hero.summary}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3 animate-fade-up [animation-delay:240ms]">
            <a
              href="/#projects"
              onClick={(e) => {
                e.preventDefault();
                goToSection('projects');
              }}
              className="btn btn-primary group"
            >
              Explore My Work
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            {resumeUrl && (
              <a href={resumeUrl} download className="btn btn-secondary">
                <FileDown size={16} aria-hidden="true" />
                Download Resume
              </a>
            )}
            {socials.length > 0 && (
              <ul className="ml-1 flex items-center gap-1" aria-label="Profiles">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      aria-label={s.label}
                      title={s.label}
                      className="flex size-11 items-center justify-center rounded-[var(--radius-sm)] text-fg-muted transition-colors hover:bg-white/[0.04] hover:text-fg"
                      {...(s.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {s.icon}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {featuredCert && (
            <a
              href="/#certifications"
              onClick={(e) => {
                e.preventDefault();
                goToSection('certifications');
              }}
              className="group mt-12 flex max-w-[480px] items-center gap-4 rounded-[var(--radius-md)] border border-line bg-white/[0.015] p-3 pr-4 transition-colors hover:border-line-strong hover:bg-white/[0.03] animate-fade-up [animation-delay:320ms]"
            >
              <span className="flex -space-x-3">
                {[featuredCert, ...otherCerts].map((c) => (
                  <img key={c.code} src={c.badge.src} alt="" width={44} height={44} className="size-11 drop-shadow-[0_4px_10px_rgb(0_0_0/0.5)]" />
                ))}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13.5px] font-medium text-fg">{featuredCert.name}</span>
                <span className="mt-0.5 block font-mono text-[11px] text-fg-subtle">
                  {featuredCert.code}
                  {otherCerts.map((c) => ` · ${c.name.replace('AWS Certified ', '')} (${c.code})`).join('')}
                </span>
              </span>
              <ArrowUpRight
                size={16}
                className="shrink-0 text-fg-subtle transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                aria-hidden="true"
              />
            </a>
          )}
        </div>

        <div className="lg:col-span-5 animate-fade-up [animation-delay:200ms]">
          <HeroIllustration />
        </div>
      </div>
    </section>
  );
}
