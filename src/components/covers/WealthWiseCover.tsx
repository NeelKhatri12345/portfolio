import { CoverFrame, coverColors as c } from './CoverFrame';

const bars = [46, 72, 38, 88, 58, 30];
const area = 'M280 176 C 310 168, 330 140, 360 146 S 410 120, 440 126 S 500 96, 530 104 S 560 90, 572 86';

/** Dashboard-style illustration. All values are clearly labelled as demonstration data. */
export function WealthWiseCover() {
  return (
    <CoverFrame label="WealthWise AI illustration: finance dashboard with a health score, trend chart and spending categories, using demonstration data" glowX={0.3} glowY={0.1}>
      {({ uid }) => (
        <g>
          {/* App window */}
          <rect x={40} y={36} width={560} height={328} rx={12} fill="#0f1014" stroke={c.panelStroke} />
          <path d="M40 72 H600" stroke={c.panelStroke} />
          <circle cx={62} cy={54} r={6} fill="none" stroke={c.accent} strokeWidth="1.5" />
          <text x={76} y={58} fill={c.text} fontSize="13" fontWeight="600">
            WealthWise
          </text>
          <rect x={500} y={45} width={86} height={19} rx={9.5} fill="rgba(251,191,36,0.1)" stroke="rgba(251,191,36,0.4)" />
          <text x={543} y={58.5} fill="#fbbf24" fontSize="10" fontFamily="var(--font-mono)" textAnchor="middle" letterSpacing="0.8">
            DEMO DATA
          </text>

          {/* Sidebar */}
          <path d="M92 72 V364" stroke={c.panelStroke} />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={58} y={92 + i * 34} width={18} height={18} rx={5} fill={i === 0 ? c.accentFill : 'rgba(255,255,255,0.04)'} stroke={i === 0 ? c.accentStroke : 'none'} />
          ))}

          {/* Health score */}
          <rect x={108} y={88} width={148} height={124} rx={9} fill={c.panel} stroke={c.panelStroke} />
          <text x={122} y={108} fill={c.muted} fontSize="10.5" fontFamily="var(--font-mono)">
            health score
          </text>
          <circle cx={182} cy={160} r={32} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="7" />
          <circle
            cx={182}
            cy={160}
            r={32}
            fill="none"
            stroke={c.accent}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 32 * 0.72} ${2 * Math.PI * 32}`}
            transform="rotate(-90 182 160)"
          />
          <text x={182} y={166} fill={c.text} fontSize="18" fontWeight="600" textAnchor="middle">
            72
          </text>

          {/* Trend */}
          <rect x={268} y={88} width={316} height={124} rx={9} fill={c.panel} stroke={c.panelStroke} />
          <text x={282} y={108} fill={c.muted} fontSize="10.5" fontFamily="var(--font-mono)">
            monthly cash flow
          </text>
          <defs>
            <linearGradient id={`ww-area-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={c.accent} stopOpacity="0.35" />
              <stop offset="1" stopColor={c.accent} stopOpacity="0" />
            </linearGradient>
          </defs>
          {[130, 158, 186].map((y) => (
            <path key={y} d={`M280 ${y} H572`} stroke="rgba(255,255,255,0.05)" />
          ))}
          <path d={`${area} V200 H280 Z`} fill={`url(#ww-area-${uid})`} />
          <path d={area} fill="none" stroke={c.accentSoft} strokeWidth="2" />
          <circle cx={572} cy={86} r={3.5} fill={c.accentSoft} />

          {/* Categories */}
          <rect x={108} y={224} width={236} height={124} rx={9} fill={c.panel} stroke={c.panelStroke} />
          <text x={122} y={244} fill={c.muted} fontSize="10.5" fontFamily="var(--font-mono)">
            spending by category
          </text>
          {bars.map((h, i) => (
            <rect
              key={i}
              x={126 + i * 35}
              y={334 - h}
              width={20}
              height={h}
              rx={4}
              fill={i === 3 ? c.accent : 'rgba(255,255,255,0.12)'}
            />
          ))}

          {/* Transactions */}
          <rect x={356} y={224} width={228} height={124} rx={9} fill={c.panel} stroke={c.panelStroke} />
          <text x={370} y={244} fill={c.muted} fontSize="10.5" fontFamily="var(--font-mono)">
            parsed transactions
          </text>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <circle cx={378} cy={266 + i * 21} r={5} fill={i % 2 ? 'rgba(255,255,255,0.12)' : c.accentFill} stroke={i % 2 ? 'none' : c.accentStroke} />
              <rect x={392} y={263 + i * 21} width={88 - i * 10} height={6} rx={3} fill="rgba(255,255,255,0.14)" />
              <rect x={530} y={263 + i * 21} width={40} height={6} rx={3} fill="rgba(255,255,255,0.08)" />
            </g>
          ))}
        </g>
      )}
    </CoverFrame>
  );
}
