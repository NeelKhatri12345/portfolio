import { useState } from 'react';

const C = {
  node: '#101115',
  nodeStroke: 'rgba(255,255,255,0.10)',
  line: 'rgba(255,255,255,0.14)',
  text: '#ededf0',
  muted: '#7d808b',
  accent: '#4f8cff',
  accentSoft: '#8db6ff',
};

interface NodeProps {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  caption?: string;
  accent?: boolean;
}

function Node({ x, y, w, h, label, caption, accent }: NodeProps) {
  const cy = y + h / 2;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={7}
        fill={accent ? 'rgba(79,140,255,0.08)' : C.node}
        stroke={accent ? 'rgba(79,140,255,0.45)' : C.nodeStroke}
      />
      <text x={x + 12} y={caption ? cy - 3 : cy + 4} fill={C.text} fontSize="12" fontWeight="500">
        {label}
      </text>
      {caption && (
        <text x={x + 12} y={cy + 12} fill={C.muted} fontSize="9.5" fontFamily="var(--font-mono)">
          {caption}
        </text>
      )}
    </g>
  );
}

const flowPaths = {
  source: 'M184 50 H236',
  toBuild: 'M326 72 V92 H84 V112',
  build: 'M144 140 H160',
  scan: 'M280 140 H296',
  deploy: 'M356 168 V188 H164 V262',
};

/**
 * Illustrative delivery pipeline: source → CI → build/scan/push → AWS runtime.
 * Pure SVG; the moving packets are skipped for users who prefer reduced motion.
 */
export function HeroIllustration() {
  const [animate] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  return (
    <figure className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(79_140_255/0.16),transparent)] blur-2xl"
      />
      <div className="overflow-hidden rounded-[var(--radius-lg)] border border-line-strong bg-ink-900/90 shadow-[0_40px_100px_-40px_rgb(0_0_0/0.9)]">
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <span className="font-mono text-[11px] text-fg-subtle">.github/workflows/deploy.yml</span>
          <span className="flex items-center gap-1.5 font-mono text-[10.5px] text-fg-subtle">
            <span className="size-1.5 rounded-full bg-accent animate-pulse-dot" aria-hidden="true" />
            pipeline
          </span>
        </div>

        <svg
          viewBox="0 0 440 410"
          className="block h-auto w-full"
          role="img"
          aria-labelledby="hero-illustration-title"
          fontFamily="var(--font-sans)"
        >
          <title id="hero-illustration-title">
            Illustration of a delivery pipeline: source code triggers GitHub Actions, which builds a Docker image, scans it
            with Trivy and Gitleaks, pushes it to Amazon ECR and deploys containers to EC2 inside an AWS VPC.
          </title>
          <defs>
            <pattern id="hero-dots" width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="0.8" fill="rgba(255,255,255,0.06)" />
            </pattern>
            <marker id="hero-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 0 L8 4 L0 8 z" fill={C.accent} />
            </marker>
          </defs>

          <rect width="440" height="410" fill="url(#hero-dots)" />

          {/* Connectors */}
          <g fill="none" strokeWidth="1.25">
            {Object.entries(flowPaths).map(([key, d]) => (
              <path key={key} d={d} stroke={C.line} />
            ))}
            {Object.entries(flowPaths).map(([key, d]) => (
              <path key={`${key}-flow`} d={d} stroke={C.accent} strokeOpacity="0.85" className="flow-line" markerEnd="url(#hero-arrow)" />
            ))}
          </g>

          {/* Source & CI */}
          <Node x={24} y={28} w={160} h={44} label="git push" caption="main branch" />
          <Node x={236} y={28} w={180} h={44} label="GitHub Actions" caption="CI/CD workflow" accent />

          {/* Pipeline stages */}
          <text x={24} y={104} fill={C.muted} fontSize="9" fontFamily="var(--font-mono)" letterSpacing="1.2">
            STAGES
          </text>
          <Node x={24} y={112} w={120} h={56} label="Build" caption="docker build" />
          <Node x={160} y={112} w={120} h={56} label="Scan" caption="trivy · gitleaks" />
          <Node x={296} y={112} w={120} h={56} label="Push" caption="amazon ecr" />
          <text x={262} y={184} fill={C.accentSoft} fontSize="9" fontFamily="var(--font-mono)">
            deploy
          </text>

          {/* AWS region */}
          <rect x={24} y={206} width={392} height={186} rx={10} fill="rgba(255,255,255,0.012)" stroke="rgba(255,255,255,0.14)" strokeDasharray="4 5" />
          <text x={40} y={228} fill={C.text} fontSize="10.5" fontWeight="600" letterSpacing="0.3">
            AWS
          </text>
          <text x={68} y={228} fill={C.muted} fontSize="9.5" fontFamily="var(--font-mono)">
            region
          </text>

          {/* VPC */}
          <rect x={40} y={240} width={248} height={138} rx={8} fill="rgba(79,140,255,0.025)" stroke="rgba(79,140,255,0.22)" />
          <text x={52} y={256} fill={C.accentSoft} fontSize="9" fontFamily="var(--font-mono)" letterSpacing="1">
            VPC
          </text>
          <rect x={56} y={264} width={216} height={100} rx={7} fill={C.node} stroke={C.nodeStroke} />
          <text x={68} y={284} fill={C.text} fontSize="12" fontWeight="500">
            EC2
          </text>
          <text x={94} y={284} fill={C.muted} fontSize="9.5" fontFamily="var(--font-mono)">
            docker compose
          </text>
          {['web', 'api', 'storage'].map((name, i) => (
            <g key={name}>
              <rect x={68 + i * 66} y={298} width={58} height={52} rx={5} fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.09)" />
              <rect x={76 + i * 66} y={308} width={14} height={10} rx={2} fill="none" stroke={C.accent} strokeOpacity="0.7" />
              <text x={76 + i * 66} y={338} fill={C.muted} fontSize="9.5" fontFamily="var(--font-mono)">
                {name}
              </text>
            </g>
          ))}

          {/* Supporting services */}
          {[
            { label: 'IAM', caption: 'roles', y: 240 },
            { label: 'CloudWatch', caption: 'metrics', y: 287 },
            { label: 'S3', caption: 'objects', y: 334 },
          ].map((s) => (
            <g key={s.label}>
              <path d={`M288 ${s.y + 22} H304`} stroke={C.line} strokeDasharray="2 3" />
              <Node x={304} y={s.y} w={100} h={44} label={s.label} caption={s.caption} />
            </g>
          ))}

          {animate &&
            [flowPaths.source, flowPaths.toBuild, flowPaths.deploy].map((d, i) => (
              <circle key={d} r="2.6" fill={C.accentSoft}>
                <animateMotion dur={`${2.4 + i * 0.6}s`} repeatCount="indefinite" path={d} begin={`${i * 0.5}s`} />
              </circle>
            ))}
        </svg>
      </div>
      <figcaption className="mt-3 text-right font-mono text-[10.5px] text-fg-subtle">Illustrative delivery pipeline</figcaption>
    </figure>
  );
}
