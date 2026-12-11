import { useId, type ReactNode } from 'react';

export const coverColors = {
  bg: '#0c0d10',
  panel: '#121318',
  panelStroke: 'rgba(255,255,255,0.09)',
  line: 'rgba(255,255,255,0.12)',
  text: '#ededf0',
  muted: '#7d808b',
  faint: 'rgba(255,255,255,0.06)',
  accent: '#4f8cff',
  accentSoft: '#8db6ff',
  accentFill: 'rgba(79,140,255,0.10)',
  accentStroke: 'rgba(79,140,255,0.45)',
  success: '#4ade80',
};

interface CoverFrameProps {
  label: string;
  children: (ids: { uid: string }) => ReactNode;
  glowX?: number;
  glowY?: number;
}

/**
 * Shared canvas for project covers. The surface, grid and glow are CSS so they
 * fill any container shape; the 16:10 SVG artwork is centred on top.
 */
export function CoverFrame({ label, children, glowX = 0.75, glowY = 0.2 }: CoverFrameProps) {
  const uid = useId().replace(/:/g, '');

  return (
    <div
      className="relative h-full w-full"
      style={{
        backgroundColor: coverColors.bg,
        backgroundImage: `radial-gradient(circle at ${glowX * 100}% ${glowY * 100}%, rgb(79 140 255 / 0.16), transparent 60%), linear-gradient(to right, rgb(255 255 255 / 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / 0.035) 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 28px 28px, 28px 28px',
      }}
    >
      <svg
        viewBox="0 0 640 400"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={label}
        fontFamily="var(--font-sans)"
      >
        {children({ uid })}
      </svg>
    </div>
  );
}

interface BoxProps {
  x: number;
  y: number;
  w: number;
  h: number;
  label?: string;
  caption?: string;
  accent?: boolean;
  rx?: number;
}

export function Box({ x, y, w, h, label, caption, accent, rx = 8 }: BoxProps) {
  const c = coverColors;
  const cy = y + h / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={rx} fill={accent ? c.accentFill : c.panel} stroke={accent ? c.accentStroke : c.panelStroke} />
      {label && (
        <text x={x + 14} y={caption ? cy - 2 : cy + 5} fill={c.text} fontSize="14" fontWeight="500">
          {label}
        </text>
      )}
      {caption && (
        <text x={x + 14} y={cy + 15} fill={c.muted} fontSize="11" fontFamily="var(--font-mono)">
          {caption}
        </text>
      )}
    </g>
  );
}
