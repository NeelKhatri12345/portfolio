import { CoverFrame, coverColors as c } from './CoverFrame';

const stages = [
  { name: 'checkout', tool: 'actions' },
  { name: 'secrets', tool: 'gitleaks' },
  { name: 'build', tool: 'docker' },
  { name: 'scan', tool: 'trivy' },
  { name: 'push', tool: 'registry' },
  { name: 'deploy', tool: 'aws' },
];

const yaml = [
  'on: [push]',
  'jobs:',
  '  pipeline:',
  '    runs-on: ubuntu-latest',
  '    steps:',
  '      - uses: actions/checkout',
  '      - run: gitleaks detect',
  '      - run: docker build',
  '      - run: trivy image',
];

export function CicdCover() {
  const w = 82;
  const gap = 12;
  const x0 = 40;
  return (
    <CoverFrame label="CI/CD illustration: a GitHub Actions pipeline with checkout, secret scanning, build, image scanning, push and deploy stages" glowX={0.5} glowY={0.9}>
      {() => (
        <g>
          <g fontFamily="var(--font-mono)" fontSize="12" fill="rgba(255,255,255,0.13)">
            {yaml.map((line, i) => (
              <text key={i} x={44} y={56 + i * 19} xmlSpace="preserve">
                {line}
              </text>
            ))}
          </g>

          <path d={`M${x0 + w / 2} 262 H${x0 + 5 * (w + gap) + w / 2}`} stroke={c.line} />
          <path d={`M${x0 + w / 2} 262 H${x0 + 5 * (w + gap) + w / 2}`} stroke={c.accent} strokeOpacity="0.8" className="flow-line" />

          {stages.map((s, i) => {
            const x = x0 + i * (w + gap);
            const accent = i === 1 || i === 3;
            return (
              <g key={s.name}>
                <rect x={x} y={222} width={w} height={80} rx={9} fill={accent ? c.accentFill : c.panel} stroke={accent ? c.accentStroke : c.panelStroke} />
                <circle cx={x + 18} cy={242} r={7} fill="none" stroke={accent ? c.accentSoft : 'rgba(255,255,255,0.3)'} strokeWidth="1.4" />
                <path d={`M${x + 14.5} 242 l2.5 2.5 l4.5 -5`} fill="none" stroke={accent ? c.accentSoft : 'rgba(255,255,255,0.45)'} strokeWidth="1.4" strokeLinecap="round" />
                <text x={x + 12} y={276} fill={c.text} fontSize="13" fontWeight="500">
                  {s.name}
                </text>
                <text x={x + 12} y={292} fill={c.muted} fontSize="10.5" fontFamily="var(--font-mono)">
                  {s.tool}
                </text>
              </g>
            );
          })}

          <text x={40} y={340} fill={c.muted} fontSize="11" fontFamily="var(--font-mono)" letterSpacing="1.2">
            GITHUB ACTIONS · CONTAINER SECURITY · AWS
          </text>
        </g>
      )}
    </CoverFrame>
  );
}
