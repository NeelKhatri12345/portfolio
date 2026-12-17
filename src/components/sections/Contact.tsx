import type { ReactNode } from 'react';
import { ArrowUpRight, FileDown, Mail } from 'lucide-react';
import { profile } from '../../data/profile';
import { getContactLinks, type ContactLink } from '../../lib/site';
import { GitHubIcon, LinkedInIcon } from '../icons/BrandIcons';
import { Reveal } from '../ui/Reveal';

const icons: Record<ContactLink['id'], ReactNode> = {
  email: <Mail size={18} strokeWidth={1.6} />,
  github: <GitHubIcon size={18} />,
  linkedin: <LinkedInIcon size={18} />,
  resume: <FileDown size={18} strokeWidth={1.6} />,
};

export function Contact() {
  const links = getContactLinks();

  return (
    <section id="contact" aria-labelledby="contact-title" tabIndex={-1} className="relative isolate overflow-hidden border-t border-line py-28 focus:outline-none sm:py-36">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_100%,#000_30%,transparent_100%)]" />
        <div className="absolute -bottom-48 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(79_140_255/0.14),transparent)]" />
      </div>

      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow flex items-center justify-center gap-3">
            <span className="text-accent">04</span>
            <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
            Contact
          </p>
          <h2 id="contact-title" className="mt-5 text-[clamp(2.25rem,1.4rem+3.4vw,4rem)] leading-[1.04] font-semibold tracking-[-0.045em] text-fg">
            {profile.contact.heading}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[16px] leading-relaxed text-fg-muted">{profile.contact.text}</p>
        </Reveal>

        {links.length > 0 && (
          <Reveal delay={100}>
            <ul
              className={`mx-auto mt-14 grid gap-3 ${
                links.length === 1 ? 'max-w-sm' : links.length === 3 ? 'max-w-4xl md:grid-cols-3' : 'max-w-3xl sm:grid-cols-2'
              }`}
            >
              {links.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="card card-interactive group flex items-center gap-4 p-4 pr-5"
                    {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    {...(link.id === 'resume' ? { download: '' } : {})}
                    aria-label={`${link.label}: ${link.value}${link.external ? ' (opens in a new tab)' : ''}`}
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-line bg-overlay/[0.02] text-fg-muted transition-colors group-hover:border-accent/40 group-hover:text-accent-soft">
                      {icons[link.id]}
                    </span>
                    <span className="min-w-0 flex-1 text-left">
                      <span className="block text-[14.5px] font-medium text-fg">{link.label}</span>
                      <span className="block truncate font-mono text-[12px] text-fg-subtle">{link.value}</span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="shrink-0 text-fg-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  );
}
