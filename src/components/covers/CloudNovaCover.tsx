import { Box, CoverFrame, coverColors as c } from './CoverFrame';

const resources = [
  { label: 'EC2', x: 268, y: 92 },
  { label: 'EBS', x: 352, y: 92 },
  { label: 'RDS', x: 268, y: 156 },
  { label: 'λ', x: 352, y: 156 },
];

export function CloudNovaCover() {
  return (
    <CoverFrame label="CloudNova illustration: AWS accounts accessed through AssumeRole, resources discovered across regions and turned into recommendations" glowX={0.55} glowY={0.35}>
      {() => (
        <g>
          {/* Accounts */}
          <text x={40} y={62} fill={c.muted} fontSize="11" fontFamily="var(--font-mono)" letterSpacing="1.5">
            AWS ACCOUNTS
          </text>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={40} y={78 + i * 58} width={112} height={44} rx={8} fill={c.panel} stroke={c.panelStroke} />
              <rect x={54} y={92 + i * 58} width={16} height={16} rx={4} fill="none" stroke={c.accent} strokeOpacity="0.6" />
              <rect x={80} y={95 + i * 58} width={56} height={5} rx={2.5} fill="rgba(255,255,255,0.22)" />
              <rect x={80} y={105 + i * 58} width={36} height={4} rx={2} fill="rgba(255,255,255,0.08)" />
            </g>
          ))}

          {/* AssumeRole */}
          <g fill="none" stroke={c.line}>
            <path d="M152 100 H176 V158 H196" />
            <path d="M152 158 H196" />
            <path d="M152 216 H176 V158" />
            <path d="M236 158 H256" />
          </g>
          <rect x={196} y={138} width={40} height={40} rx={20} fill={c.accentFill} stroke={c.accentStroke} />
          <path d="M210 160 a6 6 0 1 1 6 -6 l8 8 v4 h-4 v-3 h-3 v-3 z" fill="none" stroke={c.accentSoft} strokeWidth="1.5" strokeLinejoin="round" />
          <text x={216} y={200} fill={c.accentSoft} fontSize="10.5" fontFamily="var(--font-mono)" textAnchor="middle">
            assume-role
          </text>

          {/* Discovery grid */}
          <rect x={256} y={62} width={176} height={178} rx={10} fill="rgba(255,255,255,0.015)" stroke={c.panelStroke} strokeDasharray="4 5" />
          <text x={268} y={82} fill={c.muted} fontSize="11" fontFamily="var(--font-mono)">
            regions ×n · parallel
          </text>
          {resources.map((r) => (
            <g key={r.label}>
              <rect x={r.x} y={r.y} width={72} height={52} rx={7} fill={c.panel} stroke={c.panelStroke} />
              <text x={r.x + 36} y={r.y + 31} fill={c.text} fontSize="15" fontWeight="500" textAnchor="middle">
                {r.label}
              </text>
            </g>
          ))}
          {/* Signals */}
          <g fill="none" stroke={c.line}>
            <path d="M432 120 H458" />
            <path d="M432 186 H458" />
          </g>
          <Box x={458} y={96} w={142} h={48} label="Cost Explorer" />
          <Box x={458} y={162} w={142} h={48} label="CloudWatch" />

          {/* Recommendations */}
          <path d="M344 240 V270" stroke={c.accent} strokeOpacity="0.7" fill="none" className="flow-line" />
          <path d="M529 210 V250 H440" stroke={c.line} fill="none" />
          <rect x={40} y={270} width={560} height={92} rx={10} fill={c.panel} stroke={c.accentStroke} />
          <text x={58} y={298} fill={c.text} fontSize="14" fontWeight="500">
            Recommendation engine
          </text>
          <text x={58} y={316} fill={c.muted} fontSize="11" fontFamily="var(--font-mono)">
            rules → actionable findings
          </text>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={318 + i * 94} y={290} width={82} height={52} rx={6} fill="rgba(255,255,255,0.02)" stroke={c.panelStroke} />
              <circle cx={332 + i * 94} cy={306} r={4} fill={c.accent} fillOpacity={0.9 - i * 0.25} />
              <rect x={342 + i * 94} y={303} width={44} height={5} rx={2.5} fill="rgba(255,255,255,0.2)" />
              <rect x={330 + i * 94} y={320} width={58} height={4} rx={2} fill="rgba(255,255,255,0.08)" />
              <rect x={330 + i * 94} y={329} width={40} height={4} rx={2} fill="rgba(255,255,255,0.06)" />
            </g>
          ))}
        </g>
      )}
    </CoverFrame>
  );
}
