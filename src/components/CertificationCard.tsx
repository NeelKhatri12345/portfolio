import { ArrowUpRight } from 'lucide-react';
import type { Certification } from '../data/types';

export function CertificationCard({ cert }: { cert: Certification }) {
  const featured = cert.featured;
  return (
    <article
      className={`card relative flex h-full flex-col overflow-hidden ${featured ? 'border-accent/25' : ''}`}
      aria-labelledby={`cert-${cert.code}`}
    >
      {featured && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-16 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(79_140_255/0.18),transparent)]"
        />
      )}
      <div className={`relative flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:p-8 ${featured ? 'sm:gap-8' : ''}`}>
        <img
          src={cert.badge.src}
          alt={cert.badge.alt}
          width={340}
          height={340}
          decoding="async"
          className={`shrink-0 drop-shadow-[0_12px_24px_var(--color-shadow)] ${featured ? 'size-32 sm:size-40' : 'size-24 sm:size-28'}`}
        />
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-[4px] border px-2 py-0.5 font-mono text-[10.5px] tracking-wider uppercase ${
                featured ? 'border-accent/35 bg-accent-faint text-accent-soft' : 'border-line-strong text-fg-muted'
              }`}
            >
              {cert.level}
            </span>
            <span className="font-mono text-[11.5px] text-fg-subtle">{cert.code}</span>
          </p>
          <h2 id={`cert-${cert.code}`} className={`mt-3 font-semibold tracking-[-0.02em] text-fg ${featured ? 'text-[22px] sm:text-[26px]' : 'text-[19px]'}`}>
            {cert.name}
          </h2>
          <p className="mt-1.5 text-[13.5px] text-fg-muted">{cert.issuer}</p>
        </div>
      </div>

      <dl className="relative mt-auto grid grid-cols-2 border-t border-line">
        <div className="px-6 py-4 sm:px-8">
          <dt className="font-mono text-[10.5px] tracking-wider text-fg-subtle uppercase">Issued</dt>
          <dd className="mt-1 font-mono text-[14px] text-fg">{cert.issued}</dd>
        </div>
        {cert.expires && (
          <div className="border-l border-line px-6 py-4 sm:px-8">
            <dt className="font-mono text-[10.5px] tracking-wider text-fg-subtle uppercase">Expires</dt>
            <dd className="mt-1 font-mono text-[14px] text-fg">{cert.expires}</dd>
          </div>
        )}
      </dl>

      {cert.verifyUrl && (
        <div className="relative border-t border-line px-6 py-4 sm:px-8">
          <a
            href={cert.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn btn-sm group ${featured ? 'btn-primary' : 'btn-secondary'}`}
            aria-label={`Verify ${cert.name} credential on Credly (opens in a new tab)`}
          >
            Verify Credential
            <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </div>
      )}
    </article>
  );
}
