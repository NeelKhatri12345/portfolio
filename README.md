# neelkhatri.com

Personal engineering portfolio of **Neel Khatri** — Cloud & DevOps Engineer | AWS | AI/ML.

Built with React, TypeScript, Vite, Tailwind CSS 4 and React Router. Fully static: no backend, no database, no API keys, no third-party scripts.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
```

Requires Node.js 20 or newer.

## Updating content

All content lives in `src/data/` — components never contain portfolio text.

| File | What it controls |
| --- | --- |
| `profile.ts` | Name, title, academic line, about-me paragraphs, structured-data summary, location, **email**, **GitHub**, **LinkedIn**, resume path |
| `projects.ts` | Every project: descriptions, tags, status, year, repository URL, case-study content and architecture diagrams |
| `skills.ts` | Technical skill groups |
| `certifications.ts` | AWS certifications shown on `/certifications`; `verifyUrl` (Credly) drives the **Verify Credential** button |
| `education.ts` | Education entries |
| `exploring.ts` | "Currently Exploring" topics |

Rules the UI follows:

- Any field that is `null`, an empty string or an empty array is **hidden** — nothing broken or placeholder-like is ever rendered.
- **Email / LinkedIn:** set `email` and `linkedinUrl` in `profile.ts`. They then appear in the profile's Connect list, the Contact section, footer, command palette and structured data automatically.
- **Resume:** place your PDF at `public/resume/Neel_Khatri_Resume.pdf` (or change `resumePath`). The hero View/Download Resume buttons, the Resume nav link, the command palette entry and the `/resume` viewer only activate when that file exists at build time.- **Themes:** dark is the default; the navbar toggle switches to light and remembers the choice. Colors are tokens in `src/styles/index.css` — the light palette lives under `:root[data-theme='light']`.
- **Project status / year:** keep them `null` unless verified.
- **Repository links:** a project's **View on GitHub** buttons appear whenever `repoUrl` is set. For projects split across several repositories, use `repos` (a list of `{ label, url }`) instead — each gets its own labelled button. Repositories must be public for visitors to open them.
- **Extra case-study sections:** `caseStudy.sections` adds project-specific sections (e.g. module structure, pipeline, security) after the architecture diagram, as a grid or numbered steps.
- **Projects** live only on `/projects`; the homepage is a personal introduction and never lists project cards.

Case-study narratives (challenges, decisions) in `projects.ts` are marked `REVIEW` — adjust the wording so it matches exactly what you implemented.

## Project structure

```
src/
  components/
    command/      Command palette (Ctrl/⌘ + K)
    diagrams/     Data-driven, responsive architecture diagrams
    icons/        Brand + technology icons
    projects/     Reusable, text-focused ProjectCard
    sections/     Homepage sections (ProfileIntro with About & Connect, Skills, Education, …)
    ui/           Small primitives (Reveal, SectionHeading, Kbd, …)
  data/           ← all portfolio content + types
  hooks/          Active section, scroll state, document metadata, navigation
  layouts/        Root layout (navbar, footer, scroll handling)
  lib/            SEO metadata, navigation config, link helpers
  pages/          Home, Projects, ProjectDetail, Certifications, NotFound
  styles/         Tailwind theme (design tokens) and base styles
scripts/
  seo-plugin.ts   Build step: per-route HTML heads, sitemap.xml, Person JSON-LD
  og-template.html  Source for og-image.png and PNG icons
public/           Static files (badges, favicons, robots.txt, _headers)
```

## SEO

- Each route gets its own `<title>`, description, canonical URL, Open Graph and Twitter tags — both on client-side navigation and in the static HTML generated at build time (`dist/projects.html`, `dist/projects/<slug>.html`), so crawlers and link previews see the right metadata without running JavaScript.
- `sitemap.xml` is generated from the project data on every build; `robots.txt` points to it.
- Person structured data (JSON-LD) is injected from `profile.ts`.
- Unknown routes render a 404 page marked `noindex`.

## Deploying to Cloudflare Pages

The site builds to static files in `dist/`. No Cloudflare Functions are needed.

1. **Push the project to GitHub.**
   ```bash
   git add .
   git commit -m "Portfolio"
   git remote add origin https://github.com/NeelKhatri12345/<repo-name>.git
   git push -u origin main
   ```
2. Open the **Cloudflare Dashboard**.
3. Go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
4. Select the GitHub repository and create a Pages project.
5. Configure the build:
   - Framework preset: **Vite** (or None)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variable (optional): `NODE_VERSION` = `22`
6. Click **Save and Deploy**. Every push to `main` redeploys automatically; other branches get preview URLs.
7. In the Pages project, open **Custom domains** → **Set up a custom domain** → enter `neelkhatri.com`. Because the domain is already on Cloudflare, it will offer to add the required record — review it before confirming.
8. Optionally add `www.neelkhatri.com` as a second custom domain, then redirect it to the canonical apex domain with a **Bulk Redirect** (Account → Bulk Redirects): source `www.neelkhatri.com`, target `https://neelkhatri.com`, status `301`, with *Preserve path suffix* and *Include subdomains* off. (Pages `_redirects` cannot do domain-level redirects.)

> Adding a custom domain may create a DNS record. It does not need to change or delete any existing records — check the dashboard prompt before confirming.

### Routing on Cloudflare Pages

- `/`, `/projects` and `/projects/<slug>` are served from real prerendered HTML files, so refresh and direct links work with correct metadata.
- The project intentionally ships **no `404.html`**. In that case Cloudflare Pages treats the site as a single-page application and serves `index.html` for any other path, where React Router renders the 404 page. Do not add a `/* /index.html 200` rule to `_redirects` — it is unnecessary and Cloudflare flags it as an infinite loop.
- `public/_headers` sets security headers and long-term caching for hashed assets.

## Accessibility & performance notes

- Semantic landmarks, a skip link, labelled navigation and visible focus states.
- The command palette is a modal dialog with combobox/listbox semantics and full keyboard support (↑ ↓ Home End Enter Esc).
- All animations respect `prefers-reduced-motion`.
- Fonts are self-hosted (Geist via Fontsource); images are local and lazily loaded below the fold; non-home routes are code-split.
