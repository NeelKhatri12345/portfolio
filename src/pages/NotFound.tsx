import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { notFoundMeta } from '../lib/seo';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function NotFound() {
  useDocumentMeta(notFoundMeta, { noindex: true });

  return (
    <section className="relative isolate flex min-h-[80vh] items-center overflow-hidden pt-24">
      <div aria-hidden="true" className="bg-grid mask-fade-b absolute inset-0 -z-10" />
      <div className="container-page text-center">
        <p className="font-mono text-[13px] text-accent">404 · route not found</p>
        <h1 className="mt-4 text-title font-semibold text-fg">This page doesn't exist.</h1>
        <p className="mx-auto mt-4 max-w-md text-fg-muted">The link may be outdated, or the address may have a typo.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn btn-primary">
            <ArrowLeft size={16} aria-hidden="true" />
            Back home
          </Link>
          <Link to="/projects" className="btn btn-secondary">
            View projects
          </Link>
        </div>
      </div>
    </section>
  );
}
