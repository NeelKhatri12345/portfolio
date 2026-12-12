import { certifications } from '../data/certifications';
import { certificationsMeta } from '../lib/seo';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { CertificationCard } from '../components/CertificationCard';
import { Reveal } from '../components/ui/Reveal';

export default function Certifications() {
  useDocumentMeta(certificationsMeta);
  const sorted = [...certifications].sort((a, b) => Number(b.featured) - Number(a.featured));

  return (
    <>
      <header className="relative isolate overflow-hidden border-b border-line pt-32 pb-14 sm:pt-40 sm:pb-16">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="bg-grid mask-fade-b absolute inset-0" />
          <div className="absolute -top-48 left-1/3 h-[460px] w-[760px] rounded-full bg-[radial-gradient(closest-side,rgb(79_140_255/0.12),transparent)]" />
        </div>
        <div className="container-page">
          <p className="eyebrow flex items-center gap-2.5 animate-fade-up">
            <span className="h-px w-6 bg-accent" aria-hidden="true" />
            Certifications
          </p>
          <h1 className="mt-5 max-w-3xl text-[clamp(2.4rem,1.6rem+3vw,3.75rem)] leading-[1.03] font-semibold tracking-[-0.045em] text-fg animate-fade-up [animation-delay:80ms]">
            AWS certified.
          </h1>
          <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-fg-muted animate-fade-up [animation-delay:160ms]">
            Validated knowledge of AWS cloud fundamentals and of designing secure, resilient, high-performing and cost-optimized architectures on AWS.
          </p>
        </div>
      </header>

      <div className="container-page py-16 sm:py-20">
        <div className="grid gap-5 lg:grid-cols-12">
          {sorted.map((cert, i) => (
            <Reveal key={cert.code} delay={i * 80} className={cert.featured ? 'lg:col-span-7' : 'lg:col-span-5'}>
              <CertificationCard cert={cert} />
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
