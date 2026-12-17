import { Link } from 'react-router';
import { ArrowRight, ArrowUpRight, FileDown, FileText } from 'lucide-react';
import { resumeMeta } from '../lib/seo';
import { emailHref, resumeUrl } from '../lib/site';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

function ResumeActions({ url, className = '' }: { url: string; className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <a href={url} download={url.split('/').pop()} className="btn btn-primary">
        <FileDown size={16} aria-hidden="true" />
        Download Resume
      </a>
      <a href={url} target="_blank" rel="noopener" className="btn btn-secondary group" aria-label="Open resume PDF in a new tab">
        Open in New Tab
        <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
      </a>
    </div>
  );
}

/** Shown where the browser cannot display PDFs inline (e.g. most Android browsers). */
function ViewerFallback({ url }: { url: string }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-5 px-6 py-14 text-center">
      <span className="flex size-12 items-center justify-center rounded-[var(--radius-md)] border border-line bg-overlay/[0.02] text-accent-soft">
        <FileText size={20} strokeWidth={1.7} aria-hidden="true" />
      </span>
      <div>
        <p className="text-[16px] font-medium text-fg">This browser can't display the PDF here.</p>
        <p className="mt-1.5 text-[14px] text-fg-muted">Open it in a new tab or download a copy instead.</p>
      </div>
      <ResumeActions url={url} className="justify-center" />
    </div>
  );
}

export default function Resume() {
  useDocumentMeta(resumeMeta, { noindex: !resumeUrl });
  const canEmbed = typeof navigator === 'undefined' || navigator.pdfViewerEnabled !== false;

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
            Resume
          </p>
          <h1 className="mt-5 max-w-3xl text-[clamp(2.4rem,1.6rem+3vw,3.75rem)] leading-[1.03] font-semibold tracking-[-0.045em] text-fg animate-fade-up [animation-delay:80ms]">
            My Resume
          </h1>
          <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-fg-muted animate-fade-up [animation-delay:160ms]">
            My education, AWS certifications, projects and technical skills in one document. View it below, open it in a new tab or download a PDF copy.
          </p>
          {resumeUrl && <ResumeActions url={resumeUrl} className="mt-9 animate-fade-up [animation-delay:240ms]" />}
        </div>
      </header>

      <div className="container-page py-16 sm:py-20">
        {resumeUrl ? (
          <div className="card overflow-hidden animate-fade-up [animation-delay:280ms]">
            {canEmbed ? (
              <object data={`${resumeUrl}#view=FitH`} type="application/pdf" aria-label="Resume of Neel Khatri (PDF)" className="block h-[min(85vh,1100px)] min-h-[520px] w-full">
                <ViewerFallback url={resumeUrl} />
              </object>
            ) : (
              <ViewerFallback url={resumeUrl} />
            )}
          </div>
        ) : (
          <div className="card flex flex-col items-start gap-5 p-6 sm:p-8">
            <p className="text-[16px] font-medium text-fg">The resume isn't available here right now.</p>
            <p className="-mt-2 max-w-xl text-[14.5px] leading-relaxed text-fg-muted">
              In the meantime, my projects and certifications cover my recent work{emailHref ? ', and you can reach me by email' : ''}.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/projects" className="btn btn-secondary group">
                View Projects
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              {emailHref && (
                <a href={emailHref} className="btn btn-secondary">
                  Email me
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
