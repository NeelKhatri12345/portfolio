import { CoverFrame, coverColors as c } from './CoverFrame';

export function CloudNotesCover() {
  return (
    <CoverFrame label="CloudNotes illustration: a notes interface connected to a Docker Compose stack with the application and MinIO running on AWS EC2" glowX={0.8} glowY={0.6}>
      {() => (
        <g>
          {/* Notes UI */}
          <rect x={40} y={60} width={200} height={280} rx={12} fill="#0f1014" stroke={c.panelStroke} />
          <text x={58} y={88} fill={c.text} fontSize="13" fontWeight="600">
            Notes
          </text>
          <rect x={198} y={76} width={26} height={18} rx={5} fill={c.accentFill} stroke={c.accentStroke} />
          <path d="M211 80 v10 M206 85 h10" stroke={c.accentSoft} strokeWidth="1.5" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={54} y={106 + i * 74} width={172} height={62} rx={8} fill={i === 0 ? 'rgba(79,140,255,0.06)' : c.panel} stroke={i === 0 ? c.accentStroke : c.panelStroke} />
              <rect x={68} y={120 + i * 74} width={92 - i * 14} height={6} rx={3} fill="rgba(255,255,255,0.28)" />
              <rect x={68} y={134 + i * 74} width={130} height={4} rx={2} fill="rgba(255,255,255,0.09)" />
              <rect x={68} y={144 + i * 74} width={104} height={4} rx={2} fill="rgba(255,255,255,0.07)" />
              {i !== 1 && (
                <path
                  d={`M206 ${150 + i * 74} l-7 7 a3.5 3.5 0 0 1 -5 -5 l8 -8 a2.3 2.3 0 0 1 3.3 3.3 l-7.5 7.5`}
                  fill="none"
                  stroke={c.accentSoft}
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
              )}
            </g>
          ))}

          {/* Connector */}
          <path d="M240 200 H300" stroke={c.line} fill="none" />
          <path d="M240 200 H300" stroke={c.accent} strokeOpacity="0.8" fill="none" className="flow-line" />
          <text x={248} y={190} fill={c.muted} fontSize="10.5" fontFamily="var(--font-mono)">
            JWT
          </text>

          {/* EC2 host */}
          <rect x={300} y={48} width={300} height={304} rx={12} fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.14)" strokeDasharray="4 5" />
          <text x={318} y={74} fill={c.text} fontSize="13" fontWeight="600">
            AWS EC2
          </text>
          <text x={384} y={74} fill={c.muted} fontSize="11" fontFamily="var(--font-mono)">
            instance
          </text>

          <rect x={318} y={90} width={264} height={244} rx={10} fill="rgba(79,140,255,0.03)" stroke="rgba(79,140,255,0.25)" />
          <text x={334} y={112} fill={c.accentSoft} fontSize="11" fontFamily="var(--font-mono)">
            docker compose
          </text>

          {/* Containers */}
          <rect x={334} y={126} width={232} height={84} rx={8} fill={c.panel} stroke={c.panelStroke} />
          <text x={350} y={152} fill={c.text} fontSize="14" fontWeight="500">
            Application
          </text>
          {['auth', 'notes', 'files'].map((t, i) => (
            <g key={t}>
              <rect x={350 + i * 70} y={166} width={60} height={26} rx={5} fill="rgba(255,255,255,0.03)" stroke={c.panelStroke} />
              <text x={380 + i * 70} y={183} fill={c.muted} fontSize="11" fontFamily="var(--font-mono)" textAnchor="middle">
                {t}
              </text>
            </g>
          ))}

          <path d="M450 210 V232" stroke={c.line} />
          <path d="M450 210 V232" stroke={c.accent} strokeOpacity="0.8" className="flow-line" />

          <rect x={334} y={232} width={232} height={86} rx={8} fill={c.accentFill} stroke={c.accentStroke} />
          <text x={350} y={258} fill={c.text} fontSize="14" fontWeight="500">
            MinIO
          </text>
          <text x={398} y={258} fill={c.muted} fontSize="11" fontFamily="var(--font-mono)">
            object storage
          </text>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={350 + i * 52} y={272} width={42} height={32} rx={4} fill="rgba(255,255,255,0.03)" stroke="rgba(141,182,255,0.3)" />
              <path d={`M${362 + i * 52} 282 h18 M${362 + i * 52} 289 h12 M${362 + i * 52} 296 h15`} stroke="rgba(255,255,255,0.18)" />
            </g>
          ))}
        </g>
      )}
    </CoverFrame>
  );
}
