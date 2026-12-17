import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import { absoluteUrl, allRouteMeta, homeMeta, ogImagePath, personJsonLd, resumeMeta, type RouteMeta } from '../src/lib/seo.ts';
import { profile } from '../src/data/profile.ts';

const escapeAttr = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function setMeta(html: string, selector: RegExp, value: string) {
  return html.replace(selector, (_match, before: string) => `${before}${escapeAttr(value)}"`);
}

/** Rewrites the head tags of the HTML template for a given route. */
export function applyMeta(html: string, meta: RouteMeta) {
  const url = absoluteUrl(meta.path);
  let out = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(meta.title)}</title>`);
  out = setMeta(out, /(<meta name="description" content=")[^"]*"/, meta.description);
  out = setMeta(out, /(<link rel="canonical" href=")[^"]*"/, url);
  out = setMeta(out, /(<meta property="og:title" content=")[^"]*"/, meta.title);
  out = setMeta(out, /(<meta property="og:description" content=")[^"]*"/, meta.description);
  out = setMeta(out, /(<meta property="og:url" content=")[^"]*"/, url);
  out = setMeta(out, /(<meta property="og:image" content=")[^"]*"/, absoluteUrl(ogImagePath));
  out = setMeta(out, /(<meta name="twitter:title" content=")[^"]*"/, meta.title);
  out = setMeta(out, /(<meta name="twitter:description" content=")[^"]*"/, meta.description);
  out = setMeta(out, /(<meta name="twitter:image" content=")[^"]*"/, absoluteUrl(ogImagePath));
  return out;
}

function sitemap(routes: RouteMeta[]) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = routes
    .map((r) => `  <url>\n    <loc>${absoluteUrl(r.path)}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function seoPlugin({ resumeAvailable }: { resumeAvailable: boolean }): Plugin {
  let outDir = 'dist';
  let isBuild = false;

  return {
    name: 'portfolio-seo',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
      isBuild = config.command === 'build';
    },
    transformIndexHtml(html) {
      const jsonLd = JSON.stringify(personJsonLd()).replace(/</g, '\\u003c');
      return applyMeta(html, homeMeta)
        .replace(/(<meta property="og:site_name" content=")[^"]*"/, `$1${escapeAttr(profile.name)}"`)
        .replace('</head>', `    <script type="application/ld+json">${jsonLd}</script>\n  </head>`);
    },
    closeBundle() {
      if (!isBuild) return;
      const template = readFileSync(path.join(outDir, 'index.html'), 'utf8');
      const routes = [...allRouteMeta(), resumeMeta];

      // Cloudflare Pages serves `/projects/cloudnova` from `projects/cloudnova.html`,
      // giving crawlers route-specific metadata without trailing-slash redirects.
      for (const route of routes) {
        if (route.path === '/') continue;
        const file = path.join(outDir, `${route.path.slice(1)}.html`);
        mkdirSync(path.dirname(file), { recursive: true });
        writeFileSync(file, applyMeta(template, route));
      }

      // The resume page is listed for crawlers only once the PDF exists.
      writeFileSync(path.join(outDir, 'sitemap.xml'), sitemap(resumeAvailable ? routes : routes.filter((r) => r !== resumeMeta)));
    },
  };
}
