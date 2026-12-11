import { useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, Copy } from 'lucide-react';
import type { Certification } from '../../data/types';
import { certifications } from '../../data/certifications';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  if (typeof navigator === 'undefined' || !navigator.clipboard) return null;

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        } catch {
          /* clipboard permission denied — the ID remains selectable */
        }
      }}
      className="flex size-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] text-fg-subtle transition-colors hover:bg-white/[0.05] hover:text-fg"
      aria-label={copied ? 'Copied' : label}
      title={copied ? 'Copied' : 'Copy'}
    >
      {copied ? <Check size={14} className="text-success" /> : <Copy size={14} />}
      <span className="sr-only" aria-live="polite">
        {copied ? 'Copied to clipboard' : ''}
      </span>
    </button>
  );
}

function CertificationCard({ cert }: { cert: Certification }) {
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
          loading="lazy"
          decoding="async"
          className={`shrink-0 drop-shadow-[0_12px_24px_rgb(0_0_0/0.55)] ${featured ? 'size-32 sm:size-36' : 'size-24 sm:size-28'}`}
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
          <h3 id={`cert-${cert.code}`} className={`mt-3 font-semibold tracking-[-0.02em] text-fg ${featured ? 'text-[22px] sm:text-[24px]' : 'text-[19px]'}`}>
            {cert.name}
          </h3>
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

      <div className="relative border-t border-line">
        <details className="group/details">
          <summary className="flex cursor-pointer list-none items-center justify-between px-6 py-3.5 text-[13px] text-fg-muted transition-colors hover:text-fg sm:px-8 [&::-webkit-details-marker]:hidden">
            Credential details
            <ChevronDown size={15} className="transition-transform duration-300 group-open/details:rotate-180" aria-hidden="true" />
          </summary>
          <div className="px-6 pb-5 sm:px-8">
            <p className="font-mono text-[10.5px] tracking-wider text-fg-subtle uppercase">Credential ID</p>
            <div className="mt-1.5 flex items-center gap-2 rounded-[var(--radius-sm)] border border-line bg-ink-950/60 py-1 pr-1 pl-3">
              <code className="min-w-0 flex-1 truncate font-mono text-[12.5px] text-fg-muted select-all">{cert.credentialId}</code>
              <CopyButton value={cert.credentialId} label={`Copy credential ID for ${cert.name}`} />
            </div>
            {cert.verifyUrl && (
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm mt-4"
                aria-label={`Verify ${cert.name} credential (opens in a new tab)`}
              >
                Verify Credential
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        </details>
      </div>
    </article>
  );
}

export function Certifications() {
  if (!certifications.length) return null;
  const sorted = [...certifications].sort((a, b) => Number(b.featured) - Number(a.featured));

  return (
    <section id="certifications" aria-labelledby="certifications-title" className="scroll-mt-20 pb-24 sm:pb-32">
      <div className="container-page">
        <SectionHeading
          label="Certifications"
          id="certifications-title"
          title="AWS certified."
          description="Validated knowledge of AWS cloud fundamentals and of designing secure, resilient, high-performing and cost-optimized architectures on AWS."
        />
        <div className="grid gap-5 lg:grid-cols-12">
          {sorted.map((cert, i) => (
            <Reveal key={cert.code} delay={i * 80} className={cert.featured ? 'lg:col-span-7' : 'lg:col-span-5'}>
              <CertificationCard cert={cert} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
